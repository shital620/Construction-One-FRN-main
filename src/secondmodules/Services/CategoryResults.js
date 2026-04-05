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
import SearchBar from '../../shared/components/home/SearchBar'  
import CustomHeader from '../../shared/components/layout/CustomHeader'

const CategoryResults = ({ navigation, route }) => {
  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors])

  const keyword = route?.params?.keyword || 'Plumber'

  const [search, setSearch] = useState(keyword)

  // ✅ Dummy Data
 const data = [
  { id: '1', name: 'Ramesh Plumber Shop', rating: '4.0', reviews: '5', distance: '25-30 Min' },
  { id: '2', name: 'Ramesh Plumber Shop', rating: '4.0', reviews: '5', distance: '26-30 Min' },
  { id: '3', name: 'Ramesh Plumbers Shop', rating: '4.0', reviews: '5', distance: '25-30 Min' },
  { id: '4', name: 'Ramesh Plumber Shop', rating: '4.0', reviews: '5', distance: '25-30 Min' },
  { id: '5', name: 'Ramesh Plumber Shop', rating: '4.0', reviews: '5', distance: '25-30 Min' },
  { id: '6', name: 'Ramesh Plumber Shop', rating: '4.0', reviews: '5', distance: '25-30 Min' },
  { id: '7', name: 'Ramesh Plumber Shop', rating: '4.0', reviews: '5', distance: '25-30 Min' },
  { id: '8', name: 'Ramesh Plumber Shop', rating: '4.0', reviews: '5', distance: '25-30 Min' },
]

  // 🔍 Filter Logic
  const filteredData = useMemo(() => {
    if (!search.trim()) return data
    return data.filter(item =>
      item.name.toLowerCase().includes(search.toLowerCase())
    )
  }, [search])

  const handleFilterPress = () => {
    navigation.navigate('FilterScreen');
  }

  const handleCameraPress = () => {
    navigation.navigate('VisualSearchCamera');
  }

  const handleMicPress = async () => {
    try {
      const { startVoiceSearch } = require('../../shared/services/voiceSearchService');
      const text = await startVoiceSearch();
      if (text) {
        setSearch(text);
      }
    } catch (error) {
      console.log('Voice search error:', error);
    }
  }

  const handleSearchPress = () => {
    // Already searching as you type
    console.log('Search pressed');
  }

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={dummyImage.person1} style={styles.image} />
      <View style={styles.cardContent}>
        <Text style={styles.rating}>⭐ {item.rating}</Text>
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.distance}>📍 {item.distance}</Text>
      </View>
    </View>
  )

  return (
    <MainView topSafe bottomSafe>
      {/* Header */}
      <CustomHeader title="Search" showBack />

      {/* Updated Search Bar with all features */}
      <SearchBar
        value={search}
        onChangeText={(text) => {
          setSearch(text)
        }}
        onPressFilter={handleFilterPress}
        onPressMic={handleMicPress}
        onPressCamera={handleCameraPress}
        onPressSearch={handleSearchPress}
        placeholder="Search services"
        editable={true}
        showQrCode={true}
      />

      {/* Section Title */}
      <View style={styles.sectionRow}>
        <Text style={styles.sectionTitle}>
          {search} Near You
        </Text>
        <TouchableOpacity>
          <Text style={[styles.seeAllText, { color: colors.primary }]}>See All</Text>
        </TouchableOpacity>
      </View>

      {/* Grid List */}
      <FlatList
        data={filteredData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="search-outline" size={50} color={colors.border} />
            <Text style={styles.noResult}>No services found</Text>
          </View>
        }
      />
    </MainView>
  )
}

export default CategoryResults

const getStyles = (colors) =>
  StyleSheet.create({
    sectionRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: s(16),
      marginTop: vs(16),
      marginBottom: vs(10),
    },
    sectionTitle: {
      fontSize: fs(16),
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
    },
    seeAllText: {
      fontSize: fs(14),
      fontFamily: Fonts.InterMedium,
    },
    columnWrapper: {
      justifyContent: 'space-between',
      paddingHorizontal: s(16),
    },
    listContainer: {
      paddingBottom: vs(20),
    },
    card: {
      width: '48%',
      backgroundColor: colors.surface,
      borderRadius: s(12),
      marginBottom: vs(12),
      borderWidth: 1,
      borderColor: colors.border + '30',
      overflow: 'hidden',
    },
    cardContent: {
      padding: s(8),
    },
    image: {
      width: '100%',
      height: vs(100),
    },
    rating: {
      fontSize: fs(12),
      color: colors.primary,
      fontFamily: Fonts.InterRegular,
      marginBottom: vs(2),
    },
    title: {
      fontSize: fs(14),
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
      marginBottom: vs(2),
    },
    distance: {
      fontSize: fs(12),
      color: colors.textSecondary,
      fontFamily: Fonts.InterRegular,
    },
    emptyContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: vs(50),
    },
    noResult: {
      marginTop: vs(10),
      fontSize: fs(14),
      color: colors.textSecondary,
      fontFamily: Fonts.InterRegular,
    },
  })