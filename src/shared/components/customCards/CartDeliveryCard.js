import React, { useMemo, useState } from 'react'
import { View, Image, StyleSheet, TouchableOpacity } from 'react-native'
import AppText from '../ui/AppText'
import { useTheme } from '../../context/ThemeContext'
import { dummyImage, Icon } from '../../constant/images'
import { s, vs, fs } from '../../constant'
import { Minus, Plus } from 'lucide-react-native'

const CartDeliveryCard = () => {

    const { colors } = useTheme()
    const styles = useMemo(() => createStyles(colors), [colors])

    const [quantities, setQuantities] = useState([1, 1])

    const handleIncrement = (index) => {
        const updated = [...quantities]
        updated[index] += 1
        setQuantities(updated)
    }

    const handleDecrement = (index) => {
        const updated = [...quantities]
        if (updated[index] > 1) updated[index] -= 1
        setQuantities(updated)
    }

    return (
        <View style={styles.card}>

            {/* HEADER */}
            <View style={styles.headerRow}>

                <View style={styles.iconWrapper}>
                    <Image
                        source={Icon.fastIcon}
                        style={styles.headerIcon}
                    />
                </View>

                <View>
                    <AppText style={styles.fastText}>Fast Delivery</AppText>
                    <AppText style={styles.subText}>
                        Shipment of 2 Items
                    </AppText>
                </View>

            </View>

            <View style={styles.divider} />

            {/* ITEMS */}
            {[1, 2].map((_, index) => (
                <View key={index}>

                    <View style={styles.cartItem}>

                        <Image
                            source={dummyImage.bundlebucket}
                            style={styles.itemImage}
                        />

                        <View style={{ flex: 1 }}>

                            <AppText style={styles.itemTitle}>
                                {index === 0
                                    ? 'Red Clay Bricks - Standard Grade'
                                    : 'Premium wall Paint - premium look'}
                            </AppText>

                            <AppText style={styles.itemSub}>
                                {index === 0 ? '100 Bricks' : '5L'}
                            </AppText>

                            <AppText style={styles.moveToWishlist}>
                                Move to wishlist
                            </AppText>

                        </View>

                        <View style={styles.rightSection}>

                            {/* Stepper */}
                            <View style={styles.stepper}>

                                <TouchableOpacity
                                    onPress={() => handleIncrement(index)}
                                    style={styles.stepBtn}
                                >
                                    <Plus size={14} color="#FFF" />
                                </TouchableOpacity>

                                <AppText style={styles.qtyText}>
                                    {quantities[index]}
                                </AppText>

                                <TouchableOpacity
                                    onPress={() => handleDecrement(index)}
                                    style={styles.stepBtn}
                                >
                                    <Minus size={14} color="#FFF" />
                                </TouchableOpacity>

                            </View>

                            {/* Price */}
                            <View style={styles.priceRow}>
                                <AppText style={styles.oldPrice}>
                                    ₹{index === 0 ? '950' : '500'}
                                </AppText>
                                <AppText style={styles.price}>
                                    ₹{index === 0 ? '900' : '450'}
                                </AppText>
                            </View>

                        </View>

                    </View>

                    {index !== 1 && <View style={styles.divider} />}

                </View>
            ))}

        </View>
    )
}

export default CartDeliveryCard

const createStyles = (colors) => StyleSheet.create({

    card: {
        backgroundColor: colors.card,
        margin: s(16),
        borderRadius: 18,
        padding: s(16),
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
        elevation: 3
    },

    headerRow: {
        flexDirection: 'row',
        alignItems: 'center'
    },

    iconWrapper: {
        width: s(42),
        height: s(42),
        // borderRadius: s(21),
        // backgroundColor: colors.primaryLight,
        alignItems: 'center',
        // justifyContent: 'center',
        //marginRight: s(1),
        marginTop: vs(4)
    },

    headerIcon: {
        width: s(24),
        height: s(24)
    },

    fastText: {
        fontSize: fs(16),
        fontWeight: '700',
        color: colors.textPrimary
    },

    subText: {
        fontSize: fs(13),
        color: colors.textSecondary,
        marginTop: 2
    },

    divider: {
        height: 1,
        backgroundColor: colors.border,
        marginVertical: vs(12)
    },

    cartItem: {
        flexDirection: 'row',
        alignItems: 'center'
    },

    itemImage: {
        width: 70,
        height: 70,
        borderRadius: 12,
        marginRight: 12
    },

    itemTitle: {
        fontSize: fs(14),
        fontWeight: '600',
        color: colors.textPrimary
    },

    itemSub: {
        fontSize: fs(12),
        color: colors.textSecondary,
        marginTop: 4
    },

    moveToWishlist: {
        fontSize: fs(12),
        color: colors.textSecondary,
        marginTop: 4,
        textDecorationLine: 'underline'
    },

    rightSection: {
        alignItems: 'flex-end'
    },

    stepper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.primary,
        borderRadius: 8,
        overflow: 'hidden'
    },

    stepBtn: {
        paddingHorizontal: 8,
        paddingVertical: 6
    },

    qtyText: {
        color: '#FFF',
        fontWeight: '600',
        paddingHorizontal: 10
    },

    priceRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 6
    },

    oldPrice: {
        textDecorationLine: 'line-through',
        fontSize: fs(12),
        color: colors.textSecondary,
        marginRight: 6
    },

    price: {
        fontWeight: '700',
        fontSize: fs(14),
        color: colors.textPrimary
    }

})