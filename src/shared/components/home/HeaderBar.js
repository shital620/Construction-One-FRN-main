import React, { useMemo } from 'react'
import {
    View,
    Image,
    TouchableOpacity,
    StyleSheet,
} from 'react-native'
import Ionicons from '@react-native-vector-icons/ionicons'
import { useTheme } from '../../context/ThemeContext'
import AppText from '../ui/AppText'
import { FONTS, fs, s, vs } from '../../constant'

const HeaderBar = ({
    logo,
    location = 'Select Location',
    onPressLocation,
    icons = [],
    navigation,
}) => {
    const { colors } = useTheme()
    const styles = useMemo(() => createStyles(colors), [colors])

    return (
        <View style={styles.container}>

            {/* LEFT SECTION */}
            <View style={styles.leftWrapper}>
                <Image source={logo} style={styles.logo} />

                <TouchableOpacity
                    style={styles.locationRow}
                    onPress={onPressLocation}
                    activeOpacity={0.7}
                >
                    <AppText
                        style={styles.locationText}
                        numberOfLines={1}
                        ellipsizeMode="tail"
                    >
                        {location}
                    </AppText>

                    <Ionicons
                        name="chevron-down"
                        size={fs(16)}
                        color={colors.textSecondary}
                        style={styles.chevron}
                    />
                </TouchableOpacity>
            </View>

            <View style={styles.iconsContainer}>
                {icons.map((item, index) => {
                    const isBell = item.type === 'bell'
                    const isWallet = item.type === 'wallet'
                    const showBadge = item.badgeCount > 0

                    return (
                        <TouchableOpacity
                            key={index}
                            style={[
                                styles.iconWrapper,
                                isBell && styles.bellWrapper
                            ]}
                            activeOpacity={0.8}
                            onPress={() => navigation.navigate(item.screen)}
                        >
                            <Image
                                source={item.icon}
                                style={[
                                    styles.iconImage,
                                    isWallet && styles.walletIconImage
                                ]}
                            />

                            {/* 🔴 BADGE */}
                            {showBadge && (
                                <View style={styles.badge}>
                                    <AppText style={styles.badgeText}>
                                        {item.badgeCount}
                                    </AppText>
                                </View>
                            )}
                        </TouchableOpacity>
                    )
                })}
            </View>

        </View>
    )
}

export default React.memo(HeaderBar)

const createStyles = (colors) =>
    StyleSheet.create({

        container: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingHorizontal: s(14),
            paddingVertical: vs(8),
            backgroundColor: colors.background,
        },

        /* LEFT SECTION */

        leftWrapper: {
            flex: 1,
            justifyContent: 'flex-start',
        },

        logo: {
            width: s(171),
            height: vs(50),
            resizeMode: 'contain',
        },

        locationRow: {
            marginTop: vs(6),
            flexDirection: 'row',
            alignItems: 'center',
            alignSelf: 'flex-start',
        },
        locationText: {
            fontSize: fs(12),
            fontFamily: FONTS.MontserratSemiBold,
            color: colors.gray400,
            flexShrink: 1,
            marginLeft: s(6)
        },

        chevron: {
            marginLeft: s(4),
        },

        /* RIGHT ICONS */

        iconsContainer: {
            flexDirection: 'row',
            alignItems: 'center',

        },
        iconWrapper: {
            width: s(32),
            height: s(32),
            borderRadius: s(20),
            // backgroundColor: '#F4B740',
            justifyContent: 'center',
            alignItems: 'center',
            marginLeft: s(14),
        },
        bellWrapper: {
            backgroundColor: 'transparent',
        },

        iconImage: {
            width: s(24),
            height: s(24),
            resizeMode: 'contain',
        },
        walletIconImage: {
            width: s(20),
            height: s(20),
            resizeMode: 'contain',
        },
        badge: {
            position: 'absolute',
            top: -3,
            right: -3,
            minWidth: s(16),
            height: s(16),
            borderRadius: s(8),
            backgroundColor: '#FF3B30',
            justifyContent: 'center',
            alignItems: 'center',
            paddingHorizontal: s(4),
        },

        badgeText: {
            fontSize: fs(9),
            color: '#FFF',
            fontFamily: FONTS.MontserratSemiBold,
        },
    })