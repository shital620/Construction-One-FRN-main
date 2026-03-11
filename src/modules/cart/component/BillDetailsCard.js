import React, { useMemo } from 'react'
import { View, StyleSheet } from 'react-native'
import AppText from '../../../shared/components/ui/AppText'
import { useTheme } from '../../../shared/context/ThemeContext'
import { s, vs } from '../../../shared/constant'

const BillDetailsCard = () => {
    const { colors } = useTheme()
    const styles = useMemo(() => createStyles(colors), [colors])

    return (
        <View style={styles.card}>
            <AppText style={styles.title}>Bill Details</AppText>

            {[
                ['Items Total', '₹395'],
                ['Delivery charge', '₹40'],
                ['Handling charge', '₹0'],
            ].map(([label, value]) => (
                <View key={label} style={styles.row}>
                    <AppText style={styles.label}>{label}</AppText>
                    <AppText>{value}</AppText>
                </View>
            ))}

            <View style={[styles.row, { marginTop: vs(10) }]}>
                <AppText style={styles.total}>Grand Total</AppText>
                <AppText style={styles.total}>₹435</AppText>
            </View>
        </View>
    )
}

export default BillDetailsCard

const createStyles = (colors) => StyleSheet.create({
    card: {
        backgroundColor: colors.card,
        margin: s(16),
        borderRadius: 16,
        padding: s(14),
        borderWidth: 1,
        borderColor: colors.border
    },
    title: { fontWeight: '700', marginBottom: vs(6) },
    row: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 4 },
    label: { color: colors.textSecondary },
    total: { fontWeight: '700' }
})