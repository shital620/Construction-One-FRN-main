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

const ConsultantsExperts = () => {
  const theme = useTheme()
  const { colors = {} } = theme || {}
  const styles = useMemo(() => getStyles(colors), [colors])

  const experts = [
    {
      id: '1',
      name: 'Rahul Mehta',
      role: 'Civil Engineer',
      image: dummyImage.person1,
    },
    {
      id: '2',
      name: 'Suresh Patel',
      role: 'Architect',
      image: dummyImage.person2,
    },
    {
      id: '3',
      name: 'Rahul Mehta',
      role: 'Interior Designer',
      image: dummyImage.person3,
    },
    {
      id: '4',
      name: 'Rahul Mehta',
      role: 'Structural Engineer',
      image: dummyImage.person4,
    },
  ]

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card}>
      <Image source={item.image} style={styles.image} />
      <Text style={styles.name} numberOfLines={1}>
        {item.name}
      </Text>
      <Text style={styles.role} numberOfLines={1}>
        {item.role}
      </Text>
    </TouchableOpacity>
  )

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Consultants & Experts</Text>

      <FlatList
        data={experts}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
      />
    </View>
  )
}

export default ConsultantsExperts
const getStyles = (colors) =>
  StyleSheet.create({
    container: {
      paddingHorizontal: s(14),
      marginTop: vs(20),
    },

    title: {
      fontSize: fs(18),
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
      marginBottom: vs(12),
    },

    card: {
      alignItems: 'center',
      marginRight: s(16),
      width: s(95),
    },

    image: {
      width: s(75),
      height: s(75),
      borderRadius: s(40),
      marginBottom: vs(8),
    },

    name: {
      fontSize: fs(13),
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
      textAlign: 'center',
    },

    role: {
      fontSize: fs(11),
      fontFamily: Fonts.InterRegular,
      color: colors.textSecondary,
      textAlign: 'center',
      marginTop: 2,
    },
  })