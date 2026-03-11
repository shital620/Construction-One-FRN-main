import React, { useMemo } from 'react'
import { View, Image, TouchableOpacity, StyleSheet } from 'react-native'
import AppText from '../../../shared/components/ui/AppText'
import { useTheme } from '../../../shared/context/ThemeContext'
import { s, vs, fs, FONTS } from '../../../shared/constant'
import { Star, Truck } from 'lucide-react-native'

const FeaturedStoreCard = ({ item, onPress, containerStyle, isGrid = false }) => {

    const { colors } = useTheme()
    const styles = useMemo(() => getStyles(colors, isGrid), [colors, isGrid])

    return (
        <TouchableOpacity
            style={[styles.container, containerStyle]}
            activeOpacity={0.9}
            onPress={() => onPress?.(item)}
        >
            <View style={styles.topSection}>
                {/* Store Image */}
                <View style={styles.imageWrapper}>
                    <Image
                        source={item.image}
                        style={styles.image}
                        resizeMode="cover"
                    />
                </View>

                {/* Details Column */}
                <View style={styles.detailsColumn}>
                    <AppText style={styles.storeName} numberOfLines={isGrid ? 2 : 1}>
                        {item.name}
                    </AppText>

                    <View style={styles.row}>
                        <Star size={12} color="#F59E0B" fill="#F59E0B" />
                        <AppText style={styles.ratingText} numberOfLines={1}>
                            {isGrid ? `${item.rating} (${item.reviews})` : `${item.rating} (${item.reviews} rating)`}
                        </AppText>
                    </View>

                    <View style={styles.row}>
                        <Truck size={12} color="#F97316" />
                        <AppText style={styles.deliveryText} numberOfLines={1}>
                            {item.time}
                        </AppText>
                    </View>
                </View>
            </View>

            {/* Divider */}
            <View style={styles.divider} />

            {/* Bottom Section */}
            <View style={styles.bottomSection}>
                <AppText style={styles.categoryText} numberOfLines={1}>
                    {item.category}
                </AppText>

                {item.isOpen && (
                    <View style={styles.openBadge}>
                        <AppText style={styles.openText}> Open Now</AppText>
                    </View>
                )}
            </View>
        </TouchableOpacity>
    )
}

export default React.memo(FeaturedStoreCard)

const getStyles = (colors, isGrid) => StyleSheet.create({
    container: {
        width: isGrid ? '100%' : s(260),
        backgroundColor: colors.card,
        borderRadius: s(10),
        borderWidth: 1,
        borderColor: colors.border,
        padding: s(8),
        marginRight: isGrid ? 0 : s(4),
        // Shadow
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    topSection: {
        flexDirection: 'row',
        alignItems: isGrid ? 'flex-start' : 'center',
    },
    imageWrapper: {
        width: isGrid ? s(70) : s(85),
        height: s(70),
        borderRadius: s(4),
        overflow: 'hidden',
        marginRight: isGrid ? s(8) : s(12),
        backgroundColor: colors.surface,
    },
    image: {
        width: '100%',
        height: '100%',
    },
    detailsColumn: {
        flex: 1,
        justifyContent: isGrid ? 'center' : 'space-between',
        height: isGrid ? undefined : s(70),
        minHeight: isGrid ? s(70) : undefined,
        paddingVertical: vs(3),
        gap: isGrid ? vs(4) : 0,
    },
    storeName: {
        fontSize: fs(14),
        fontFamily: FONTS.InterSemiBold,
        color: colors.textPrimary,
        lineHeight: isGrid ? fs(18) : undefined,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    ratingText: {
        fontSize: isGrid ? fs(10) : fs(11),
        fontFamily: FONTS.InterRegular,
        color: colors.textSecondary,
        marginLeft: s(4),
        flexShrink: 1,
    },
    deliveryText: {
        fontSize: isGrid ? fs(10) : fs(11),
        fontFamily: FONTS.InterRegular,
        color: colors.textSecondary,
        marginLeft: s(4),
        flexShrink: 1,
    },
    divider: {
        height: 1,
        backgroundColor: colors.border,
        marginTop: vs(8),
        marginBottom: vs(6),
    },
    bottomSection: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    categoryText: {
        fontSize: isGrid ? fs(11) : fs(12),
        fontFamily: FONTS.InterMedium,
        color: colors.textSecondary,
        flex: 1,
    },
    openBadge: {
        backgroundColor: '#DCFCE7',
        paddingHorizontal: isGrid ? s(6) : s(10),
        paddingVertical: isGrid ? vs(2) : vs(6),
        borderRadius: s(4),
        marginLeft: isGrid ? s(4) : s(8),
    },
    openText: {
        fontSize: isGrid ? fs(9) : fs(10),
        fontFamily: FONTS.InterMedium,
        color: '#16A34A', // Green
    },
})
