// BookingCard.js
import React, { useMemo } from 'react'
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from 'react-native'

import Ionicons from '@react-native-vector-icons/ionicons'
import { useTheme } from '../../../context/ThemeContext'
import { Fonts, s, vs, fs } from '../../../constant'

const BookingCard = ({
  image,
  name,
  location,
  bookingId,
  rating,
  reviews,
  date,
  status, // 'Upcoming', 'Completed', 'Cancelled'
  primaryButtonTitle,
  secondaryButtonTitle,
  onPrimaryPress,
  onSecondaryPress,
}) => {
  const { colors } = useTheme()
  const styles = useMemo(() => getStyles(colors), [colors])

  const getButtonTitle = () => {
    switch (status) {
      case 'Upcoming':   return primaryButtonTitle || 'Track Location'
      case 'Completed':  return 'View Invoice'
      case 'Cancelled':  return 'Re-Book'
      default:           return 'View Details'
    }
  }

  return (
    <View style={styles.card}>

      {/* Top Row */}
      <View style={styles.topRow}>
        <Image source={image} style={styles.image} />

        <View style={{ flex: 1, marginLeft: s(12) }}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.location}>{location}</Text>
          <Text style={styles.bookingId}>Booking ID: {bookingId}</Text>

          {/* Rating */}
          <View style={styles.ratingRow}>
            {[...Array(5)].map((_, i) => (
              <Ionicons
                key={i}
                name="star"
                size={14}
                color={colors.primary}
              />
            ))}
            <Text style={styles.reviewText}>
              {rating} ({reviews} reviews)
            </Text>
          </View>

          <Text style={styles.date}>Date: {date}</Text>
        </View>
      </View>

      {/* Status Badge for Completed/Cancelled */}
      {status !== 'Upcoming' && (
        <View style={styles.statusRow}>
          <View style={[
            styles.statusBadge,
            status === 'Completed' && styles.completedBadge,
            status === 'Cancelled' && styles.cancelledBadge,
          ]}>
            <Text style={styles.statusText}>{status}</Text>
          </View>
        </View>
      )}

      {/* Buttons */}
      <View style={styles.buttonRow}>
        {status === 'Upcoming' ? (
          <>
            <TouchableOpacity style={styles.primaryBtn} onPress={onPrimaryPress}>
              <Text style={styles.primaryText}>
                {primaryButtonTitle || 'Track Location'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.secondaryBtn} onPress={onSecondaryPress}>
              <Text style={styles.secondaryText}>
                {secondaryButtonTitle || 'Cancel Booking'}
              </Text>
            </TouchableOpacity>
          </>
        ) : (
          <TouchableOpacity
            style={styles.singleButton}
            onPress={status === 'Completed' ? onPrimaryPress : onSecondaryPress}
          >
            <Text style={styles.singleButtonText}>{getButtonTitle()}</Text>
          </TouchableOpacity>
        )}
      </View>

    </View>
  )
}

export default BookingCard

const getStyles = (colors) =>
  StyleSheet.create({

    card: {
      backgroundColor: colors.card,
      borderRadius: 14,
      padding: s(14),
      marginVertical: vs(10),
      elevation: 3,
      borderWidth: 1,
      borderColor: colors.border,
    },

    topRow: {
      flexDirection: 'row',
    },

    image: {
      width: 93,
      height: 122,
      borderRadius: 12,
    },

    name: {
      fontSize: fs(14),
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
    },

    location: {
      fontSize: fs(12),
      color: colors.textSecondary,
      marginTop: 2,
      fontFamily: Fonts.InterRegular,


    },

    bookingId: {
      fontSize: fs(11),
      color: colors.textSecondary,
      marginTop: 2,
      fontFamily: Fonts.InterRegular,

    },

    ratingRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 4,
    },

    reviewText: {
      fontSize: fs(11),
      color: colors.textSecondary,
      marginLeft: 6,
      fontFamily: Fonts.InterRegular,

    },

    date: {
      fontSize: fs(11),
      color: colors.textSecondary,
      marginTop: 4,
      fontFamily: Fonts.InterRegular,

    },

    statusRow: {
      marginTop: vs(-20),
      alignItems: 'center',
    },

    statusBadge: {
      paddingHorizontal: s(12),
      paddingVertical: vs(4),
      borderRadius: 15,
      backgroundColor: colors.surfaceLight,
    },

    completedBadge: {
      backgroundColor: colors.successLight,
    },

    cancelledBadge: {
      backgroundColor: colors.dangerLight,
    },

    statusText: {
      fontSize: fs(11),
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
    },

    buttonRow: {
      flexDirection: 'row',
      marginTop: vs(12),
    },

    primaryBtn: {
      flex: 1,
      backgroundColor: colors.primary,
      paddingVertical: vs(10),
      borderRadius: 8,
      alignItems: 'center',
      marginRight: s(8),
    },

    primaryText: {
      color: colors.background,
      fontSize: fs(12),
      fontFamily: Fonts.InterSemiBold,
    },

    secondaryBtn: {
      flex: 1,
      backgroundColor: colors.surface,
      paddingVertical: vs(10),
      borderRadius: 8,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: colors.border,
    },

    secondaryText: {
      color: colors.textPrimary,
      fontSize: fs(12),
      fontFamily: Fonts.PoppinsLight,
    },

    singleButton: {
      flex: 1,
      backgroundColor: colors.primary,
      paddingVertical: vs(10),
      borderRadius: 8,
      alignItems: 'center',
    },

    singleButtonText: {
      color: colors.background,
      fontSize: fs(12),
      fontFamily: Fonts.InterSemiBold,
    },

  })