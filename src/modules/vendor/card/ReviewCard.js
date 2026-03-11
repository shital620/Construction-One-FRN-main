import React, { useMemo } from 'react'
import {
    View,
    StyleSheet,
    Image,
    TouchableOpacity,
} from 'react-native'

import AppText from '../../../shared/components/ui/AppText'
import { useTheme } from '../../../shared/context/ThemeContext'
import { s, vs, RF } from '../../../shared/constant'
import { Star, ThumbsUp, CheckCircle } from 'lucide-react-native'

const ReviewCard = ({ item }) => {
    const { colors, isDark } = useTheme()

    const styles = useMemo(
        () => getStyles(colors, isDark),
        [colors, isDark]
    )

    return (
        <View style={styles.card}>

            {/* HEADER */}
            <View style={styles.header}>

                <Image
                    source={item.avatar}
                    style={styles.avatar}
                />

                <View style={{ flex: 1 }}>
                    <View style={styles.nameRow}>
                        <AppText style={styles.name}>
                            {item.name}
                        </AppText>

                        <AppText style={styles.date}>
                            {item.date}
                        </AppText>
                    </View>

                    <View style={styles.ratingRow}>
                        {[1, 2, 3, 4, 5].map(i => (
                            <Star
                                key={i}
                                size={16}
                                color={
                                    i <= item.rating
                                        ? '#F5B301'
                                        : colors.border
                                }
                                fill={
                                    i <= item.rating
                                        ? '#F5B301'
                                        : 'transparent'
                                }
                            />
                        ))}

                        {item.project && (
                            <AppText style={styles.projectText}>
                                ({item.project})
                            </AppText>
                        )}
                    </View>
                </View>
            </View>

            {/* REVIEW TEXT */}
            <AppText style={styles.reviewText}>
                {item.review}
            </AppText>

            {/* FOOTER */}
            <View style={styles.footer}>

                {item.verified && (
                    <View style={styles.verifiedBadge}>
                        <CheckCircle
                            size={14}
                            color="#fff"
                            style={{ marginRight: 6 }}
                        />
                        <AppText style={styles.verifiedText}>
                            Verified
                        </AppText>
                    </View>
                )}

                <TouchableOpacity style={styles.helpful}>
                    <ThumbsUp
                        size={18}
                        color={colors.textSecondary}
                    />
                    <AppText style={styles.helpfulText}>
                        Helpful {item.helpful || 6}
                    </AppText>
                </TouchableOpacity>

            </View>

        </View>
    )
}

export default ReviewCard
const getStyles = (colors, isDark) =>
    StyleSheet.create({

        card: {
            backgroundColor: colors.surface,
            borderRadius: s(20),
            padding: s(18),
            marginBottom: vs(16),

            borderWidth: isDark ? 1 : 0,
            borderColor: isDark ? colors.border : 'transparent',

            ...(!isDark && {
                shadowColor: '#000',
                shadowOpacity: 0.06,
                shadowRadius: 18,
                shadowOffset: { width: 0, height: 10 },
                elevation: 5,
            }),
        },

        header: {
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: vs(12),
        },

        avatar: {
            width: s(54),
            height: s(54),
            borderRadius: s(27),
            marginRight: s(14),
        },

        nameRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
        },

        name: {
            fontSize: RF(15),
            fontWeight: '700',
            color: colors.textPrimary,
        },

        date: {
            fontSize: RF(12),
            color: colors.textSecondary,
        },

        ratingRow: {
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: vs(6),
        },

        projectText: {
            marginLeft: s(8),
            fontSize: RF(13),
            color: colors.textSecondary,
        },

        reviewText: {
            fontSize: RF(14),
            lineHeight: RF(20),
            color: colors.textSecondary,
            marginTop: vs(6),
        },

        footer: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: vs(16),
        },

        verifiedBadge: {
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: '#22C55E',
            paddingVertical: vs(6),
            paddingHorizontal: s(14),
            borderRadius: s(30),
        },

        verifiedText: {
            color: '#fff',
            fontSize: RF(12),
            fontWeight: '600',
        },

        helpful: {
            flexDirection: 'row',
            alignItems: 'center',
        },

        helpfulText: {
            marginLeft: s(6),
            fontSize: RF(13),
            color: colors.textSecondary,
        },

    })
