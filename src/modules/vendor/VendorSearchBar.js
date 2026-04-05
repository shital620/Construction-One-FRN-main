import React, { useMemo } from 'react'
import {
    View,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Pressable,
    Platform,
} from 'react-native'
import { s, vs, fs } from '../../shared/constant'
import { Image } from 'react-native'
import { Search, SlidersHorizontal, Camera } from 'lucide-react-native'
import { useNavigation } from '@react-navigation/native'
import { useTheme } from '../../shared/context/ThemeContext'
import { Icon } from '../../shared/constant/images'

const VendorSearchBar = ({
    value,
    onChangeText,
    onFilterPress,
    placeholder = 'Search cement, pipes...',
    navigateTo = 'Search',
    showFilter = true,
    showMic = true,
}) => {
    const navigation = useNavigation()
    const theme = useTheme()
    const { colors = {}, isDark } = theme || {}

    const styles = useMemo(() => getStyles(colors, isDark), [colors, isDark])

    const handleSearchPress = () => {
        navigation.navigate(navigateTo)
    }

    return (
        <View style={styles.wrapper}>

            {/* Search Box */}
            <Pressable
                style={styles.searchContainer}
                onPress={handleSearchPress}
            >
                <TouchableOpacity
                    onPress={(e) => {
                        e.stopPropagation();
                        navigation.navigate('VisualSearchCamera');
                    }}
                    style={{ marginRight: s(4) }}
                >
                    {/* <Camera size={18} color={colors.textSecondary} /> */}
                </TouchableOpacity>

                <Search
                    size={16}
                    color={colors.textSecondary}
                    style={{ marginLeft: s(8) }}
                />

                <TextInput
                    value={value}
                    onChangeText={onChangeText}
                    placeholder={placeholder}
                    placeholderTextColor={colors.textMuted}
                    editable={false}
                    pointerEvents="none"
                    style={styles.input}
                />

                {showMic && (
                    <TouchableOpacity
                        onPress={async (e) => {
                            e.stopPropagation();
                            const { startVoiceSearch } = require('../../shared/services/voiceSearchService');
                            const text = await startVoiceSearch();
                            if (text) {
                                navigation.navigate(navigateTo, { voiceQuery: text });
                            }
                        }}
                        style={{ marginLeft: s(8) }}
                    >
                        <Image
                            source={Icon.mic}
                            style={{ width: s(18), height: s(18), tintColor: colors.textSecondary }}
                        />
                    </TouchableOpacity>
                )}
            </Pressable>

            {showFilter && (
                <TouchableOpacity
                    style={styles.filterButton}
                    activeOpacity={0.8}
                    onPress={onFilterPress}
                >
                    <SlidersHorizontal
                        size={18}
                        color={colors.textPrimary}
                    />
                </TouchableOpacity>
            )}
        </View>
    )
}

export default VendorSearchBar

const getStyles = (colors, isDark) =>
    StyleSheet.create({
        wrapper: {
            flexDirection: 'row',
            alignItems: 'center',
            marginHorizontal: s(16),
            marginTop: vs(14),
        },
        searchContainer: {
            flex: 1,
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: s(16),
            paddingVertical: vs(5),
            borderRadius: s(16),
            backgroundColor: isDark ? colors.surfaceElevated : colors.surface,
            borderWidth: isDark ? 1 : 0,
            borderColor: isDark ? colors.border : 'transparent',
            ...Platform.select({
                ios: {
                    shadowColor: '#000',
                    shadowOpacity: isDark ? 0.25 : 0.06,
                    shadowRadius: 10,
                    shadowOffset: { width: 0, height: 4 },
                },
                android: {
                    elevation: isDark ? 4 : 2,
                },
            }),
        },
        input: {
            flex: 1,
            marginLeft: s(12),
            fontSize: fs(14),
            color: colors.textPrimary,
        },
        filterButton: {
            marginLeft: s(12),
            padding: s(15),
            borderRadius: s(16),
            backgroundColor: isDark ? colors.surfaceElevated : colors.surface,
            borderWidth: isDark ? 1 : 0,
            borderColor: isDark ? colors.border : 'transparent',
            ...Platform.select({
                ios: {
                    shadowColor: '#000',
                    shadowOpacity: isDark ? 0.25 : 0.06,
                    shadowRadius: 10,
                    shadowOffset: { width: 0, height: 4 },
                },
                android: {
                    elevation: isDark ? 4 : 2,
                },
            }),
        },
    })
