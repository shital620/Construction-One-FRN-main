import React, { useMemo } from 'react'
import { View, Image, TouchableOpacity, StyleSheet } from 'react-native'
import AppText from '../../../shared/components/ui/AppText'
import { useTheme } from '../../../shared/context/ThemeContext'
import { s, vs, fs } from '../../../shared/constant'
import { Clock, Star } from 'lucide-react-native'

const SimilarStoreCard = ({ item, onPress }) => {

    const { colors } = useTheme()
    const styles = useMemo(() => getStyles(colors), [colors])

    return (
        <TouchableOpacity
            activeOpacity={0.9}
            style={styles.shadowWrapper}
            onPress={() => onPress?.(item)}
        >
            <View style={styles.card}>

                <View style={styles.imageWrapper}>
                    <Image source={item.image} style={styles.image} />

                    <View style={styles.ratingBadge}>
                        <Star size={14} color="#F59E0B" fill="#F59E0B" />
                        <AppText style={styles.ratingText}>
                            {item.rating} ({item.reviews})
                        </AppText>
                    </View>
                </View>

                <AppText style={styles.shopName} numberOfLines={2}>
                    {item.name}
                </AppText>

                <View style={styles.timeRow}>
                    <Clock size={16} color={colors.textSecondary} />
                    <AppText style={styles.timeText}>
                        {item.time}
                    </AppText>
                </View>

            </View>
        </TouchableOpacity>
    )
}

export default React.memo(SimilarStoreCard)


// ================= STYLES =================

const getStyles = (colors) =>
    StyleSheet.create({


        shadowWrapper: {
            width: s(250),
            marginRight: s(16),

            shadowColor: colors.shadow,
            shadowOpacity: 1,
            shadowRadius: 12,
            shadowOffset: { width: 0, height: 8 },
            elevation: 8,
        },


        card: {
            backgroundColor: colors.background,
            overflow: 'hidden',

        },

        imageWrapper: {
            height: vs(160),
            borderRadius: s(6),
            elevation: 2,
            backgroundColor: colors.background,
            // padding: 2

        },

        image: {
            width: '100%',
            height: '100%',
            resizeMode: 'cover',
            borderRadius: s(6),
        },

        ratingBadge: {
            position: 'absolute',
            bottom: 0,
            left: 0,

            flexDirection: 'row',
            alignItems: 'center',

            backgroundColor: colors.background,
            paddingHorizontal: s(12),
            paddingVertical: vs(4),

            borderTopRightRadius: s(4),
            borderBottomLeftRadius: s(6)
        },

        ratingText: {
            marginLeft: s(5),
            fontSize: fs(13),
            fontWeight: '600',
            color: colors.textSecondary,
        },

        shopName: {
            fontSize: fs(18),
            fontWeight: '700',
            color: colors.textPrimary,
            marginTop: vs(8),
            // marginBottom: vs(5)
            // marginHorizontal: s(0),
        },

        timeRow: {
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: vs(7),
            // marginHorizontal: s(16),
            marginBottom: vs(16),
        },

        timeText: {
            fontSize: fs(15),
            color: colors.textSecondary,
            fontWeight: '500',
            marginLeft: s(8),
        },

    })
