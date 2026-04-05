import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigation } from '@react-navigation/native';

import MainView from '../../../shared/components/layout/MainView';
import CustomHeader from '../../../shared/components/layout/CustomHeader';
import { useTheme } from '../../../shared/context/ThemeContext';

import MapSection from '../../../shared/components/location/MapSection';
import LocationBottomSheet from '../../../shared/components/location/LocationBottomSheet';

import {
    getCurrentLocation,
    getAddressFromCoords,
} from '../../../shared/services/locationService';

import AddressFormBottomSheet from '../modal/AddressFormBottomSheet'
import UnknownLocationModal from '../modal/UnknownLocationModal';
import SelectLocationBottomSheet from '../../../shared/components/location/SelectLocationBottomSheet';

const GOOGLE_API_KEY = 'AIzaSyCtM1jo8qzhEn2XZ8SVCoboULcondCjZio';

const AddAddress = () => {
    const navigation = useNavigation();
    const theme = useTheme();
    const { colors = {} } = theme || {};

    /* ---------------- STATE ---------------- */

    const [coords, setCoords] = useState({
        latitude: 23.2599,
        longitude: 77.4126,
    });

    const [address, setAddress] = useState(null);

    const [searchText, setSearchText] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [searchLoading, setSearchLoading] = useState(false);
    const [showForm, setShowForm] = useState(false);

    const addressFormRef = useRef(null);
    const unknownLocationRef = useRef(null);
    const selectLocationRef = useRef(null)
    /* ---------------- CURRENT LOCATION ---------------- */

    const handleCurrentLocation = useCallback(async () => {
        try {
            const currentCoords = await getCurrentLocation();

            if (!currentCoords) return;

            setCoords(currentCoords);

            const addressData = await getAddressFromCoords(
                currentCoords.latitude,
                currentCoords.longitude
            );

            if (addressData) setAddress(addressData);
        } catch (err) {
            console.log('Location error:', err);
        }
    }, []);

    /* ---------------- SEARCH AUTOCOMPLETE ---------------- */

    const fetchPlaces = useCallback(async (text) => {
        if (!text?.trim()) {
            setSuggestions([]);
            return;
        }

        setSearchLoading(true);

        try {
            const response = await fetch(
                `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${text}&key=${GOOGLE_API_KEY}&components=country:in`
            );

            const data = await response.json();
            setSuggestions(data?.predictions || []);
        } catch (err) {
            console.log('Search error:', err);
        } finally {
            setSearchLoading(false);
        }
    }, []);

    /* ---------------- DEBOUNCE ---------------- */

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchPlaces(searchText);
        }, 400);

        return () => clearTimeout(timer);
    }, [searchText, fetchPlaces]);

    /* ---------------- SELECT PLACE ---------------- */

    const handleSelectPlace = async (placeId) => {
        try {
            const response = await fetch(
                `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&key=${GOOGLE_API_KEY}`
            );

            const data = await response.json();
            const location = data?.result?.geometry?.location;

            if (!location) return;

            const newCoords = {
                latitude: location.lat,
                longitude: location.lng,
            };

            setCoords(newCoords);
            setSearchText('');
            setSuggestions([]);

            const addressData = await getAddressFromCoords(
                newCoords.latitude,
                newCoords.longitude
            );

            if (addressData) setAddress(addressData);

        } catch (err) {
            console.log('Place select error:', err);
        }
    };



    /* ---------------- RENDER ---------------- */

    return (
        <MainView topSafe backgroundColor={colors.background} bottomSafe >
            <CustomHeader
                title="Add address"
                onLeftPress={() => navigation.goBack()}
                noShadow
            />

            <MapSection
                coords={coords}
                setCoords={setCoords}
                onMapLocationSelect={async (newCoords) => {
                    const addressData = await getAddressFromCoords(
                        newCoords.latitude,
                        newCoords.longitude
                    );
                    if (addressData) setAddress(addressData);
                }}
                searchText={searchText}
                setSearchText={setSearchText}
                searchLoading={searchLoading}
                suggestions={suggestions}
                onSelectPlace={handleSelectPlace}
                onUseCurrentLocation={handleCurrentLocation}
            />
            <LocationBottomSheet
                address={address}
                onAddMorePress={() => addressFormRef.current?.expand()}
                onManualEntryPress={() => unknownLocationRef.current?.present()}
                onChangePress={() => selectLocationRef.current?.present()}
            />
            <UnknownLocationModal
                ref={unknownLocationRef}
                onAddDetails={() => {
                    unknownLocationRef.current?.expand();
                    unknownLocationRef.current?.dismiss();
                    navigation.navigate('ManualAddressScreen');
                }}
            />
            <AddressFormBottomSheet
                ref={addressFormRef}
                address={address}
                onChangeLocationPress={() => {
                    addressFormRef.current?.close()

                    setTimeout(() => {
                        selectLocationRef.current?.present()
                    }, 250)
                }}
            />
            <SelectLocationBottomSheet
                ref={selectLocationRef}
                // onUseCurrent={() => console.log('Use current')}
                onUseCurrent={handleCurrentLocation}
                onAddAddress={() => navigation.navigate('AddAddress')}
                onLocationSelect={(location) => {
                    const newCoords = {
                        latitude: location.latitude,
                        longitude: location.longitude,
                    }

                    setCoords(newCoords)

                    getAddressFromCoords(
                        newCoords.latitude,
                        newCoords.longitude
                    ).then(data => {
                        if (data) setAddress(data)
                    })

                    selectLocationRef.current?.dismiss()
                }}
            />
        </MainView>
    );
};

export default AddAddress;





