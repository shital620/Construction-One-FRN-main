import React, { useMemo, useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
} from 'react-native'

import Ionicons from '@react-native-vector-icons/ionicons'
import MainView from '../../shared/components/layout/MainView'
import { useTheme } from '../../shared/context/ThemeContext'
import { Fonts, s, vs, fs } from '../../shared/constant'
import { dummyImage } from '../../shared/constant/images'
import SearchBar from './SearchBar'  
import CustomHeader from '../../shared/components/layout/CustomHeader'


const CategoryResults = ({ navigation, route }) => {
  const { colors } = useTheme()
  const styles = useMemo(() => getStyles(colors), [colors])

  const keyword = route?.params?.keyword || 'Plumber'

  const [search, setSearch] = useState(keyword)

  // ✅ Dummy Data
  const data = [
    { id: '1', name: 'Ramesh Plumber Shop', rating: '4.9(91)', distance: '2.5 km' },
    { id: '2', name: 'City Plumbing Works', rating: '4.8(75)', distance: '3.0 km' },
    { id: '3', name: 'Modern Pipe Solutions', rating: '4.7(60)', distance: '1.8 km' },
    { id: '4', name: 'A1 Plumbing Experts', rating: '4.6(40)', distance: '4.2 km' },
    { id: '5', name: 'QuickFix Plumbers', rating: '4.9(120)', distance: '2.0 km' },
    { id: '6', name: 'SuperFlow Services', rating: '4.5(30)', distance: '5.1 km' },
  ]

  // 🔍 Filter Logic
  const filteredData = useMemo(() => {
    if (!search.trim()) return data

    return data.filter(item =>
      item.name.toLowerCase().includes(search.toLowerCase())
    )
  }, [search])

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={dummyImage.person1} style={styles.image} />

      <Text style={styles.rating}>⭐ {item.rating}</Text>
      <Text style={styles.title}>{item.name}</Text>
      <Text style={styles.distance}>📍 {item.distance}</Text>
    </View>
  )

  return (
    <MainView topSafe bottomSafe>

      {/* Header */}
      <CustomHeader
  title="Search"
  showBack/>

      {/* Reusable Search Bar */}
      <SearchBar
        value={search}
        onChangeText={setSearch}
        placeholder="Search services"
        onClear={() => setSearch('')}
        onMicPress={() => alert('Mic Clicked')}
      />

      {/* Section Title */}
      <View style={styles.sectionRow}>
        <Text style={styles.sectionTitle}>
          {search} Near You
        </Text>
        <Text style={{ color: colors.primary }}>See All</Text>
      </View>

      {/* Grid List */}
      <FlatList
        data={filteredData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        contentContainerStyle={{ paddingHorizontal: s(16), paddingBottom: vs(20) }}
        showsVerticalScrollIndicator={false}
      />

      {filteredData.length === 0 && (
        <Text style={styles.noResult}>No services found</Text>
      )}

    </MainView>
  )
}

export default CategoryResults

const getStyles = (colors) =>
  StyleSheet.create({

    header: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: s(16),
      paddingVertical: vs(10),
    },

    headerTitle: {
      fontSize: fs(16),
      fontFamily: Fonts.InterSemiBold,
      marginLeft: s(10),
      color: colors.textPrimary,
    },

    sectionRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: s(16),
      marginTop: vs(16),
      marginBottom: vs(10),
    },

    sectionTitle: {
      fontSize: fs(14),
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
    },

    card: {
      width: '48%',
      backgroundColor: colors.surface,
      borderRadius: s(12),
      padding: s(8),
      marginBottom: vs(12),
      elevation: 2,
    },

    image: {
      width: '100%',
      height: vs(100),
      borderRadius: s(8),
      marginBottom: vs(6),
    },

    rating: {
      fontSize: fs(10),
      color:colors.primary,
    },

    title: {
      fontSize: fs(12),
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
    },

    distance: {
      fontSize: fs(10),
      color: colors.textSecondary,
    },

    noResult: {
      textAlign: 'center',
      marginTop: vs(20),
      fontSize: fs(13),
      color: colors.textSecondary,
    },

  })