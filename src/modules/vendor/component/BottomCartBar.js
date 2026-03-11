import React, { useMemo } from 'react'
import {
    View,
    TouchableOpacity,
    StyleSheet,
} from 'react-native'
import AppText from '../../../shared/components/ui/AppText'
import { useTheme } from '../../../shared/context/ThemeContext'
import { s, vs, fs } from '../../../shared/constant'

const BottomCartBar = ({
    price = 395,
    mrp = 420,
    onAddToCart,
}) => {
    const { colors, isDark } = useTheme()
    const styles = useMemo(
        () => getStyles(colors, isDark),
        [colors, isDark]
    )

    return (
        <View style={styles.wrapper}>
            {/* PRICE SECTION */}
            <View>
                <AppText style={styles.price}>
                    ₹ {price}
                </AppText>

                <AppText style={styles.mrp}>
                    MRP ₹{mrp}
                </AppText>
            </View>

            {/* BUTTON */}
            <TouchableOpacity
                style={styles.button}
                activeOpacity={0.8}
                onPress={onAddToCart}
            >
                <AppText style={styles.buttonText}>
                    Add To Cart
                </AppText>
            </TouchableOpacity>
        </View>
    )
}

export default BottomCartBar

/* ---------------- STYLES ---------------- */

const getStyles = (colors, isDark) =>
    StyleSheet.create({
        wrapper: {
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,

            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',

            paddingHorizontal: s(16),
            paddingVertical: vs(12),

            backgroundColor: colors.surface,

            borderTopWidth: 1,
            borderTopColor: colors.border,

            ...(!isDark && {
                shadowColor: '#000',
                shadowOpacity: 0.08,
                shadowRadius: 10,
                shadowOffset: { width: 0, height: -4 },
                elevation: 10,
            }),
        },

        price: {
            fontSize: fs(16),
            fontWeight: '700',
            color: colors.textPrimary,
        },

        mrp: {
            fontSize: fs(12),
            color: colors.textSecondary,
            textDecorationLine: 'line-through',
            marginTop: vs(2),
        },

        button: {
            backgroundColor: colors.primary,
            paddingVertical: vs(10),
            paddingHorizontal: s(22),
            borderRadius: 10,
        },

        buttonText: {
            fontSize: fs(14),
            fontWeight: '600',
            color: '#fff',
        },
    })
