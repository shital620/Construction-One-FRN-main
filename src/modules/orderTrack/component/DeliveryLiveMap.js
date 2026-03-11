// import React, { useEffect, useRef, useState } from 'react'
// import { View, StyleSheet, Image } from 'react-native'
// import MapView, { Marker, Polyline } from 'react-native-maps'
// import { s } from '../../../shared/constant'
// import { MAPIMG } from '../../../shared/constant/images'

// const DeliveryLiveMap = () => {

//     const mapRef = useRef(null)

//     const route = [
//         { latitude: 22.7150, longitude: 75.8500 },
//         { latitude: 22.7160, longitude: 75.8520 },
//         { latitude: 22.7170, longitude: 75.8540 },
//         { latitude: 22.7180, longitude: 75.8560 },
//         { latitude: 22.7190, longitude: 75.8570 },
//         { latitude: 22.7196, longitude: 75.8577 },
//     ]

//     const destination = route[route.length - 1]

//     const [driverIndex, setDriverIndex] = useState(0)

//     useEffect(() => {
//         let index = 0

//         const interval = setInterval(() => {
//             if (index < route.length - 1) {
//                 index++
//                 setDriverIndex(index)

//                 mapRef.current?.animateCamera({
//                     center: route[index],
//                     zoom: 16,
//                 })
//             }
//         }, 1800)

//         return () => clearInterval(interval)
//     }, [])

//     // 🔥 Only remaining route
//     const remainingRoute = route.slice(driverIndex)

//     return (
//         <View style={styles.container}>

//             <MapView
//                 ref={mapRef}
//                 style={StyleSheet.absoluteFill}
//                 initialRegion={{
//                     ...route[0],
//                     latitudeDelta: 0.05,
//                     longitudeDelta: 0.05,
//                 }}
//                 showsCompass={false}
//                 showsMyLocationButton={false}
//             >

//                 {/* Remaining Path Only */}
//                 <Polyline
//                     coordinates={remainingRoute}
//                     strokeWidth={7}
//                     strokeColor="#2563EB"
//                     lineCap="round"
//                     lineJoin="round"
//                 />

//                 {/* Home Pin */}
//                 {/* Premium Home Pin */}
//                 <Marker
//                     coordinate={destination}
//                     anchor={{ x: 0.5, y: 1 }}
//                 >
//                     <View style={styles.homePinWrapper}>

//                         {/* White Circular Top */}
//                         <View style={styles.homeCircle}>
//                             <Image
//                                 source={MAPIMG.homeDelivery}
//                                 style={styles.houseIcon}
//                                 resizeMode="contain"
//                             />
//                         </View>

//                         {/* Blue Pointer */}
//                         <View style={styles.pointer} />

//                     </View>
//                 </Marker>

//                 {/* Scooter */}
//                 <Marker
//                     coordinate={route[driverIndex]}
//                     anchor={{ x: 0.5, y: 0.5 }}
//                 >
//                     <Image
//                         source={MAPIMG.scooter}
//                         style={styles.bikeImage}
//                         resizeMode="contain"
//                     />
//                 </Marker>

//             </MapView>

//         </View>
//     )
// }

// export default DeliveryLiveMap


// import React, { useEffect, useRef, useState } from 'react'
// import { View, StyleSheet, Image } from 'react-native'
// import MapView, { Marker } from 'react-native-maps'
// import MapViewDirections from 'react-native-maps-directions'
// import { s } from '../../../shared/constant'
// import { MAPIMG } from '../../../shared/constant/images'

// const GOOGLE_MAPS_API_KEY = 'AIzaSyCtM1jo8qzhEn2XZ8SVCoboULcondCjZio'

// const DeliveryLiveMap = () => {

//     const mapRef = useRef(null)

