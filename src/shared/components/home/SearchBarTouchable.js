import React, { useMemo } from 'react'
import {
    View,
    TextInput,
    StyleSheet,
    Image,
    TouchableOpacity,
    Platform
} from 'react-native'
import { useTheme } from '../../../shared/context/ThemeContext'
import { Icon } from '../../constant/images'
import { fs, s, vs,FONTS } from '../../constant'
import { ListFilter, Camera } from 'lucide-react-native'

const SearchBarTouchable = ({
    value,
    onChangeText,
    placeholder = 'Search',
    onPressSearch,
    onPressFilter,
    onPressMic,
    onPressCamera,
    editable = true,
}) => {

    const { colors, isDark } = useTheme()
    const styles = useMemo(() => createStyles(colors, isDark), [colors, isDark])

    return (
        <View style={styles.wrapper}>

            {/* SEARCH BOX */}
            <TouchableOpacity
                activeOpacity={editable ? 1 : 0.8}
                style={styles.container}
                onPress={!editable ? onPressSearch : undefined}
            >

                {/* Search Icon */}
                <Image
                    source={Icon.search}
                    style={styles.icon}
                />

                {/* Input */}
                <TextInput
                    value={value}
                    onChangeText={onChangeText}
                    placeholder={placeholder}
                    placeholderTextColor={colors.textSecondary}
                    cursorColor={colors.textPrimary}
                    style={styles.input}
                    editable={editable}
                    pointerEvents={editable ? 'auto' : 'none'}
                />

                {/* Mic */}
                <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={onPressMic}
                >
                    <Image
                        source={Icon.mic}
                        style={styles.smallIcon}
                    />
                </TouchableOpacity>

                {/* Divider */}
                <View style={styles.divider} />

                {/* Camera icon */}
                <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={onPressCamera}
                    style={styles.cameraBtn}
                >
                    <Image 
  source={Icon.barcode}
  style={{ 
    width: 20, 
    height: 20, 
   
  }}
  resizeMode="contain"
/>
                </TouchableOpacity>

            </TouchableOpacity>

            {/* Filter */}
            {/* <TouchableOpacity
                style={styles.filterBtn}
                activeOpacity={0.7}
                onPress={onPressFilter}
            >
                <ListFilter
                    size={20}
                    color={colors.textPrimary}
                />
            </TouchableOpacity> */}

        </View>
    )
}

export default React.memo(SearchBarTouchable)
const createStyles = (colors, isDark) =>
    StyleSheet.create({

        wrapper: {
            flexDirection: 'row',
            alignItems: 'center',
            marginHorizontal: s(16),
            // marginTop: vs(8),
            paddingVertical: vs(4),

        },

        container: {
            flex: 1,
            flexDirection: 'row',
            alignItems: 'center',
            borderRadius: s(14),
            paddingHorizontal: s(14),
            height: vs(48),
            backgroundColor: colors.surface,

            ...Platform.select({
                android: {
                    elevation: isDark ? 0 : 4
                },
                ios: {
                    shadowColor: isDark ? 'transparent' : '#000',
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: isDark ? 0 : 0.08,
                    shadowRadius: 4
                }
            })
        },

        icon: {
            width: s(18),
            height: s(18),
            tintColor: colors.textSecondary
        },

        input: {
            flex: 1,
            marginLeft: s(8),
            fontSize: fs(14),
            color: colors.textPrimary,
            fontFamily:FONTS.InterRegular
        },

        smallIcon: {
            width: s(18),
            height: s(18),
            tintColor: colors.textSecondary,
            marginLeft: s(8)
        },

        divider: {
            width: 1,
            height: vs(18),
            backgroundColor: colors.border,
            marginHorizontal: s(10)
        },

        filterBtn: {
            marginLeft: s(12)
        },
        cameraBtn: {
            padding: s(4)
        }

    })