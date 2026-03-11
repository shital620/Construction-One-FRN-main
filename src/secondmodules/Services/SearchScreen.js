import React, { useMemo, useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native'

import MainView from '../../shared/components/layout/MainView'
import { useTheme } from '../../shared/context/ThemeContext'
import { Fonts, s, vs, fs } from '../../shared/constant'
import SearchBar from './SearchBar'

const SearchScreen = ({ navigation }) => {
  const { colors } = useTheme()
  const styles = useMemo(() => getStyles(colors), [colors])

  const [search, setSearch] = useState('')
  const [activeChip, setActiveChip] = useState(null)

  const categories = [
    'Roofing contractors',
    'Plumber',
    'Electrician',
    'Carpenter',
    'Painting contractors',
    'Surveyor',
  ]

  // 🔎 Filter Categories Based On Search
  const filteredCategories = useMemo(() => {
    if (!search.trim()) return categories

    return categories.filter(item =>
      item.toLowerCase().includes(search.toLowerCase())
    )
  }, [search])

  return (
    <MainView topSafe bottomSafe>

      <View style={styles.container}>

        {/* 🔍 Search Bar */}
        <SearchBar
          value={search}
          onChangeText={(text) => {
            setSearch(text)
            setActiveChip(null)
          }}
          placeholder="Search for services"
          onClear={() => {
            setSearch('')
            setActiveChip(null)
          }}
          onMicPress={() => alert('Mic Clicked')}
        />

        {/* Trending Title */}
        <Text style={styles.sectionTitle}>
          {search ? 'Search Results' : 'Trending Searches'}
        </Text>

        {/* Chips */}
        <View style={styles.chipContainer}>
          {filteredCategories.map((item, index) => {
            const isActive = activeChip === item

            return (
              <TouchableOpacity
                key={index}
                style={[
                  styles.chip,
                  isActive && styles.activeChip,
                ]}
                onPress={() => {
                  setActiveChip(item)
                  navigation.navigate('CategoryResults', {
                    keyword: item,
                  })
                }}
              >
                <Text
                  style={[
                    styles.chipText,
                    isActive && styles.activeChipText,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            )
          })}
        </View>

        {/* No Result Case */}
        {filteredCategories.length === 0 && (
          <Text style={styles.noResult}>
            No services found
          </Text>
        )}

      </View>
    </MainView>
  )
}

export default SearchScreen
const getStyles = (colors) =>
  StyleSheet.create({

    container: {
      padding: s(16),
    },

    sectionTitle: {
      marginTop: vs(20),
      fontSize: fs(14),
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
    },

    chipContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginTop: vs(10),
    },

    chip: {
      backgroundColor: colors.surface,
      paddingHorizontal: s(14),
      paddingVertical: vs(7),
      borderRadius: s(20),
      marginRight: s(8),
      marginBottom: vs(10),
    },

    activeChip: {
      backgroundColor: colors.primary,
    },

    chipText: {
      fontSize: fs(12),
      fontFamily: Fonts.InterMedium,
      color: colors.textSecondary,
    },

    activeChipText: {
      color: '#fff',
    },

    noResult: {
      marginTop: vs(20),
      fontSize: fs(13),
      fontFamily: Fonts.InterRegular,
      color: colors.textSecondary,
    },

  })