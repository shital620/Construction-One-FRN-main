import React, { useMemo } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native'

import { useTheme } from '../../../context/ThemeContext'
import { Fonts, s, vs, fs } from '../../../constant'

const SectionHeader = ({
  title,
  onPress,
  showViewAll = true,
  containerStyle,
}) => {
  const { colors } = useTheme()
  const styles = useMemo(() => getStyles(colors), [colors])

  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={styles.title}>{title}</Text>

      {showViewAll && (
        <TouchableOpacity onPress={onPress}>
          <Text style={styles.viewAll}>View All</Text>
        </TouchableOpacity>
      )}
    </View>
  )
}

export default SectionHeader
const getStyles = (colors) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginVertical: vs(10),
      paddingHorizontal: s(14),
    },

    title: {
      fontSize: fs(16),
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
    },

    viewAll: {
      fontSize: fs(13),
      fontFamily: Fonts.InterMedium,
      color: colors.primary,
    },
  })