//     const route = [
//         { latitude: 22.7150, longitude: 75.8500 },
//         { latitude: 22.7160, longitude: 75.8520 },
//         { latitude: 22.7170, longitude: 75.8540 },
//         { latitude: 22.7180, longitude: 75.8560 },
//         { latitude: 22.7190, longitude: 75.8570 },
//         { latitude: 22.7196, longitude: 75.8577 },
//     ]

//     const destination = route[route.length - 1]
//     const [driverIndex, setDriverIndex] = useState(0)

//     useEffect(() => {
//         let index = 0

//         const interval = setInterval(() => {
//             if (index < route.length - 1) {
//                 index++
//                 setDriverIndex(index)

//                 mapRef.current?.animateCamera({
//                     center: route[index],
//                     zoom: 16,
//                 })
//             }
//         }, 1800)

//         return () => clearInterval(interval)
//     }, [])

//     return (
//         <View style={styles.container}>
//             <MapView
//                 ref={mapRef}
//                 style={StyleSheet.absoluteFill}
//                 initialRegion={{
//                     ...route[0],
//                     latitudeDelta: 0.05,
//                     longitudeDelta: 0.05,
//                 }}
//                 showsCompass={false}
//                 showsMyLocationButton={false}
//             >

//                 {/* 🔥 Directions Instead of Polyline */}
//                 <MapViewDirections
//                     origin={route[driverIndex]}
//                     destination={destination}
//                     apikey={GOOGLE_MAPS_API_KEY}
//                     strokeWidth={7}
//                     strokeColor="#2563EB"
//                     lineCap="round"
//                     lineJoin="round"
//                 />

//                 {/* Home Pin (OLD UI SAME) */}
//                 <Marker
//                     coordinate={destination}
//                     anchor={{ x: 0.5, y: 1 }}
//                     tracksViewChanges={false}
//                 >
//                     <View style={styles.homePinWrapper}>
//                         <View style={styles.homeCircle}>
//                             <Image
//                                 source={MAPIMG.homeDelivery}
//                                 style={styles.houseIcon}
//                                 resizeMode="contain"
//                             />
//                         </View>

//                         <View style={styles.pointer} />
//                     </View>
//                 </Marker>

//                 {/* Scooter (OLD UI SAME) */}
//                 <Marker
//                     coordinate={route[driverIndex]}
//                     anchor={{ x: 0.5, y: 0.5 }}
//                     tracksViewChanges={false}
//                 >
//                     <Image
//                         source={MAPIMG.scooter}
//                         style={styles.bikeImage}
//                         resizeMode="contain"
//                     />
//                 </Marker>

//             </MapView>
//         </View>
//     )
// }

// export default DeliveryLiveMap

// const styles = StyleSheet.create({

//     container: {
//         height: 360,
//         borderRadius: 24,
//         overflow: 'hidden',
//         marginHorizontal: 16,
//         marginTop: 12,
//         backgroundColor: '#fff',
//         elevation: 12,
//         shadowColor: '#000',
//         shadowOpacity: 0.15,
//         shadowRadius: 12,
//         shadowOffset: { width: 0, height: 6 },
//     },

//     homeImage: {
//         width: s(85),
//         height: s(85),
//     },

//     bikeImage: {
//         width: s(55),
//         height: s(55),
//     },

//     homePinWrapper: {
//         alignItems: 'center',
//     },

//     homeCircle: {
//         width: s(62),
//         height: s(62),
//         borderRadius: s(36),
//         backgroundColor: '#fff',
//         justifyContent: 'center',
//         alignItems: 'center',

//         //shadowColor: '#000',
//         shadowOpacity: 0.2,
//         shadowRadius: 10,
//         shadowOffset: { width: 0, height: 6 },
//         //elevation: 10,

//     },

//     houseIcon: {
//         width: s(56),
//         height: s(56),
//     },

//     pointer: {
//         width: 0,
//         height: 0,
//         borderLeftWidth: s(28),
//         borderRightWidth: s(18),
//         borderTopWidth: s(28),
//         borderLeftColor: 'transparent',
//         borderRightColor: 'transparent',
//         borderTopColor: '#2563EB',
//         marginTop: -10,
//         borderBottomEndRadius: 50,
//         zIndex: -1
//     },

