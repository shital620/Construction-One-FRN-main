import React, { useMemo } from 'react'
import {
  View,
  Text,
  StyleSheet,
  Image,
} from 'react-native'

import { useTheme } from '../../shared/context/ThemeContext'
import { Fonts, s, vs, fs } from '../../shared/constant'

const Portfolio = ({
  image,
  title,
  subtitle,
  status,
}) => {
  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors])

  const isCompleted = status === 'Completed'

  return (
    
    <View style={styles.card}>

      <Image source={image} style={styles.image} />

      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>

        <View
          style={[
            styles.statusBadge,
            { backgroundColor: isCompleted ? '#22C55E' : '#F97316' }
          ]}
        >
          <Text style={styles.statusText}>{status}</Text>
        </View>
      </View>

    </View>
  )
}

export default Portfolio
const getStyles = (colors) =>
  StyleSheet.create({

    card: {
      width: s(260),
      backgroundColor: colors.background,
      borderRadius: 16,
      marginRight: s(16),
      overflow: 'hidden',
      elevation: 1,
      margin:5,
      marginBottom:80
    },

    image: {
      width: '100%',
      height: vs(140),
    },

    content: {
      padding: s(14),
    },

    title: {
      fontSize: fs(14),
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
    },

    subtitle: {
      fontSize: fs(12),
      color: colors.textSecondary,
      marginTop: 4,
      fontFamily: Fonts.InterRegular,
    },

    statusBadge: {
      alignSelf: 'flex-start',
      paddingHorizontal: s(10),
      paddingVertical: vs(4),
      borderRadius: 20,
      marginTop: vs(10),
    },

    statusText: {
      color: colors.background,
      fontSize: fs(10),
      fontFamily: Fonts.InterMedium,
    },

  })