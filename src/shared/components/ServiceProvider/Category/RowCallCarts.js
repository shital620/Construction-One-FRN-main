import React, { useMemo } from 'react'
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Platform,
} from 'react-native'

import { useTheme } from '../../../context/ThemeContext'
import { Fonts, s, vs, fs } from '../../../constant'
import Ionicons from '@react-native-vector-icons/ionicons'

const RowCallCarts = ({
  image,
  name,
  experience,
  rating,
  onCallPress,
  containerStyle,
}) => {
  const { colors } = useTheme()
  const styles = useMemo(() => getStyles(colors), [colors])

  return (
    <View style={[styles.container, containerStyle]}>

      {/* Profile Image */}
      <Image source={image} style={styles.profileImg} />

      {/* Info Section */}
      <View style={styles.infoContainer}>
        <Text style={styles.name} numberOfLines={2}>
          {name}
        </Text>

        <Text style={styles.exp} numberOfLines={2}>
          {experience}
        </Text>

        <View style={styles.ratingRow}>
          <Ionicons name="star" size={14} color="#F59E0B" />
          <Text style={styles.ratingText}>{rating}</Text>
        </View>
      </View>

      {/* Call Button */}
      <TouchableOpacity
        style={styles.callBtn}
        activeOpacity={0.8}
        onPress={onCallPress}
      >
        <Text style={styles.callText}>Call Now</Text>
      </TouchableOpacity>

    </View>
  )
}

export default RowCallCarts
const getStyles = (colors) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.surface,
      paddingVertical: vs(12),
      paddingHorizontal: s(14),
      borderRadius: s(10),
      marginBottom: vs(12),

      // Shadow
      ...Platform.select({
        ios: {
          shadowColor: '#000',
          shadowOpacity: 0.08,
          shadowRadius: 6,
          shadowOffset: { width: 0, height: 3 },
        },
        android: {
          elevation: 3,
        },
      }),
    },

    profileImg: {
      width: s(52),
      height: s(52),
      borderRadius: s(26),
      marginRight: s(12),
    },

    infoContainer: {
      flex: 1,
      justifyContent: 'center',
    },

    name: {
      fontFamily: Fonts.InterSemiBold,
      fontSize: fs(14),
      color: colors.textPrimary,
    },

    exp: {
      fontSize: fs(12),
      fontFamily: Fonts.InterRegular,
      color: colors.textSecondary,
      marginTop: 2,
    },

    ratingRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 4,
    },

    ratingText: {
      fontSize: fs(12),
      marginLeft: 4,
      color:colors.primary,
      fontFamily: Fonts.InterMedium,
    },

    callBtn: {
      backgroundColor: colors.primary,
      paddingHorizontal: s(14),
      paddingVertical: vs(7),
      borderRadius: s(8),
    },

    callText: {
      color: colors.white,
      fontSize: fs(12),
      fontFamily: Fonts.InterMedium,
    },
  })