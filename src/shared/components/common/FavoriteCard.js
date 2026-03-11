import React, { useMemo } from 'react'
import {
    View,
    Text,
    Image,
    TouchableOpacity,
    StyleSheet,
} from 'react-native'
import Ionicons from '@react-native-vector-icons/ionicons'
import { useTheme } from '../../../shared/context/ThemeContext'
import { s, vs, fs, Fonts } from '../../../shared/constant'

/**
 * FavoriteCard
 * Props:
 *   item         { id, title, description, price, image }
 *   isFav        bool
 *   onToggleFav  (item) => void
 *   qty          number  (0 = not in cart, >0 = stepper shown)
 *   onAddToCart  (item) => void   — called when qty === 0
 *   onIncrement  (item) => void
 *   onDecrement  (item) => void
 */

const FavoriteCard = ({
    item,
    onAddToCart,
    onToggleFav,
    isFav = true,
    qty = 0,
    onIncrement,
    onDecrement,
}) => {
    const { colors } = useTheme()
    const styles = useMemo(() => getStyles(colors), [colors])

    return (
        <View style={styles.card}>
            {/* Product image */}
            <View style={styles.imageWrapper}>
                <Image
                    source={item.image}
                    style={styles.image}
                    resizeMode="contain"
                />
            </View>

            {/* Details */}
            <View style={styles.details}>
                <View style={styles.topRow}>
                    <Text style={styles.title} numberOfLines={1}>
                        {item.title}
                    </Text>

                    {/* Heart toggle */}
                    <TouchableOpacity
                        style={styles.heartBtn}
                        onPress={() => onToggleFav?.(item)}
                        hitSlop={{ top: 10, bottom: 8, left: 8, right: 8 }}
                        activeOpacity={0.7}
                    >
                        <Ionicons
                            name={isFav ? 'heart' : 'heart-outline'}
                            size={s(18)}
                            color={isFav ? colors.danger : colors.textMuted}
                        />
                    </TouchableOpacity>
                </View>

                {/* Description */}
                <Text style={styles.description} numberOfLines={2}>
                    {item.description}
                </Text>

                {/* Price + stepper or Add to cart */}
                <View style={styles.bottomRow}>
                    <Text style={styles.price}>₹{item.price}</Text>

                    {qty > 0 ? (
                        <View style={styles.stepper}>
                            <TouchableOpacity
                                style={styles.stepBtn}
                                onPress={() => onDecrement?.(item)}
                                hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
                            >
                                <Ionicons name="remove" size={s(14)} color="#fff" />
                            </TouchableOpacity>

                            <Text style={styles.stepQty}>{qty}</Text>

                            <TouchableOpacity
                                style={styles.stepBtn}
                                onPress={() => onIncrement?.(item)}
                                hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
                            >
                                <Ionicons name="add" size={s(14)} color="#fff" />
                            </TouchableOpacity>
                        </View>
                    ) : (
                        <TouchableOpacity
                            style={[styles.addBtn, { backgroundColor: colors.primary }]}
                            onPress={() => onAddToCart?.(item)}
                            activeOpacity={0.85}
                        >
                            <Text style={styles.addText}>Add to cart</Text>
                        </TouchableOpacity>
                    )}
                </View>
            </View>
        </View>
    )
}

export default FavoriteCard

const getStyles = (colors) =>
    StyleSheet.create({
        card: {
            flexDirection: 'row',
            backgroundColor: colors.card,
            borderRadius: s(12),
            marginBottom: vs(12),
            overflow: 'hidden',
            elevation: 2,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.08,
            shadowRadius: 4,
        },
        imageWrapper: {
            width: s(100),
            height: s(90),
            margin: s(6),
            borderRadius: s(10),
            backgroundColor: colors.gray50 || '#F5F5F5',
            justifyContent: 'center',
            alignItems: 'center',
            overflow: 'hidden',
        },
        image: {
            width: '85%',
            height: '85%',
        },
        details: {
            flex: 1,
            paddingHorizontal: s(12),
            paddingVertical: vs(4),
            justifyContent: 'space-between',
        },
        topRow: {
            flexDirection: 'row',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
        },
        title: {
            flex: 1,
            fontSize: fs(16),
            fontFamily: Fonts.InterSemiBold,
            color: colors.textPrimary,
            marginRight: s(4),
            marginTop: vs(2),
        },
        heartBtn: {
            width: s(26),
            height: s(26),
            borderRadius: s(15),
            backgroundColor: colors.background,
            justifyContent: 'center',
            alignItems: 'center',
            elevation: 2,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.1,
            shadowRadius: 2,
        },
        description: {
            fontSize: fs(12),
            fontFamily: Fonts.InterRegular,
            color: colors.textMuted,
            lineHeight: fs(15),
        },
        bottomRow: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginVertical: vs(3),
        },
        price: {
            fontSize: fs(14),
            fontFamily: Fonts.InterSemiBold,
            color: colors.textPrimary,
        },
        addBtn: {
            borderRadius: s(12),
            paddingHorizontal: s(16),
            paddingVertical: vs(7),
        },
        addText: {
            color: '#FFFFFF',
            fontSize: fs(12),
            fontFamily: Fonts.InterBold,
        },
        /* Stepper */
        stepper: {
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: '#1A9E3F',
            borderRadius: s(12),
            paddingHorizontal: s(4),
            paddingVertical: vs(5),
        },
        stepBtn: {
            paddingHorizontal: s(8),
        },
        stepQty: {
            color: '#fff',
            fontSize: fs(13),
            fontFamily: Fonts.InterBold,
            minWidth: s(20),
            textAlign: 'center',
        },
    })
