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
import { fs, s, vs ,FONTS} from '../../constant'
import { ListFilter, Camera } from 'lucide-react-native'

const SearchBar = ({ showQrCode = true, onPressFilter, onPressMic, onPressCamera, onPressSearch, editable = true, value, onChangeText }) => {

    const { colors, isDark } = useTheme()
    const styles = useMemo(() => createStyles(colors, isDark), [colors, isDark])

    return (
        <View style={styles.wrapper}>

            {/* SEARCH CONTAINER */}
            <TouchableOpacity
                activeOpacity={editable ? 1 : 0.8}
                style={styles.container}
                onPress={!editable ? onPressSearch : undefined}
            >
                {/* LEFT ICON */}
                <Image
                    source={Icon.search}
                    style={styles.icon}
                />

                {/* INPUT */}
                <TextInput
                    placeholder="Search"
                    placeholderTextColor={colors.textSecondary}
                    cursorColor={colors.textPrimary}
                    style={styles.input}
                    editable={editable}
                    pointerEvents={editable ? 'auto' : 'none'}
                    value={value}
                    onChangeText={onChangeText}
                />

                {/* RIGHT ICONS */}
                <View style={styles.rightIcons}>

                    <TouchableOpacity activeOpacity={0.7} onPress={onPressMic}>
                        <Image
                            source={Icon.mic}
                            style={styles.smallIcon}
                        />
                    </TouchableOpacity>

                    {showQrCode && (
                        <>
                            <View style={styles.divider} />

                            <TouchableOpacity activeOpacity={0.7} onPress={onPressCamera}>
                                <Camera
                                    size={18}
                                    color={colors.textSecondary}
                                />
                            </TouchableOpacity>
                        </>
                    )}

                </View>

            </TouchableOpacity>

            {/* TOGGLE BUTTON */}
            <TouchableOpacity
                style={styles.toggleBtn}
                activeOpacity={0.7}
                onPress={onPressFilter}
            >
                <ListFilter
                    size={18}
                    color={colors.textPrimary}
                />
            </TouchableOpacity>

        </View>
    )
}

export default React.memo(SearchBar)

const createStyles = (colors, isDark) => StyleSheet.create({

    wrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: s(16),
        marginTop: vs(2),
        paddingVertical: vs(8),
        backgroundColor: colors.background
    },

    /* SEARCH BOX */

    container: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: s(14),
        paddingHorizontal: s(12),
        height: vs(46),
        backgroundColor: colors.surface,
        zIndex: 10,

        ...Platform.select({
            android: {
                elevation: isDark ? 0 : 3
            },
            ios: {
                shadowColor: isDark ? 'transparent' : '#000',
                shadowOffset: { width: 0, height: vs(2) },
                shadowOpacity: isDark ? 0 : 0.08,
                shadowRadius: s(4)
            }
        })
    },

    /* LEFT SEARCH ICON */

    icon: {
        width: s(18),
        height: s(18),
        tintColor: colors.textSecondary
    },

    /* INPUT */

    input: {
        flex: 1,
        marginLeft: s(8),
        fontSize: fs(14),
        color: colors.textPrimary,
        fontFamily:FONTS.InterRegular

    },

    /* RIGHT ICON GROUP */

    rightIcons: {
        flexDirection: 'row',
        alignItems: 'center'
    },

    smallIcon: {
        width: s(18),
        height: s(18),
        tintColor: colors.textSecondary
    },

    divider: {
        width: 1,
        height: vs(18),
        backgroundColor: colors.border,
        marginHorizontal: s(8)
    },

    /* TOGGLE BUTTON */

    toggleBtn: {
        marginLeft: s(10)
    },

    toggleIcon: {
        width: s(22),
        height: s(22),
        tintColor: colors.textPrimary
    }

})
