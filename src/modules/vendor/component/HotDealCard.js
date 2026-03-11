import React, { useMemo } from 'react'
import { View, Image, TouchableOpacity, StyleSheet } from 'react-native'
import AppText from '../../../shared/components/ui/AppText'
import { useTheme } from '../../../shared/context/ThemeContext'
import { s, vs, fs, FONTS } from '../../../shared/constant'
import { Star } from 'lucide-react-native'

const HotDealCard = ({ item, onPress }) => {

    const { colors } = useTheme()
    const styles = useMemo(() => getStyles(colors), [colors])

    // Calculate discount percentage if not provided
    const discount = item.discount || (item.oldPrice && item.price ? Math.round(((item.oldPrice - item.price) / item.oldPrice) * 100) : 0);

    return (
        <View style={styles.container}>
            <View style={styles.contentRow}>
                {/* Product Image */}
                <View style={styles.imageContainer}>
                    <Image
                        source={item.image}
                        style={styles.image}
                        resizeMode="contain"
                    />
                </View>

                {/* Product Details */}
                <View style={styles.detailsContainer}>
                    <View style={styles.headerRow}>
                        <AppText style={styles.title} numberOfLines={2}>
                            {item.title}
                        </AppText>

                         {discount > 0 && (
                            <View style={styles.discountBadge}>
                                <AppText style={styles.discountText}>{discount}% Off</AppText>
                            </View>
                        )}

                    </View>
                    {/* <AppText style={styles.weightText}>{item.weight}</AppText> */}

                    <View style={styles.priceRow}>
                        <AppText style={styles.price}>₹{item.price}</AppText>
                        <AppText style={styles.perUnit}> | per {item.unit || 'Bag'}</AppText>
                    </View>

                    <AppText style={styles.offText}>{discount}% OFF</AppText>

                    <View style={styles.ratingRow}>
                        <Star size={14} color="#F59E0B" fill="#F59E0B" />
                        <AppText style={styles.ratingText}>
                            {item.rating} ({item.reviews || '120'} reviews)
                        </AppText>
                    </View>
                </View>
            </View>

            <TouchableOpacity style={styles.button} onPress={() => onPress?.(item)} activeOpacity={0.8}>
                <AppText style={styles.buttonText}>View Deal</AppText>
            </TouchableOpacity>
        </View>
    )
}

export default React.memo(HotDealCard)

const getStyles = (colors) => StyleSheet.create({
    container: {
        width: s(340),
        backgroundColor: colors.background,
        borderRadius: s(12),
        padding: s(10),
        // marginRight: s(6),
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: colors.textPrimary,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 2,
    },
    contentRow: {
        flexDirection: 'row',
        marginBottom: vs(12),
    },
    imageContainer: {
        width: s(85),
        height: s(100),
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: s(8),
        marginRight: s(10),
    },
    image: {
        width: '100%',
        height: '100%',
    },
    detailsContainer: {
        flex: 1,
        justifyContent: 'space-between',
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    title: {
        flex: 1,
        fontSize: fs(14),
        fontFamily: FONTS.InterSemiBold,
        color: colors.textPrimary,
    },
    discountBadge: {
        backgroundColor: '#E11D48', 
        paddingHorizontal: s(8),
        paddingVertical: vs(4),
        borderRadius: s(4),
    },
    discountText: {
        color: '#fff',
        fontSize: fs(10),
        fontFamily: FONTS.InterBold,
    },
    weightText: {
        fontSize: fs(12),
        fontFamily: FONTS.InterRegular,
        color: colors.textSecondary,
        marginBottom: vs(2),
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        marginBottom: vs(2),
    },
    price: {
        fontSize: fs(16),
        fontFamily: FONTS.InterBold,
        color: colors.textPrimary,
    },
    perUnit: {
        fontSize: fs(12),
        fontFamily: FONTS.InterRegular,
        color: colors.textSecondary,
    },
    offText: {
        fontSize: fs(12),
        fontFamily: FONTS.InterMedium,
        color: '#16A34A', // Green color
        marginBottom: vs(2),
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    ratingText: {
        marginLeft: s(4),
        fontSize: fs(12),
        fontFamily: FONTS.InterRegular,
        color: colors.textSecondary,
    },
    button: {
        backgroundColor: '#F97316',
        paddingVertical: vs(12),
        borderRadius: s(8),
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: fs(14),
        fontFamily: FONTS.InterSemiBold,
    },
})
