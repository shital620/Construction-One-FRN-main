import React, { useMemo } from 'react'
import { View, Image, StyleSheet, TouchableOpacity } from 'react-native'
import AppText from '../ui/AppText'
import { useTheme } from '../../context/ThemeContext'
import { fs, s, vs } from '../../constant'
import { Icon } from '../../constant/images'


const ProductGridCard = ({
    item,
    onPress,
    onPressAdd,
    onPressWishlist,
    width = '48%'
}) => {

    const { colors } = useTheme()
    const styles = useMemo(() => createStyles(colors, width), [colors, width])

    return (
        <TouchableOpacity
            style={styles.card}
            activeOpacity={0.9}
            onPress={() => onPress?.(item)}
        >

            {/* IMAGE */}
            {/* IMAGE */}
            <View style={styles.imageContainer}>

                <TouchableOpacity
                    style={styles.wishlist}
                    onPress={() => onPressWishlist?.(item)}
                >
                    <Image source={Icon.redheart} style={styles.heartIcon} />
                </TouchableOpacity>

                <Image
                    source={item.image}
                    style={styles.image}
                    resizeMode="contain"
                />

            </View>

            {/* FLOATING ADD BUTTON */}
            <TouchableOpacity
                style={styles.addBtn}
                onPress={() => onPressAdd?.(item)}
            >
                <AppText style={styles.addText}>Add</AppText>
            </TouchableOpacity>

            {/* TITLE */}
            <AppText numberOfLines={2} style={styles.title}>
                {item.title}
            </AppText>

            {/* BRAND + RATING */}
            <View style={styles.rowBetween}>
                <AppText style={styles.brand}>
                    {item.brand}
                </AppText>

                {!!item.rating && (
                    <View style={styles.ratingBadge}>
                        <AppText style={styles.ratingText}>
                            {item.rating} ⭐
                        </AppText>
                    </View>
                )}
            </View>

            {/* PRICE + SAVE */}
            <View style={styles.rowBetween}>

                <View style={styles.priceRow}>
                    <AppText style={styles.price}>
                        {item.price}
                    </AppText>

                    {!!item.oldPrice && (
                        <AppText style={styles.oldPrice}>
                            {item.oldPrice}
                        </AppText>
                    )}
                </View>

                {!!item.save && (
                    <View style={styles.saveBadge}>
                        <AppText style={styles.saveText}>
                            {item.save}
                        </AppText>
                    </View>
                )}

            </View>

            {!!item.desc && (
                <AppText numberOfLines={1} style={styles.description}>
                    • {item.desc}
                </AppText>
            )}

        </TouchableOpacity>
    )
}

export default React.memo(ProductGridCard)

const createStyles = (colors, width) => StyleSheet.create({

    card: {
        width,
        backgroundColor: colors.card,
        borderRadius: s(14),
        padding: s(10),
        marginBottom: vs(14),
        elevation: 2
    },

    imageContainer: {
        backgroundColor: colors.surface,
        borderRadius: s(12),
        height: vs(120),
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: vs(8),
        overflow: 'hidden'
    },

    wishlist: {
        position: 'absolute',
        top: vs(6),
        right: s(6),
        zIndex: 2
    },

    heartIcon: {
        width: s(16),
        height: s(16)
    },

    image: {
        width: '70%',
        height: '70%'
    },

    // addBtn: {
    //     position: 'absolute',
    //     right: s(8),
    //     bottom: vs(8),
    //     paddingHorizontal: s(16),
    //     paddingVertical: vs(4),
    //     borderRadius: s(8),
    //     borderWidth: 1.5,
    //     borderColor: colors.primary,
    //     backgroundColor: colors.card
    // },
    addBtn: {
        position: 'absolute',
        right: s(5),
        top: vs(100),
        paddingHorizontal: s(13),
        paddingVertical: vs(3),
        borderRadius: s(5),
        borderWidth: 1,
        borderColor: colors.primary,
        backgroundColor: colors.card,

        shadowColor: '#000',
        shadowOpacity: 0.12,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 3 },
        elevation: 1
    },
    addText: {
        fontSize: fs(12),
        color: colors.primary,
        fontWeight: '600'
    },

    title: {
        fontSize: fs(14),
        fontWeight: '600',
        color: colors.textPrimary
    },

    brand: {
        fontSize: fs(12),
        color: colors.textSecondary
    },

    rowBetween: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: vs(4)
    },

    priceRow: {
        flexDirection: 'row',
        alignItems: 'center'
    },

    price: {
        fontSize: fs(15),
        fontWeight: '700',
        color: colors.textPrimary
    },

    oldPrice: {
        marginLeft: s(6),
        fontSize: fs(13),
        textDecorationLine: 'line-through',
        color: colors.textSecondary
    },

    ratingBadge: {
        backgroundColor: '#FEF3C7',
        paddingHorizontal: s(6),
        paddingVertical: vs(2),
        borderRadius: s(6)
    },

    ratingText: {
        fontSize: fs(11),
        fontWeight: '600',
        color: '#B45309'
    },

    saveBadge: {
        backgroundColor: colors.primary,
        paddingHorizontal: s(6),
        paddingVertical: vs(2),
        borderRadius: s(6)
    },

    saveText: {
        fontSize: fs(11),
        fontWeight: '600',
        color: '#FFF'
    },

    description: {
        marginTop: vs(4),
        fontSize: fs(12),
        color: colors.textSecondary
    }

})