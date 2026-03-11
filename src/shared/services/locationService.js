
import { PermissionsAndroid, Platform, Linking, NativeModules } from 'react-native';
import Geolocation from '@react-native-community/geolocation';
import RNAndroidLocationEnabler from 'react-native-android-location-enabler';
const { GpsModule } = NativeModules;
export const openAppSettings = () => Linking.openSettings();

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const ensureLocationEnabled = async () => {
    if (Platform.OS !== 'android') return true;

    try {
        if (RNAndroidLocationEnabler?.promptForEnableLocationIfNeeded) {
            await RNAndroidLocationEnabler.promptForEnableLocationIfNeeded({
                interval: 10000,
                fastInterval: 5000,
            });
        } else if (GpsModule?.enableGps) {
            // ❌ DO NOT await this
            GpsModule.enableGps();
        }
    } catch (e) {
        console.log('GPS enable error:', e);
    }

    return true; // always continue
};

// const ensureLocationEnabled = async () => {
//     if (Platform.OS !== 'android') return true;

//     try {
//         console.log('🔍 Checking location enabler...');
//         // console.log('📦 RNAndroidLocationEnabler import:', RNAndroidLocationEnabler);

//         if (RNAndroidLocationEnabler?.promptForEnableLocationIfNeeded) {
//             await RNAndroidLocationEnabler.promptForEnableLocationIfNeeded({
//                 interval: 10000,
//                 fastInterval: 5000,
//             });
//             return true;
//         }

//         const LocationEnabler = NativeModules?.LocationEnabler;
//         if (LocationEnabler?.promptForEnableLocation) {
//             await LocationEnabler.promptForEnableLocation();
//             return true;
//         }

//         console.log('⚠️ No location enabler method found (Module might not be linked). Proceeding anyway in case location is already on.');
//         return true; // Return true to allow trying getCurrentPosition even if enabler fails
//     } catch (e) {
//         console.log('⚠️ ensureLocationEnabled warning:', e?.message || e);
//         // If user denies enabling, we return false, but if it's just an error, we might want to proceed?
//         if (e?.message?.includes('denied')) return false;
//         return true; // Fail safe
//     }
// };

/**
 * ✅ getCurrentPositionPromise()
 * - simple fallback: single-shot location
 */
const getCurrentPositionPromise = (options) =>
    new Promise((resolve, reject) => {
        Geolocation.getCurrentPosition(
            (pos) => resolve(pos.coords),
            (err) => reject(err),
            options
        );
    });

/**
 * ✅ waitForLocationSmart()
 * - watchPosition se location updates leta hai
 * - desiredAccuracy tak mil jaye to best
 * - nahi mila to timeout pe "last known coords" accept (so loading stuck nahi hota)
 */
const waitForLocationSmart = ({
    maxWaitMs = 15000,
    desiredAccuracy = 150, // ✅ relax accuracy (60 is too strict sometimes)
} = {}) => {
    return new Promise((resolve, reject) => {
        let watchId = null;
        let lastCoords = null;
        const startedAt = Date.now();

        const stop = () => {
            if (watchId !== null) Geolocation.clearWatch(watchId);
            watchId = null;
        };

        const timeoutTimer = setTimeout(() => {
            stop();
            // ✅ If we have any coords at all, use it (prevents infinite loading)
            if (lastCoords) return resolve(lastCoords);
            return reject(new Error('Location timeout (no coords received)'));
        }, maxWaitMs);

        watchId = Geolocation.watchPosition(
            (pos) => {
                const coords = pos?.coords;
                if (!coords) return;

                const accuracy = typeof coords.accuracy === 'number' ? coords.accuracy : 99999;

                const hasValidCoords =
                    typeof coords.latitude === 'number' &&
                    typeof coords.longitude === 'number' &&
                    Math.abs(coords.latitude) <= 90 &&
                    Math.abs(coords.longitude) <= 180;

                if (!hasValidCoords) return;

                // ✅ Always store last coords
                lastCoords = coords;

                // ✅ If accuracy good enough, resolve immediately
                if (accuracy <= desiredAccuracy) {
                    clearTimeout(timeoutTimer);
                    stop();
                    return resolve(coords);
                }
            },
            (err) => {
                clearTimeout(timeoutTimer);
                stop();
                reject(err);
            },
            {
                enableHighAccuracy: true,
                distanceFilter: 0,
                interval: 1000,
                fastestInterval: 500,
                maximumAge: 0,
            }
        );
    });
};

export const getCurrentLocation = async () => {
    // console.log('✅ getCurrentLocation called');

    // ✅ 1) Permission + enable (Android)
    if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.requestMultiple([
            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
            PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,
        ]);

        const fine = granted[PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION];
        const coarse = granted[PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION];

        // console.log('✅ permission fine:', fine, 'coarse:', coarse);

        if (fine !== PermissionsAndroid.RESULTS.GRANTED && coarse !== PermissionsAndroid.RESULTS.GRANTED) {
            throw new Error('Permission denied');
        }

        const enabled = await ensureLocationEnabled();
        // console.log('✅ location enabled result:', enabled);

        if (!enabled) throw new Error('Location disabled');

        await sleep(400);
    }

    // ✅ 2) QUICK FIRST: getCurrentPosition (cached allowed)
    // - Isse first time kuch na kuch coords aa jate hain
    try {
        const quickCoords = await getCurrentPositionPromise({
            enableHighAccuracy: false,  // ✅ quick
            timeout: 8000,
            maximumAge: 60000,          // ✅ allow cached location
        });

        // console.log('✅ quick coords:', quickCoords);
        return quickCoords;
    } catch (e) {
        console.log('⚠️ quick getCurrentPosition failed:', e?.message || e);
    }

    // ✅ 3) THEN: watch for better/stable coords (but no infinite loading)
    try {
        const coords = await waitForLocationSmart({
            maxWaitMs: 15000,
            desiredAccuracy: 200, // ✅ relaxed
        });

        // console.log('✅ coords from watch:', coords);
        return coords;
    } catch (e1) {
        console.log('⚠️ watchPosition failed:', e1?.message || e1);
    }

    // ✅ 4) LAST fallback: high accuracy getCurrentPosition with retry
    const options = { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 };

    try {
        const coords = await getCurrentPositionPromise(options);
        // console.log('✅ coords from high accuracy:', coords);
        return coords;
    } catch (e2) {
        console.log('⚠️ high accuracy failed, retrying...', e2?.message || e2);
        await sleep(800);
        const coords2 = await getCurrentPositionPromise({ ...options, timeout: 20000 });
        // console.log('✅ coords from retry:', coords2);
        return coords2;
    }
};


