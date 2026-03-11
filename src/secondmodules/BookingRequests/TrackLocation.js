// screens/TrackLocation.js
import React, { useEffect, useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  TextInput,
  Image,
} from 'react-native'

import Ionicons from '@react-native-vector-icons/ionicons'
import MapSection from '../../shared/components/location/MapSection'
import { dummyImage } from '../../shared/constant/images'
import CustomHeader from '../../shared/components/layout/CustomHeader'

const TrackLocation = ({ navigation }) => {

  const [coords, setCoords] = useState({
    latitude: 23.2599,
    longitude: 77.4126,
  })

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* Header */}
           <CustomHeader
                title={'Track Location'}
                showBack
                
                />

      

      {/* Map */}
      <View style={styles.mapContainer}>
       // TrackLocation.js mein MapSection ko call karte waqt:

<MapSection
    coords={coords}
    setCoords={setCoords}
    destinationCoords={{ 
        latitude: 23.2550, 
        longitude: 77.4050 
    }}
    showRoute={true}
    routeCoordinates={[
        { latitude: 23.2599, longitude: 77.4126 },
        { latitude: 23.2620, longitude: 77.4150 },
        { latitude: 23.2650, longitude: 77.4200 },
        { latitude: 23.2580, longitude: 77.4100 },
        { latitude: 23.2550, longitude: 77.4050 },
    ]}
    // bookingData={bookingDetails}
    // ... other props
/>
      </View>

      {/* Bottom Card */}
      <View style={styles.bottomCard}>

        <View style={styles.arrivalRow}>
          <Image
            source={dummyImage.person1}
            style={styles.avatar}
          />

          <View style={{ flex: 1, marginLeft: 10 }}>
            <Text style={styles.arrivalTitle}>
              Gary will arrive in
            </Text>

            <Text style={styles.arrivalTime}>
              20 Minutes <Text style={styles.distance}>(3.4Km)</Text>
            </Text>
          </View>
        </View>

        {/* Contact Button */}
        <TouchableOpacity style={styles.primaryBtn}>
          <Text style={styles.primaryText}>Contact now</Text>
        </TouchableOpacity>

        {/* View Details */}
        <TouchableOpacity style={styles.secondaryBtn} onPress={()=> navigation.navigate('BookingDetails')}>
          <Text style={styles.secondaryText}>View details</Text>
        </TouchableOpacity>

      </View>

    </View>
  )
}

export default TrackLocation
const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderColor: '#F3F4F6',
    backgroundColor: colors.background,
    zIndex: 10,
  },

  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },

  searchWrapper: {
    position: 'absolute',
    top: 70,
    left: 16,
    right: 16,
    backgroundColor: colors.background,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 44,
    elevation: 4,
    zIndex: 20,
  },

  searchInput: {
    flex: 1,
    marginHorizontal: 8,
    fontSize: 14,
    color: '#111827',
  },

  mapContainer: {
    flex: 1,
  },

  bottomCard: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    elevation: 15,
  },

  arrivalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },

  arrivalTitle: {
    fontSize: 14,
    color: colors.textPrimary,
  },

  arrivalTime: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
    marginTop: 4,
  },

  distance: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textPrimary,
  },

  primaryBtn: {
    backgroundColor: colors.Primary,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 12,
  },

  primaryText: {
    color: colors.background,
    fontSize: 14,
    fontWeight: '600',
  },

  secondaryBtn: {
    borderWidth: 1,
    borderColor: colors.surface,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },

  secondaryText: {
    color:colors.textPrimary,
    fontSize: 14,
    fontWeight: '500',
  },

})