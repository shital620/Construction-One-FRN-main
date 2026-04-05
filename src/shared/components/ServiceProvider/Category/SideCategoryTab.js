import React, { useMemo } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
} from 'react-native'

import { useTheme } from '../../../context/ThemeContext'
import { Fonts, s, vs, fs } from '../../../constant'

const SideCategoryTab = ({ data, activeId, onSelect }) => {
  const { colors } = useTheme()
  const styles = useMemo(() => getStyles(colors), [colors])

  const renderItem = ({ item }) => {
    const isActive = item.id === activeId

    return (
      <TouchableOpacity
        style={[
          styles.itemContainer,
          isActive && styles.activeContainer,
        ]}
        onPress={() => onSelect(item.id)}
      >
        <View
          style={[
            styles.iconCircle,
            isActive && styles.activeCircle,
          ]}
        >
          <Image
            source={item.icon}
            style={[
              styles.iconImage,
              { tintColor: isActive ? colors.background : colors.primary },
            ]}
          />
        </View>

        <Text
          style={[
            styles.label,
            isActive && { color: colors.primary },
          ]}
        >
          {item.name}
        </Text>
      </TouchableOpacity>
    )
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
      />
    </View>
  )
}

export default SideCategoryTab
const getStyles = (colors) =>
  StyleSheet.create({
    container: {
      width: s(95),
      backgroundColor: colors.surface,
      paddingTop: vs(10),
    },

    itemContainer: {
      alignItems: 'center',
      paddingVertical: vs(10),
      
    },

    activeContainer: {
      borderRightWidth: 3,
      borderRightColor: colors.primary,
      backgroundColor: colors.background,
    },

    iconCircle: {
      width: s(55),
      height: s(55),
      borderRadius: s(30),
      backgroundColor: colors.background,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: vs(5),
    },

    activeCircle: {
      backgroundColor: colors.secondary,
      // border-right: 2px solid #ccc; 
      borderRightColor:colors.primary
    },

    iconImage: {
      width: s(24),
      height: s(24),
      resizeMode: 'contain',
    },

    label: {
      fontSize: fs(11),
      fontFamily: Fonts.InterMedium,
      color: colors.textPrimary,
      textAlign: 'center',
    },
  })