// export const getAddressFromCoords = async (latitude, longitude) => {
//     try {
//         const API_KEY = 'AIzaSyCtM1jo8qzhEn2XZ8SVCoboULcondCjZio';
//         const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${API_KEY}`;

//         const response = await fetch(url);
//         const data = await response.json();

//         console.log('🧾 geocode status:', data.status, 'error:', data.error_message);

//         if (data.status === 'OK' && data.results?.length > 0) {
//             return data.results[0].formatted_address;
//         }

//         return data.error_message || 'Address not found';
//     } catch (error) {
//         console.log('❌ Geocoding error:', error?.message || error);
//         return 'Unable to fetch address';
//     }
// };


export const getAddressFromCoords = async (latitude, longitude) => {
    try {
        const API_KEY = 'AIzaSyCtM1jo8qzhEn2XZ8SVCoboULcondCjZio';
        const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${API_KEY}`;

        const response = await fetch(url);
        const data = await response.json();

        if (data.status !== 'OK' || !data.results?.length) {
            return null;
        }

        const components = data.results[0].address_components;

        const getComponent = (type) =>
            components.find(c => c.types.includes(type))?.long_name || null;

        return {
            fullAddress: data.results[0].formatted_address,
            city:
                getComponent('locality') ||
                getComponent('administrative_area_level_2'),
            pincode: getComponent('postal_code'),
            state: getComponent('administrative_area_level_1'),
            country: getComponent('country'),
        };
    } catch (error) {
        console.log('❌ Geocoding error:', error);
        return null;
    }
};







// import { PermissionsAndroid, Platform, NativeModules } from 'react-native';
// import Geolocation from '@react-native-community/geolocation';

// const { GpsModule } = NativeModules;

// /* -------------------------------------------------------------------------- */
// /*                            ENABLE GPS (ANDROID)                            */
// /* -------------------------------------------------------------------------- */

// const enableGpsIfNeeded = async () => {
//     if (Platform.OS !== 'android') return true;

//     try {
//         console.log('🔥 Calling Native GPS module');
//         GpsModule.enableGps();
//         return true;
//     } catch (error) {
//         console.log('GPS enable error:', error);
//         return false;
//     }
// };

// /* -------------------------------------------------------------------------- */
// /*                          GET CURRENT DEVICE LOCATION                       */
// /* -------------------------------------------------------------------------- */
// export const getCurrentLocation = async () => {

//     if (Platform.OS === 'android') {

//         const granted = await PermissionsAndroid.request(
//             PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
//         );

//         if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
//             throw new Error('Location permission denied');
//         }

//         enableGpsIfNeeded(); // don't wait, just trigger
//     }

//     // 🔥 FIRST TRY QUICK (CACHED)
//     try {
//         const quickLocation = await new Promise((resolve, reject) => {
//             Geolocation.getCurrentPosition(
//                 (pos) => resolve(pos.coords),
//                 (err) => reject(err),
//                 {
//                     enableHighAccuracy: false,
//                     timeout: 8000,
//                     maximumAge: 60000, // allow cached
//                 }
//             );
//         });

//         return quickLocation;
//     } catch (e) {
//         console.log('Quick location failed, trying high accuracy...');
//     }

//     // 🔥 SECOND TRY HIGH ACCURACY
//     return new Promise((resolve, reject) => {
//         Geolocation.getCurrentPosition(
//             (pos) => resolve(pos.coords),
//             (err) => reject(err),
//             {
//                 enableHighAccuracy: true,
//                 timeout: 20000,
//                 maximumAge: 0,
//             }
//         );
//     });
// };
// /* -------------------------------------------------------------------------- */
// /*                         REVERSE GEOCODE (LAT → ADDRESS)                    */
// /* -------------------------------------------------------------------------- */

// export const getAddressFromCoords = async (latitude, longitude) => {
//     try {
//         const API_KEY = 'YOUR_GOOGLE_MAPS_API_KEY';

//         const response = await fetch(
//             `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${API_KEY}`
//         );

//         const data = await response.json();

//         if (data.status !== 'OK' || !data.results?.length) {
//             return null;
//         }

//         const components = data.results[0].address_components;

//         const getComponent = (type) =>
//             components.find(c => c.types.includes(type))?.long_name || null;

//         return {
//             fullAddress: data.results[0].formatted_address,
//             city:
//                 getComponent('locality') ||
//                 getComponent('administrative_area_level_2'),
//             pincode: getComponent('postal_code'),
//             state: getComponent('administrative_area_level_1'),
//             country: getComponent('country'),
//         };

//     } catch (error) {
//         console.log('Geocoding error:', error);
//         return null;
//     }
// };







