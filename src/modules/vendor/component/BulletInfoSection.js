import React, { useMemo } from 'react'
import { View, StyleSheet } from 'react-native'
import AppText from '../../../shared/components/ui/AppText'
import { useTheme } from '../../../shared/context/ThemeContext'
import { s, vs, fs } from '../../../shared/constant'

const BulletInfoSection = ({ title, data }) => {
    const { colors } = useTheme()

    const styles = useMemo(
        () => getStyles(colors),
        [colors]
    )

    return (
        <View style={styles.container}>
            <AppText style={styles.heading}>
                {title}
            </AppText>

            {data.map((item, index) => (
                <View key={index} style={styles.row}>
                    <View style={styles.bullet} />
                    <AppText style={styles.text}>
                        {item}
                    </AppText>
                </View>
            ))}
        </View>
    )
}

export default BulletInfoSection

/* ---------------- STYLES ---------------- */

const getStyles = (colors) =>
    StyleSheet.create({

        container: {
            marginTop: vs(22),
            paddingHorizontal: s(16),
        },

        heading: {
            fontSize: fs(16),
            fontWeight: '700',
            marginBottom: vs(12),
            color: colors.textPrimary,
        },

        row: {
            flexDirection: 'row',
            alignItems: 'flex-start',
            marginBottom: vs(8),
        },

        bullet: {
            width: 6,
            height: 6,
            borderRadius: 3,
            marginTop: 7,
            marginRight: 10,
            backgroundColor: colors.primary,
        },

        text: {
            flex: 1,
            fontSize: fs(14),
            lineHeight: 20,
            color: colors.textSecondary,
        },

    })
