import React, { useMemo } from 'react'
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from 'react-native'

import { useTheme } from '../../../context/ThemeContext'
import { Fonts, s, vs, fs } from '../../../constant'
import { Icon } from '../../../constant/images'
import { useNavigation } from '@react-navigation/native'



const PopularServices = () => {
  const theme = useTheme()
  const { colors = {} } = theme || {}
  const styles = useMemo(() => getStyles(colors), [colors])
  const navigation = useNavigation()

  const services = [
    { id: '1', name: 'Architecture', image: Icon.architecture },
    { id: '2', name: 'Engineer', image: Icon.engineer },
    { id: '3', name: 'Builder', image: Icon.builder },
    { id: '4', name: 'Contractors', image: Icon.contractor },
    { id: '5', name: 'Lab testing', image: Icon.lab },
  ]

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerRow}>
        <Text style={styles.title}>Popular Services</Text>
       <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => navigation.navigate('ServicesScreen')}
        >
        <Text style={styles.viewAll}>View All</Text>
        </TouchableOpacity>
      </View>

      {/* Services Row (No Scroll) */}
      <View style={styles.row}>
        {services.map((item) => (
          <TouchableOpacity key={item.id} style={styles.serviceItem}>
            <View style={styles.iconCircle}>
              <Image source={item.image} style={styles.iconImage} />
            </View>
            <Text style={styles.serviceText}>{item.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  )
}

export default PopularServices
const getStyles = (colors) =>
  StyleSheet.create({
    container: {
      paddingHorizontal: s(14),
      marginTop: vs(20),
    },

    headerRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: vs(14),
    },

    title: {
      fontSize: fs(18),
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
    },

    viewAll: {
      fontSize: fs(14),
      fontFamily: Fonts.InterMedium,
      color: colors.primary,
    },

    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },

    serviceItem: {
      alignItems: 'center',
      width: s(65),
    },

    iconCircle: {
      width: s(65),
      height: s(65),
      borderRadius: s(40),
      backgroundColor: '#F5E9DD',   // beige background like screenshot
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: vs(6),
    },

    iconImage: {
      width: s(28),
      height: s(28),
      resizeMode: 'contain',
      tintColor: colors.primary,   // orange icon color
    },

    serviceText: {
      fontSize: fs(12),
      fontFamily: Fonts.InterMedium,
      color: colors.textPrimary,
      textAlign: 'center',
    },
  })