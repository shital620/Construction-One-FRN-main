/**
 * AddToCartButton
 * ─────────────────────────────────────────────
 * Reusable bottom-right overlay button for product cards.
 *
 * Props
 * ─────
 * qty        number   current quantity (0 = show Add+, >0 = show stepper)
 * onAdd      ()=>void called when Add+ or + is pressed
 * onRemove   ()=>void called when − is pressed
 * style      ViewStyle (optional) extra container style override
 */

import React from 'react'
import { View, TouchableOpacity, StyleSheet, Text } from 'react-native'
import { useTheme } from '../../context/ThemeContext'
import { s, vs, fs, Fonts } from '../../constant'

const AddToCartButton = ({ qty = 0, onAdd, onRemove, style }) => {
    const { colors } = useTheme()

    if (qty === 0) {
        return (
            <TouchableOpacity
                style={[styles.addBtn, { backgroundColor: colors.primary }, style]}
                onPress={onAdd}
                activeOpacity={0.8}
            >
                <Text style={styles.addText}>Add +</Text>
            </TouchableOpacity>
        )
    }

    return (
        <View style={[styles.stepper, { backgroundColor: colors.primary }, style]}>
            <TouchableOpacity
                style={styles.stepBtn}
                onPress={onRemove}
                hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
                activeOpacity={0.7}
            >
                <Text style={styles.stepIcon}>−</Text>
            </TouchableOpacity>

            <Text style={styles.qtyText}>{qty}</Text>

            <TouchableOpacity
                style={styles.stepBtn}
                onPress={onAdd}
                hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
                activeOpacity={0.7}
            >
                <Text style={styles.stepIcon}>+</Text>
            </TouchableOpacity>
        </View>
    )
}

export default AddToCartButton

const styles = StyleSheet.create({
    /* ── Add + state ── */
    addBtn: {
        position: 'absolute',
        bottom: vs(6),
        right: s(6),
        borderRadius: s(6),
        paddingHorizontal: s(10),
        paddingVertical: vs(4),
        zIndex: 10,
    },
    addText: {
        color: '#FFFFFF',
        fontSize: fs(10),
        fontFamily: Fonts.InterBold,
    },

    /* ── Stepper state ── */
    stepper: {
        position: 'absolute',
        bottom: vs(6),
        right: s(6),
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: s(6),
        paddingVertical: vs(4),
        paddingHorizontal: s(4),
        zIndex: 10,
        gap: s(6),
    },
    stepBtn: {
        paddingHorizontal: s(4),
    },
    stepIcon: {
        color: '#FFFFFF',
        fontSize: fs(14),
        fontFamily: Fonts.InterBold,
        lineHeight: fs(16),
    },
    qtyText: {
        color: '#FFFFFF',
        fontSize: fs(12),
        fontFamily: Fonts.InterBold,
        minWidth: s(14),
        textAlign: 'center',
    },
})
