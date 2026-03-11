import React, { useMemo, useRef, useCallback } from 'react'
import { View, StyleSheet } from 'react-native'
import MapView, { Circle } from 'react-native-maps'
import { MapPin } from 'lucide-react-native'
import { useTheme } from '../../../shared/context/ThemeContext'

import MapSearchBar from './MapSearchBar'
import CurrentLocationButton from './CurrentLocationButton'
import LocationSuggestions from './LocationSuggestions'

const RADIUS_METERS = 1000

const MapSection = ({
    coords,
    setCoords,
    onMapLocationSelect,
    onUseCurrentLocation,
    searchText,
    setSearchText,
    searchLoading,
    suggestions,
    onSelectPlace,
}) => {

    const mapRef = useRef(null)
    const { colors } = useTheme()
    const styles = useMemo(() => createStyles(colors), [colors])

    const handleRegionChangeComplete = useCallback(
        (region) => {
            const newCoords = {
                latitude: region.latitude,
                longitude: region.longitude,
            }

            setCoords(newCoords)
            onMapLocationSelect?.(newCoords)
        },
        [setCoords, onMapLocationSelect]
    )

    return (
        <View style={styles.container}>

            <MapView
                ref={mapRef}
                style={StyleSheet.absoluteFillObject}
                initialRegion={{
                    ...coords,
                    latitudeDelta: 0.02,
                    longitudeDelta: 0.02,
                }}
                onRegionChangeComplete={handleRegionChangeComplete}
                showsUserLocation
                showsMyLocationButton={false}
            >
                <Circle
                    center={coords}
                    radius={RADIUS_METERS}
                    strokeWidth={2}
                    strokeColor="rgba(0,0,0,0.6)"
                    fillColor="rgba(0,0,0,0.08)"
                />
            </MapView>

            {/* Premium Fixed Marker */}
            <View pointerEvents="none" style={styles.markerWrapper}>
                {/* <View style={styles.glow} /> */}
                <MapPin
                    size={42}
                    strokeWidth={2.5}
                    // color={colors.primary}

                    // fill={colors.primary}
                    style={styles.marker}
                />
                {/* <View style={styles.shadow} /> */}
            </View>

            <MapSearchBar
                value={searchText}
                onChangeText={setSearchText}
                onClear={() => setSearchText('')}
                loading={searchLoading}
            />

            <LocationSuggestions
                data={suggestions}
                onSelect={onSelectPlace}
            />

            <CurrentLocationButton onPress={onUseCurrentLocation} />

        </View>
    )
}

export default MapSection;
const createStyles = (colors) =>
    StyleSheet.create({
        container: {
            flex: 1,
        },

        markerWrapper: {
            position: 'absolute',
            top: '50%',
            left: '50%',
            alignItems: 'center',
            justifyContent: 'center',
            marginLeft: -21,
            marginTop: -45,
        },

        marker: {
            zIndex: 2,
        },

        shadow: {
            width: 26,
            height: 8,
            borderRadius: 20,
            backgroundColor: 'rgba(0,0,0,0.25)',
            marginTop: -6,
        },

        glow: {
            position: 'absolute',
            width: 70,
            height: 70,
            borderRadius: 35,
            backgroundColor: colors.primary + '20',
        },
    })