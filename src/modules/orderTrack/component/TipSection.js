import React, { useMemo } from 'react'
import {
    View,
    StyleSheet,
    TouchableOpacity,
    Image,
    Text,
} from 'react-native'
import AppText from '../../../shared/components/ui/AppText'
import { s, vs, fs, FONTS } from '../../../shared/constant'
import { useTheme } from '../../../shared/context/ThemeContext'
import { MAPIMG } from '../../../shared/constant/images'

const TIPS = [
    { id: 1, amount: 20, emoji: '😀' },
    { id: 2, amount: 30, emoji: '😍' },
    { id: 3, amount: 50, emoji: '🤑' },
]

const TipSection = () => {
    const { colors, isDark } = useTheme()
    const styles = useMemo(() => getStyles(colors, isDark), [colors, isDark])

    return (
        <View style={styles.card}>
            <View style={styles.contentRow}>

                <View style={styles.leftContainer}>

                    <AppText style={styles.title}>
                        Delivering happiness at{'\n'}Your Doorstep!
                    </AppText>

                    <AppText style={styles.subtitle}>
                        Thank them by leaving a tip.
                    </AppText>

                    <View style={styles.tipRow}>
                        {TIPS.map(item => (
                            <TouchableOpacity
                                key={item.id}
                                activeOpacity={0.7}
                                style={styles.tipButton}
                            >
                                {/* Use Text for emoji (avoid font issue) */}
                                <Text style={styles.emoji}>
                                    {item.emoji}
                                </Text>

                                <AppText style={styles.tipAmount}>
                                    ₹{item.amount}
                                </AppText>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                <View style={styles.imageContainer}>
                    <Image
                        source={MAPIMG.tipsClient}
                        style={styles.image}
                    />
                </View>

            </View>
        </View>
    )
}

export default TipSection
const getStyles = (colors, isDark) =>
    StyleSheet.create({

        card: {
            marginHorizontal: s(16),
            marginTop: vs(16),
            padding: s(16),
            borderRadius: s(8),
            backgroundColor: colors.surface,
            borderWidth: 1,
            borderColor: colors.border,
            elevation: 3,
        },

        contentRow: {
            flexDirection: 'row',
            alignItems: 'flex-start',
        },

        leftContainer: {
            flex: 1,
            paddingRight: s(12),
        },

        title: {
            fontSize: fs(14),
            fontFamily: FONTS.MontserratSemiBold,
            color: colors.textPrimary,
            lineHeight: fs(22),
        },

        subtitle: {
            fontSize: fs(13),
            color: colors.textSecondary,
            marginTop: vs(6),
            fontFamily: FONTS.MontserratRegular,
        },

        tipRow: {
            flexDirection: 'row',
            flexWrap: 'wrap',
            marginTop: vs(12),
        },

        tipButton: {
            flexDirection: 'row',
            alignItems: 'center',
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: s(14),
            paddingVertical: vs(6),
            paddingHorizontal: s(6),
            marginRight: s(2),
            marginBottom: vs(8),
            backgroundColor: colors.card

        },

        emoji: {
            fontSize: fs(16),
            marginRight: s(4),
        },

        tipAmount: {
            fontSize: fs(12),
            fontFamily: FONTS.MontserratRegular,
            color: colors.text,
        },

        imageContainer: {
            width: s(110),
            height: s(110),
            borderRadius: s(14),
            backgroundColor: isDark
                ? colors.card || '#1E293B'
                : '#F3F4F6',
            justifyContent: 'center',
            alignItems: 'center',
            overflow: 'hidden',
        },

        image: {
            width: '100%',
            height: '100%',
            resizeMode: 'contain',
        },

    })