import React, { useMemo } from 'react'
import { View, StyleSheet } from 'react-native'
import { useTheme } from '../../context/ThemeContext'

const CustomPin = ({ size = 18 }) => {

    const { colors, isDark } = useTheme()

    const styles = useMemo(
        () => createStyles(size, colors, isDark),
        [size, colors, isDark]
    )

    return (
        <View style={styles.wrapper}>
            <View style={styles.circle}>

                {/* 🔥 Pin Head */}
                <View style={styles.outer}>
                    <View style={styles.inner} />
                </View>

                {/* 🔥 Pin Stick */}
                <View style={styles.stick} />

            </View>
        </View>
    )
}

export default CustomPin

const createStyles = (size, colors, isDark) => {

    const innerSize = size * 0.4
    const stickHeight = size * 0.9
    const stickWidth = size * 0.15

    return StyleSheet.create({

        wrapper: {
            width: size + 6,
            alignItems: 'center',
            marginRight: 10,
        },

        circle: {
            alignItems: 'center',
        },

        /* 🔥 Outer Circle */
        outer: {
            width: size,
            height: size,
            borderRadius: size / 2,
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2,

            backgroundColor: colors.primary,

            shadowColor: isDark ? '#000' : '#000',
            shadowOpacity: isDark ? 0.4 : 0.15,
            shadowOffset: { width: 0, height: 2 },
            shadowRadius: 4,
            elevation: 5,
        },

        /* 🔥 Inner Dot */
        inner: {
            width: innerSize,
            height: innerSize,
            borderRadius: innerSize / 2,
            backgroundColor: isDark ? colors.card : '#FFFFFF',
        },

        /* 🔥 Stick */
        stick: {
            width: stickWidth,
            height: stickHeight,
            backgroundColor: isDark ? colors.border : colors.textPrimary,
            borderRadius: stickWidth / 2,
            marginTop: -2,
        },

    })
}