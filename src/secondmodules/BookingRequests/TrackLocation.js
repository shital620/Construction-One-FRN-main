// screens/TrackLocation.js

import React, { useMemo, useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
} from 'react-native'

import Ionicons from '@react-native-vector-icons/ionicons'
import MapSection from '../../shared/components/location/MapSection'
import { dummyImage } from '../../shared/constant/images'
import CustomHeader from '../../shared/components/layout/CustomHeader'
import { useTheme } from '../../shared/context/ThemeContext'
import { FONTS, fs, s, vs } from '../../shared/constant'
import MainView from '../../shared/components/layout/MainView'


const TrackLocation = ({ navigation }) => {

  const { colors } = useTheme()
  const styles = useMemo(() => getStyles(colors), [colors])

  const [coords, setCoords] = useState({
    latitude: 23.2599,
    longitude: 77.4126,
  })

  return (
    <MainView topSafe bottomSafe>
    <View style={styles.container}>

      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />

      {/* Header */}
      <CustomHeader
        title={'Track Location'}
        showBack
      />

      {/* Map */}
      <View style={styles.mapContainer}>
        <MapSection
          coords={coords}
          setCoords={setCoords}
          destinationCoords={{
            latitude: 23.2550,
            longitude: 77.4050,
          }}
          showRoute={true}
          routeCoordinates={[
            { latitude: 23.2599, longitude: 77.4126 },
            { latitude: 23.2620, longitude: 77.4150 },
            { latitude: 23.2650, longitude: 77.4200 },
            { latitude: 23.2580, longitude: 77.4100 },
            { latitude: 23.2550, longitude: 77.4050 },
          ]}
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
        <TouchableOpacity
          style={styles.secondaryBtn}
          onPress={() => navigation.navigate('BookingDetails')}
        >
          <Text style={styles.secondaryText}>View details</Text>
        </TouchableOpacity>

      </View>

    </View>
    </MainView>
  )
}

export default TrackLocation


/* ================= Styles ================= */

const getStyles = (colors) =>
  StyleSheet.create({

    container: {
      flex: 1,
      backgroundColor: colors.background,
    },

    mapContainer: {
      flex: 1,
    },

    bottomCard: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: colors.card,
      borderTopLeftRadius: s(24),
      borderTopRightRadius: s(24),
      padding: s(20),
      elevation: 15,
      shadowColor: colors.shadow,
      shadowOpacity: 0.1,
      shadowRadius: 8,
      shadowOffset: { width: 0, height: -2 },
    },

    arrivalRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: vs(16),
    },

    avatar: {
      width: s(50),
      height: s(50),
      borderRadius: s(25),
    },

    arrivalTitle: {
      fontSize: fs(14),
      color: colors.textSecondary,
      fontFamily: FONTS.InterRegular,
    },

    arrivalTime: {
      fontSize: fs(18),
      color: colors.textPrimary,
      fontFamily: FONTS.InterSemiBold,
      marginTop: vs(4),
    },

    distance: {
      fontSize: fs(14),
      color: colors.textSecondary,
      fontFamily: FONTS.InterMedium,
    },

    primaryBtn: {
      backgroundColor: colors.primary,
      paddingVertical: vs(14),
      borderRadius: s(10),
      alignItems: 'center',
      marginBottom: vs(12),
    },

    primaryText: {
      color: colors.background,
      fontSize: fs(14),
      fontFamily: FONTS.InterSemiBold,
    },

    secondaryBtn: {
      borderWidth: 1,
      borderColor: colors.border,
      paddingVertical: vs(14),
      borderRadius: s(10),
      alignItems: 'center',
    },

    secondaryText: {
      color: colors.textPrimary,
      fontSize: fs(14),
      fontFamily: FONTS.InterMedium,
    },

  })