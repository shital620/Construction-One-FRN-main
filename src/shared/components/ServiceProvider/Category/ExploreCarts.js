import React, { useMemo } from 'react'
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
} from 'react-native'

import { useTheme } from '../../../context/ThemeContext'
import { Fonts, s, vs, fs } from '../../../constant'
import { dummyImage } from '../../../constant/images'

const ExploreCarts = ({ data = [] })=> {
  const { colors } = useTheme()
  const styles = useMemo(() => getStyles(colors), [colors])

  const providers = [
    {
      id: '1',
      title: 'Electrical Service',
      sub: '149 Providers',
      image: dummyImage.similarstore1,
    },
    {
      id: '2',
      title: 'Flooring & Tiles',
      sub: '150 Providers',
      image: dummyImage.similarstore2,
    },
    {
      id: '3',
      title: 'Architecture',
      sub: '142 Providers',
      image: dummyImage.similarstore1,
    },
  ]

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={item.image} style={styles.image} />

      <Text style={styles.title} numberOfLines={1}>
        {item.title}
      </Text>

      <Text style={styles.sub}>{item.sub}</Text>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Explore</Text>
      </TouchableOpacity>
    </View>
  )

  return (
    <View style={styles.container}>

      {/* Section Header */}
      {/* <View style={styles.headerRow}>
        <Text style={styles.sectionTitle}>Popular Services</Text>

        <TouchableOpacity
          onPress={() => navigation?.navigate('ServicesScreen')}
        >
          <Text style={styles.viewAll}>View All</Text>
        </TouchableOpacity>
      </View> */}

      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingLeft: s(2) }}
      />
    </View>
  )
}

export default ExploreCarts
const getStyles = (colors) =>
  StyleSheet.create({
    container: {
      marginTop: vs(15),
    },

    headerRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: s(14),
      marginBottom: vs(10),
    },

    sectionTitle: {
      fontSize: fs(16),
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
    },

    viewAll: {
      fontSize: fs(13),
      fontFamily: Fonts.InterMedium,
      color: colors.primary,
    },

    card: {
      width: s(165),   // 🔥 fixed width for horizontal
      backgroundColor: colors.surface,
      borderRadius: s(14),
      padding: s(10),
      marginRight: s(12),
      elevation: 0,
      paddingHorizontal: s(2),
      
    },
    

    image: {
      width: '100%',
      height: vs(85),
      borderRadius: s(10),
      marginBottom: vs(8),
    },

    title: {
      fontSize: fs(13),
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
    },

    sub: {
      fontSize: fs(11),
      fontFamily: Fonts.InterRegular,
      color: colors.textSecondary,
      marginTop: 2,
    },

    button: {
      backgroundColor: colors.primary,
      paddingVertical: vs(6),
      borderRadius: s(8),
      alignItems: 'center',
      marginTop: vs(8),
    },

    buttonText: {
      color: colors.card,
      fontSize: fs(11),
      fontFamily: Fonts.InterMedium,
    },
  })