// })





import React, { useEffect, useRef, useState } from 'react'
import { View, StyleSheet, Image } from 'react-native'
import MapView, { Marker } from 'react-native-maps'
import MapViewDirections from 'react-native-maps-directions'
import { s } from '../../../shared/constant'
import { MAPIMG } from '../../../shared/constant/images'

const GOOGLE_MAPS_API_KEY = 'AIzaSyCtM1jo8qzhEn2XZ8SVCoboULcondCjZio'

const DeliveryLiveMap = () => {
    const mapRef = useRef(null)

    const route = [
        { latitude: 22.7150, longitude: 75.8500 },
        { latitude: 22.7160, longitude: 75.8520 },
        { latitude: 22.7170, longitude: 75.8540 },
        { latitude: 22.7180, longitude: 75.8560 },
        { latitude: 22.7190, longitude: 75.8570 },
        { latitude: 22.7196, longitude: 75.8577 },
    ]

    const destination = route[route.length - 1]
    const [index, setIndex] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex(prev => {
                if (prev < route.length - 1) {
                    const next = prev + 1
                    mapRef.current?.animateCamera(
                        { center: route[next], zoom: 16 },
                        { duration: 800 }
                    )
                    return next
                }
                return prev
            })
        }, 1800)

        return () => clearInterval(interval)
    }, [])

    return (
        <View style={styles.container}>
            <MapView
                ref={mapRef}
                style={StyleSheet.absoluteFill}
                initialRegion={{
                    ...route[0],
                    latitudeDelta: 0.04,
                    longitudeDelta: 0.04,
                }}
                showsCompass={false}
                showsMyLocationButton={false}
            >

                {/* Google Real Route */}
                <MapViewDirections
                    origin={route[index]}
                    destination={destination}
                    apikey={GOOGLE_MAPS_API_KEY}
                    strokeWidth={6}
                    strokeColor="#2563EB"
                />

                {/* Premium Home Pin */}
                <Marker coordinate={destination} anchor={{ x: 0.5, y: 1 }}>
                    <View style={styles.pinWrapper}>
                        <View style={styles.pinCircle}>
                            <Image
                                source={MAPIMG.homeDelivery}
                                style={styles.house}
                                resizeMode="contain"
                            />
                        </View>
                        <View style={styles.pinPointer} />
                    </View>
                </Marker>

                {/* Scooter */}
                <Marker coordinate={route[index]} anchor={{ x: 0.5, y: 0.5 }}>
                    <Image
                        source={MAPIMG.scooter}
                        style={styles.scooter}
                        resizeMode="contain"
                    />
                </Marker>

            </MapView>
        </View>
    )
}

export default DeliveryLiveMap

const styles = StyleSheet.create({
    container: {
        height: 360,
        margin: 16,
        borderRadius: 24,
        overflow: 'hidden',
        backgroundColor: '#fff',
        elevation: 10,
    },

    pinWrapper: {
        alignItems: 'center',
    },

    pinCircle: {
        width: s(60),
        height: s(60),
        borderRadius: s(34),
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        // elevation: 6,
        // shadowColor: '#000',
        // shadowOpacity: 0.2,
        // shadowRadius: 6,
        // shadowOffset: { width: 0, height: 3 },
    },

    house: {
        width: s(58),
        height: s(58),
    },

    pinPointer: {
        width: 0,
        height: 0,
        borderLeftWidth: s(24),
        borderRightWidth: s(24),
        borderTopWidth: s(42),
        borderLeftColor: 'transparent',
        borderRightColor: 'transparent',
        borderTopColor: '#2563EB',
        marginTop: -12,
        zIndex: -1
    },

    scooter: {
        width: s(58),
        height: s(58),
    },
})