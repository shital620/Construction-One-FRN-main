import React, { useMemo, useState, useEffect } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Image
} from 'react-native'
import Ionicons from '@react-native-vector-icons/ionicons'
import MainView from '../../shared/components/layout/MainView'
import { useTheme } from '../../shared/context/ThemeContext'
import { Fonts, s, vs, fs } from '../../shared/constant'
import SearchBar from '../../shared/components/home/SearchBar'
import { Icon } from '../../shared/constant/images'

const SearchScreen = ({ navigation, route }) => {
  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors])

  const [search, setSearch] = useState('')
  const [activeChip, setActiveChip] = useState(null)

  const categories = [
    'Roofing contractors ',
    'Plumber',
    'Electrician',
    'Carpenter',
    'Painting contractors',
    'Surveyor',
  ]

  useEffect(() => {
    if (route.params?.voiceQuery) {
      setSearch(route.params.voiceQuery);
    }
  }, [route.params?.voiceQuery]);

  const filteredCategories = useMemo(() => {
    if (!search.trim()) return categories
    return categories.filter(item =>
      item.toLowerCase().includes(search.toLowerCase())
    )
  }, [search])

  const handleChipPress = (item) => {
    setActiveChip(item)
    navigation.navigate('CategoryResults', {
      keyword: item,
      title: item
    })
  }

  const handleFilterPress = () => {
    navigation.navigate('FilterScreen');
  }

  const handleCameraPress = () => {
    navigation.navigate('VisualSearchCamera');
  }

  const handleSearchPress = () => {
    if (search.trim()) {
      navigation.navigate('CategoryResults', {
        keyword: search,
        title: search
      });
    }
  }

  return (
    <MainView topSafe bottomSafe>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      
      

      <ScrollView 
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.container}>
          {/* Search Bar */}
          <SearchBar
            value={search}
            onChangeText={(text) => {
              setSearch(text)
              setActiveChip(null)
            }}
            onPressFilter={handleFilterPress}
            onPressMic={async () => {
              const { startVoiceSearch } = require('../../shared/services/voiceSearchService');
              const text = await startVoiceSearch();
              if (text) {
                navigation.navigate('Search', { voiceQuery: text });
              }
            }}
            onPressCamera={handleCameraPress}
            onPressSearch={handleSearchPress}
            editable={true}
            showQrCode={true}
          />

          {/* Trending Searches Title */}
          <Text style={styles.sectionTitle}>
            Trending Searches
          </Text>

          {/* Chips - Without Icons */}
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
  onPress={() => handleChipPress(item)}
>
  <Text
    style={[
      styles.chipText,
      isActive && styles.activeChipText,
    ]}
  >
    {item}
  </Text>
  <Image 
    source={Icon.uptick} 
    style={[
      styles.chipIcon,
      isActive && styles.activeChipIcon
    ]} 
    resizeMode="contain"
  />
</TouchableOpacity>
              )
            })}
          </View>
        </View>
      </ScrollView>
    </MainView>
  )
}

const getStyles = (colors) =>
  StyleSheet.create({
    timeContainer: {
      paddingHorizontal: s(16),
      paddingTop: vs(10),
      paddingBottom: vs(5),
      backgroundColor: colors.background,
    },
    timeText: {
      fontSize: fs(14),
      fontFamily: Fonts.InterRegular,
      color: colors.textSecondary,
    },
    scrollContent: {
      flexGrow: 1,
      backgroundColor: colors.background,
    },
    container: {
      flex: 1,
      paddingHorizontal: s(16),
      backgroundColor: colors.background,
    },
    sectionTitle: {
      fontSize: fs(16),
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
      marginTop: vs(5),
      marginBottom: vs(15),
    },
    chipContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    chip: {
  flexDirection: 'row', // Ye line text aur icon ko ek line mein layega
  alignItems: 'center', // Ye line vertically center karega
  backgroundColor: colors.surface,
  paddingHorizontal: s(14),
  paddingVertical: vs(8),
  borderRadius: s(20),
  marginRight: s(10),
  marginBottom: vs(10),
  borderWidth: 1,
  borderColor: colors.border,
},
chipIcon: {
  width: s(10),
  height: s(10),
  marginLeft: s(6), // Text aur icon ke beech mein gap
  tintColor: colors.textSecondary,
},
activeChipIcon: {
  // tintColor: '#fff',
},
    activeChip: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },
    chipText: {
      fontSize: fs(14),
      fontFamily: Fonts.InterRegular,
      color: colors.textSecondary,
    },
    activeChipText: {
      color: '#fff',
      fontFamily: Fonts.InterMedium,
    },
  })

export default SearchScreen