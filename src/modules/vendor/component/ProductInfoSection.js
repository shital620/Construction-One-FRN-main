import React, { useMemo } from 'react'
import { View, StyleSheet, Image } from 'react-native'
import AppText from '../../../shared/components/ui/AppText'
import { useTheme } from '../../../shared/context/ThemeContext'
import { s, vs, fs, Fonts } from '../../../shared/constant'
import { Icon } from '../../../shared/constant/images'
import { Star } from 'lucide-react-native'

const ProductInfoSection = () => {
    const { colors, isDark } = useTheme()
    const styles = useMemo(
        () => getStyles(colors, isDark),
        [colors, isDark]
    )

    return (
        <View style={styles.container}>

            {/* TITLE */}
            <AppText style={styles.title}>
                Prism Cement - 53 Grade (50kg bag)
            </AppText>

            {/* CERTIFICATION ROW */}
            <View style={styles.certRow}>

                <View style={styles.certItem}>
                    <Image source={Icon.bisIcon} style={{ width: s(16), height: s(16) }} resizeMode="contain" />
                    <AppText style={styles.certText}>
                        BIS Certified
                    </AppText>
                </View>

                <AppText style={styles.pipe}>|</AppText>

                <View style={styles.certItem}>
                    <Image source={Icon.ecoIcon} style={{ width: s(16), height: s(16) }} resizeMode="contain" />
                    <AppText style={styles.certText}>
                        Eco - Friendly
                    </AppText>
                </View>

                <AppText style={styles.pipe}>|</AppText>

                <AppText style={styles.certText}>
                    IS 12269
                </AppText>

            </View>

            {/* RATING */}
            <View style={styles.ratingRow}>
                <AppText style={styles.ratingLabel}>
                    Rating:
                </AppText>

                {[1, 2, 3, 4].map(i => (
                    <Star
                        key={i}
                        size={18}
                        fill="#FFC107"
                        color="#FFC107"
                        style={{ marginRight: 3 }}
                    />
                ))}

                <Star
                    size={18}
                    color={colors.border}
                />
            </View>

            {/* PRICE */}
            <View style={styles.priceRow}>
                <AppText style={styles.price}>
                    ₹395
                </AppText>

                <AppText style={styles.mrp}>
                    MRP ₹420
                </AppText>
            </View>

            {/* DISCOUNT BADGE */}
            <View style={styles.discountBadge}>
                <AppText style={styles.discountText}>
                    6% off
                </AppText>
            </View>

        </View>
    )
}

export default ProductInfoSection

/* ---------------- STYLES ---------------- */

const getStyles = (colors, isDark) =>
    StyleSheet.create({

        container: {
            paddingHorizontal: s(16),
            marginTop: vs(14),
        },

        title: {
            fontSize: fs(18),
            fontFamily: Fonts.InterSemiBold,
            color: colors.textPrimary,
        },

        /* CERTIFICATIONS */

        certRow: {
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: vs(4),
            flexWrap: 'wrap',
        },

        certItem: {
            flexDirection: 'row',
            alignItems: 'center',
        },

        certText: {
            marginLeft: s(4),
            fontSize: fs(14),
            color: colors.textSecondary,
        },

        pipe: {
            marginHorizontal: s(8),
            color: colors.textSecondary,
        },

        /* RATING */

        ratingRow: {
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: vs(6),
        },

        ratingLabel: {
            fontSize: fs(16),
            marginRight: 6,
            color: colors.textPrimary,
        },

        /* PRICE */

        priceRow: {
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: vs(6),
        },

        price: {
            fontSize: fs(20),
            fontFamily: Fonts.InterMedium,
            color: colors.textPrimary,
        },

        mrp: {
            marginLeft: s(6),
            fontSize: fs(15),
            color: colors.textSecondary,
            fontFamily: Fonts.InterRegular,
            textDecorationLine: 'line-through',
        },

        /* DISCOUNT */

        discountBadge: {
            backgroundColor: '#22C55E',
            paddingHorizontal: s(16),
            paddingVertical: vs(4),
            borderRadius: s(10),
            marginTop: vs(10),
            alignSelf: 'flex-start',
        },

        discountText: {
            color: '#fff',
            fontSize: fs(14),
            fontWeight: '600',
        },

    })
