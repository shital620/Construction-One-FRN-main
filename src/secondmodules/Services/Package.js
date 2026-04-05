import React, { useMemo, useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native'
import Ionicons from '@react-native-vector-icons/ionicons'
import { useTheme } from '../../shared/context/ThemeContext'
import { Fonts, s, vs, fs } from '../../shared/constant'

const Package = () => {
 const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors])

  const [selectedPrice, setSelectedPrice] = useState('$90')

  const prices = ['$700', '$300', '$90']

  const features = [
    'Revision',
    '2D Floor plan (up to 2000 SQF)',
    '1 Concept Design',
    '2 Revisions Included',
    'Delivery in 5 days',
    'Email Support',
    'High resolution jpeg',
  ]

  return (
    <View style={styles.container}>

      {/* Title */}
      {/* <Text style={styles.heading}>Package</Text> */}

      {/* Price Tabs */}
      <View style={styles.priceRow}>
        {prices.map((price) => {
          const isActive = selectedPrice === price

          return (
            <TouchableOpacity
              key={price}
              onPress={() => setSelectedPrice(price)}
              style={styles.priceTab}
            >
              <Text
                style={[
                  styles.priceText,
                  isActive && styles.activePriceText,
                ]}
              >
                {price}
              </Text>

              {isActive && <View style={styles.activeLine} />}
            </TouchableOpacity>
          )
        })}
      </View>

      {/* Package Name */}
      <Text style={styles.packageTitle}>Basic</Text>

      <Text style={styles.subtitle}>
        Perfect for small project and quick consultations.
      </Text>

      {/* Features */}
      <View style={{ marginTop: vs(10) }}>
        {features.map((item, index) => (
          <View key={index} style={styles.featureRow}>
            <Text style={styles.featureText}>{item}</Text>
            <Ionicons
              name="checkmark-circle"
              size={18}
              color="#22C55E"
            />
          </View>
        ))}
      </View>

      {/* Continue Button */}
      <TouchableOpacity style={styles.continueBtn}>
        <Text style={styles.continueText}>
          Continue {selectedPrice}
        </Text>
      </TouchableOpacity>

    </View>
  )
}

export default Package

const getStyles = (colors) =>
  StyleSheet.create({

    container: {
      padding: s(16),
      backgroundColor: colors.background,
    },

    heading: {
      fontSize: fs(16),
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
      marginBottom: vs(10),
    },

    priceRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: vs(16),
    },

    priceTab: {
      alignItems: 'center',
      flex: 1,
    },

    priceText: {
      fontSize: fs(14),
      color: colors.textSecondary,
      fontFamily: Fonts.InterMedium,
    },

    activePriceText: {
      color: colors.textPrimary,
      fontFamily: Fonts.InterSemiBold,
    },

    activeLine: {
      marginTop: 6,
      height: 2,
      width: '60%',
      backgroundColor: colors.textPrimary,
      borderRadius: 2,
      fontFamily: Fonts.InterSemiBold,
    },

    packageTitle: {
      fontSize: fs(14),
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
    },

    subtitle: {
      fontSize: fs(12),
      color: colors.textSecondary,
      marginTop: 4,
      fontFamily: Fonts.InterSemiBold,
    },

    featureRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: vs(8),
    },

    featureText: {
      fontSize: fs(12),
      color: colors.textPrimary,
      fontFamily: Fonts.InterRegular,
    },

    continueBtn: {
      marginTop: vs(20),
      borderWidth: 1.5,
      borderColor: colors.primary,
      borderRadius: s(10),
      paddingVertical: vs(15),
      alignItems: 'center',
    
    },

    continueText: {
      color: colors.primary,
      fontSize: fs(14),
      fontFamily: Fonts.InterSemiBold,
    },

  })
