import React, { useMemo } from 'react'
import {
    View,
    Image,
    StyleSheet,
    TouchableOpacity
} from 'react-native'

import AppText from '../ui/AppText'
import { useTheme } from '../../context/ThemeContext'
import { FONTS, fs, s, vs } from '../../constant'


const ProductResultCard = ({ item, onPress }) => {

    const { colors } = useTheme()
    const styles = useMemo(() => createStyles(colors), [colors])

    // Calculate or use discount if available
    const discount = item?.discount || item?.offPercentage;

    return (
        <TouchableOpacity
            style={styles.card}
            activeOpacity={0.9}
            onPress={() => onPress?.(item)}
        >
            {/* IMAGE CONTAINER */}
            <View style={styles.imageContainer}>
                <Image
                    source={item.image}
                    style={styles.productImage}
                    resizeMode="cover"
                />

                {/* DISCOUNT TAG */}
                {!!discount && (
                    <View style={styles.discountTag}>
                        <AppText style={styles.discountText}>
                            Flat {discount}% Off
                        </AppText>
                    </View>
                )}

                {/* RATING */}
                <View style={styles.ratingContainer}>
                    <AppText style={styles.ratingText}>
                        ⭐ {item.rating} ({item.reviewCount || 51})
                    </AppText>
                </View>

                {/* ADD BUTTON */}
                <TouchableOpacity style={styles.addBtn}>
                    <AppText style={styles.addBtnText}>Add</AppText>
                </TouchableOpacity>
            </View>

            {/* DETAILS */}
            <View style={styles.details}>
                <AppText style={styles.productName} numberOfLines={1}>
                    {item.name || item.title}
                </AppText>

                <AppText style={styles.vendorText} numberOfLines={1}>
                    {item.vendor || item.seller}
                </AppText>

                <AppText style={styles.weightText}>
                    {item.weight}
                </AppText>

                <View style={styles.priceRow}>
                    <AppText style={styles.price}>
                        ₹{item.price}
                    </AppText>

                    {!!item.oldPrice && (
                        <AppText style={styles.oldPrice}>
                            ₹{item.oldPrice}
                        </AppText>
                    )}
                </View>
            </View>

        </TouchableOpacity>
    )
}

export default React.memo(ProductResultCard)

const createStyles = (colors) => StyleSheet.create({

    /* CARD */
    card: {
        width: s(170),
        borderRadius: s(12),
        // marginRight: s(12),
        backgroundColor: colors.card,
        overflow: 'hidden',
        marginBottom: vs(10),
    },

    /* IMAGE */
    imageContainer: {
        height: vs(140),
        width: '100%',
        backgroundColor: colors.surface,
        position: 'relative',
    },

    productImage: {
        width: '100%',
        height: '100%'
    },

    /* DISCOUNT TAG */
    discountTag: {
        position: 'absolute',
        top: 0,
        left: 0,
        backgroundColor: colors.success,
        paddingHorizontal: s(10),
        paddingVertical: vs(4),
        borderBottomRightRadius: s(8),
        zIndex: 1,
    },

    discountText: {
        color: '#fff',
        fontFamily: FONTS.InterSemiBold, // Or Poppins if available
        fontSize: fs(10),
    },

    /* RATING */
    ratingContainer: {
        position: 'absolute',
        bottom: -vs(10),
        left: s(0),
        backgroundColor: colors.card,
        paddingHorizontal: s(4),
        paddingVertical: vs(4),
        borderTopRightRadius: s(4),
        shadowRadius: 2,
    },

    ratingText: {
        fontFamily: FONTS.InterMedium,
        fontSize: fs(10),
        color: colors.textPrimary,
    },

    /* ADD BUTTON */
    addBtn: {
        position: 'absolute',
        right: 0,
        bottom: -vs(10),
        backgroundColor: '#fff',
        paddingHorizontal: s(14),
        paddingVertical: vs(4),
        borderWidth: 1,
        borderRadius: 8,
        borderColor: colors.primary,

    },

    addBtnText: {
        color: colors.primary,
        fontFamily: FONTS.InterSemiBold,
        fontSize: fs(14)
    },

    /* DETAILS */
    details: {
        padding: s(10),
        gap: vs(2)
    },

    productName: {
        fontFamily: FONTS.InterSemiBold,
        fontSize: fs(14),
        color: colors.textPrimary
    },

    vendorText: {
        fontFamily: FONTS.InterRegular,
        fontSize: fs(11),
        color: colors.textSecondary
    },

    weightText: {
        fontFamily: FONTS.InterRegular,
        fontSize: fs(11),
        color: colors.textSecondary
    },

    priceRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: vs(2)
    },

    price: {
        fontFamily: FONTS.InterSemiBold,
        fontSize: fs(14),
        color: colors.textPrimary
    },

    oldPrice: {
        marginLeft: s(8),
        fontFamily: FONTS.InterRegular,
        fontSize: fs(12),
        textDecorationLine: 'line-through',
        color: colors.textSecondary
    }

})
