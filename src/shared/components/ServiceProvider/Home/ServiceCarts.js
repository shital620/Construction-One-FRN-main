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
import {dummyImage} from '../../../constant/images'
import { useNavigation } from '@react-navigation/native'


const ServiceCarts = ({ data = [] }) => {
  const theme = useTheme()
  const { colors = {} } = theme || {}
  const styles = useMemo(() => getStyles(colors), [colors])
    const navigation = useNavigation()



  const providers = [
    {
      id: '1',
      name: 'Ramesh Yadav',
      role: 'Painter',
      exp: '10 years of experience',
      image: dummyImage.person4,
    },
    {
      id: '2',
      name: 'Ramesh Yadav',
      role: 'Plumber',
      exp: '10 years of experience',
     image: dummyImage.person1,
    },
    {
      id: '3',
      name: 'Ramesh Yadav',
      role: 'Plumber',
      exp: '10 years of experience',
      image: dummyImage.person4,
    },
    {
      id: '4',
      name: 'Ramesh Yadav',
      role: 'Painter',
      exp: '10 years of experience',
      image: dummyImage.person3,
    },
  ]

  const renderItem = ({ item }) => (
  <View style={styles.card}>

    <View style={styles.imageWrapper}>
      <Image source={item.image} style={styles.image} />

      {/* ADD BUTTON */}
      <TouchableOpacity style={styles.addBtn}>
        <Text style={styles.addText}>+ Add</Text>
      </TouchableOpacity>
    </View>

    <Text style={styles.name}>{item.name}</Text>
    <Text style={styles.role}>{item.role}</Text>
    <Text style={styles.exp}>{item.exp}</Text>

    <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Description')}>
      <Text style={styles.buttonText}>View Profile</Text>
    </TouchableOpacity>

  </View>
)

  return (
    <View style={styles.container}>

      {/* Header Row */}
      <View style={styles.headerRow}>
        <Text style={styles.title}>Service Providers</Text>

        <TouchableOpacity>
          <Text style={styles.viewAll}>View All</Text>
        </TouchableOpacity>
      </View>

      {/* Grid List */}
      <FlatList
        data={providers}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  )
}

export default ServiceCarts
const getStyles = (colors) =>
  StyleSheet.create({
    container: {
      paddingHorizontal: s(2),
      marginTop: vs(15),
    },

    headerRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: vs(12),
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

    card: {
      backgroundColor: colors.surface,
      width: '48%',
      borderRadius: s(14),
      padding: s(10),
      marginBottom: vs(15),
      elevation: 3,
      
    },

    image: {
      width: '100%',
      height: vs(110),
      borderRadius: s(12),
      marginBottom: vs(8),
    },

    name: {
      fontSize: fs(14),
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
    },

    role: {
      fontSize: fs(12),
      fontFamily: Fonts.InterMedium,
      color: colors.textSecondary,
      marginTop: 2,
    },

    exp: {
      fontSize: fs(11),
      fontFamily: Fonts.InterRegular,
      color: colors.textSecondary,
      marginVertical: vs(4),
    },

    button: {
      backgroundColor: colors.primary,
      paddingVertical: vs(6),
      borderRadius: s(8),
      alignItems: 'center',
      marginTop: vs(6),
    },

    buttonText: {
      color: colors.white,
      fontSize: fs(14),
      fontFamily: Fonts.InterMedium,
    },
    imageWrapper: {
  position: 'relative',
},

addBtn: {
  position: 'absolute',
  top: vs(84),
  right: s(6),
  backgroundColor: colors.primary,
  paddingHorizontal: s(10),
  paddingVertical: vs(3),
  borderRadius: s(6),
},

addText: {
  color: colors.white,
  fontSize: fs(12),
  fontFamily: Fonts.InterMedium,
},
  })