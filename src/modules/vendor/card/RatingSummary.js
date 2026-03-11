import React, { useMemo } from 'react'
import { View, StyleSheet } from 'react-native'
import AppText from '../../../shared/components/ui/AppText'
import { useTheme } from '../../../shared/context/ThemeContext'
import { s, vs, RF } from '../../../shared/constant'
import { Star } from 'lucide-react-native'

const RatingSummary = ({
    rating = 4.5,
    totalReviews = 273,
    recommendedPercent = 88,
    breakdown = []
}) => {

    const { colors } = useTheme()
    const styles = useMemo(() => createStyles(colors), [colors])

    return (
        <View style={styles.container}>

            {/* LEFT SIDE - Bars */}
            <View style={styles.left}>

                {breakdown.map(item => (
                    <View key={item.star} style={styles.barRow}>

                        <AppText style={styles.starText}>
                            {item.star}
                        </AppText>

                        <View style={styles.progressBg}>
                            <View
                                style={[
                                    styles.progressFill,
                                    { width: `${item.value * 100}%` }
                                ]}
                            />
                        </View>

                    </View>
                ))}

            </View>

            {/* RIGHT SIDE - Stats */}
            <View style={styles.right}>

                <View style={styles.ratingRow}>
                    <AppText style={styles.bigRating}>
                        {rating}
                    </AppText>

                    <Star
                        size={20}
                        color="#F5A623"
                        fill="#F5A623"
                    />
                </View>

                <AppText style={styles.reviewCount}>
                    {totalReviews} Reviews
                </AppText>

                <AppText style={styles.bigPercent}>
                    {recommendedPercent}%
                </AppText>

                <AppText style={styles.recommended}>
                    Recommended
                </AppText>

            </View>

        </View>
    )
}

export default RatingSummary

const createStyles = (colors) =>
    StyleSheet.create({

        container: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: vs(24),
        },

        left: {
            flex: 1,
            paddingRight: s(10),
        },

        barRow: {
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: vs(8),
        },

        starText: {
            width: s(18),
            fontSize: RF(13),
            fontWeight: '600',
            color: colors.textPrimary,
        },

        progressBg: {
            flex: 1,
            height: vs(6),
            backgroundColor: '#E5E7EB',
            borderRadius: 10,
            marginLeft: s(2),
            overflow: 'hidden'
        },

        progressFill: {
            height: '100%',
            backgroundColor: '#F5A623',
            borderRadius: 10,
        },

        right: {
            width: s(100),
            alignItems: 'center',
        },

        ratingRow: {
            flexDirection: 'row',
            alignItems: 'center',
        },

        bigRating: {
            fontSize: RF(26),
            fontWeight: '700',
            marginRight: s(6),
            color: colors.textPrimary,
        },

        reviewCount: {
            fontSize: RF(12),
            color: colors.textSecondary,
            marginTop: vs(4),
        },

        bigPercent: {
            fontSize: RF(26),
            fontWeight: '800',
            color: colors.textPrimary,
            marginTop: vs(12),
        },

        recommended: {
            fontSize: RF(12),
            color: colors.textSecondary,
            marginTop: vs(2),
        },

    })