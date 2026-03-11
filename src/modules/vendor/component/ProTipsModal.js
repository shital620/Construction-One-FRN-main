import React, { useMemo } from 'react'
import {
    Modal,
    View,
    StyleSheet,
    TouchableOpacity,
    TouchableWithoutFeedback,
} from 'react-native'
import { Lightbulb, X } from 'lucide-react-native'
import AppText from '../../../shared/components/ui/AppText'
import { useTheme } from '../../../shared/context/ThemeContext'
import { s, vs, fs } from '../../../shared/constant'

const TIPS = [
    { label: 'Best For', value: 'RCC slabs, beams, Columns' },
    { label: 'Tips', value: 'Use within 90 days of manufacturing. Store on raised platform' },
    { label: 'Coverage', value: '~6.6 bags per m3 concrete (M20)' },
    { label: 'Bulk order', value: 'Order 50+ bags for extra discount' },
]

const ProTipsModal = ({ visible, onClose }) => {
    const { colors, isDark } = useTheme()
    const styles = useMemo(() => getStyles(colors, isDark), [colors, isDark])

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
            statusBarTranslucent
        >
            <TouchableWithoutFeedback onPress={onClose}>
                <View style={styles.overlay}>
                    <TouchableWithoutFeedback>
                        <View style={styles.popup}>

                            {/* HEADER */}
                            <View style={styles.header}>
                                <View style={styles.headerLeft}>
                                    <View style={styles.bulbBadge}>
                                        <Lightbulb size={14} color="#FFB800" fill="#FFB800" />
                                    </View>
                                    <AppText style={styles.headerTitle}>Pro Tips</AppText>
                                </View>
                                <TouchableOpacity onPress={onClose} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                                    <X size={16} color={colors.textSecondary} />
                                </TouchableOpacity>
                            </View>

                            {/* TIPS */}
                            {TIPS.map((tip, index) => (
                                <View key={index} style={styles.tipRow}>
                                    <AppText style={styles.tipLabel}>{tip.label}: </AppText>
                                    <AppText style={styles.tipValue}>{tip.value}</AppText>
                                </View>
                            ))}

                        </View>
                    </TouchableWithoutFeedback>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    )
}

export default ProTipsModal

const getStyles = (colors, isDark) =>
    StyleSheet.create({
        overlay: {
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.35)',
            justifyContent: 'flex-start',
            alignItems: 'flex-end',
            paddingTop: vs(130),
            paddingRight: s(20),
        },

        popup: {
            backgroundColor: colors.surface,
            borderRadius: 14,
            padding: s(16),
            width: s(220),
            shadowColor: colors.primary,
            shadowOpacity: 0.15,
            shadowRadius: 16,
            shadowOffset: { width: 0, height: 8 },
            elevation: 10,
            borderWidth: 1.5,
            borderColor: colors.primary,
        },

        header: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: vs(10),
        },

        headerLeft: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: s(6),
        },

        bulbBadge: {
            backgroundColor: '#FFF4D6',
            padding: 5,
            borderRadius: 8,
        },

        headerTitle: {
            fontSize: fs(14),
            fontWeight: '700',
            color: colors.textPrimary,
        },

        tipRow: {
            flexDirection: 'row',
            flexWrap: 'wrap',
            marginBottom: vs(6),
        },

        tipLabel: {
            fontSize: fs(12),
            fontWeight: '700',
            color: colors.textPrimary,
        },

        tipValue: {
            fontSize: fs(12),
            color: colors.textSecondary,
            flexShrink: 1,
        },
    })
