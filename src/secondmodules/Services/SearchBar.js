import React, { useMemo } from 'react'
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from 'react-native'
import Ionicons from '@react-native-vector-icons/ionicons'
import { useTheme } from '../../shared/context/ThemeContext'
import { Fonts, s, vs, fs } from '../../shared/constant'

const SearchBar = ({
  value,
  onChangeText,
  placeholder = 'Search',
  onMicPress,
  onClear,
}) => {
  const { colors } = useTheme();
  colors.textSecondary = colors.textSecondary || '#666';
  const styles = useMemo(() => getStyles(colors), [colors])

  return (
    <View style={styles.container}>

      <Ionicons
        name="search"
        size={18}
        color={colors.textSecondary}
      />

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textSecondary || '#666'}
        style={styles.input}
      />

      {value?.length > 0 ? (
        <TouchableOpacity onPress={onClear}>
          <Ionicons
            name="close-circle"
            size={18}
            color={colors.textSecondary}
          />
        </TouchableOpacity>
      ) : (
        <TouchableOpacity onPress={onMicPress}>
          <Ionicons
            name="mic-outline"
            size={18}
            color={colors.textSecondary}
          />
          
        </TouchableOpacity>

        
        
      )}

      {value?.length > 0 ? (
        <TouchableOpacity >
          <Ionicons
            name="options-outline"
            size={18}
            color={colors.textSecondary}
          />
        </TouchableOpacity>
      ) : (
        <TouchableOpacity onPress={onMicPress}>
          <Ionicons name="options-outline" size={18} color={colors.textSecondary} />
          
        </TouchableOpacity>

        
        
      )}

    </View>
  )
}

export default SearchBar
const getStyles = (colors) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.surface,
      marginHorizontal: s(14),
      marginVertical: vs(10),
      borderRadius: s(12),
      paddingHorizontal: s(12),
      paddingVertical: vs(8),
    },

    input: {
      flex: 1,
      marginHorizontal: s(8),
      fontFamily: Fonts.InterRegular,
      fontSize: fs(13),
      color: colors.textPrimary,
    },
  })