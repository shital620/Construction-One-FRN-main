import React, { useMemo } from 'react'
import {
    Modal,
    View,
    StyleSheet,
    TouchableOpacity,
    TouchableWithoutFeedback,
    ScrollView,
} from 'react-native'
import { X, Lightbulb } from 'lucide-react-native'
import AppText from '../../../shared/components/ui/AppText'
import { useTheme } from '../../../shared/context/ThemeContext'
import { s, vs, fs } from '../../../shared/constant'

const SPECS = [
    { label: 'Compressive Strength', value: '53MPa' },
    { label: 'Setting Time', value: '30-600 min' },
    { label: 'Bulky Density', value: '1440 kg/m3' },
    { label: 'Fineness', value: '300-320 me/kg' },
    { label: 'IS Code', value: 'IS 12269' },
    { label: 'Suitable For', value: 'RCC, Slabs' },
]

const QuickSpecModal = ({ visible, onClose }) => {
    const { colors, isDark } = useTheme()
    const styles = useMemo(() => getStyles(colors, isDark), [colors, isDark])

    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={onClose}
            statusBarTranslucent
        >
            <TouchableWithoutFeedback onPress={onClose}>
                <View style={styles.overlay}>
                    <TouchableWithoutFeedback>
                        <View style={styles.sheet}>

                            {/* DRAG HANDLE */}
                            <View style={styles.dragHandle} />

                            {/* HEADER */}
                            <View style={styles.header}>
                                <AppText style={styles.headerTitle}>Quick Specifications</AppText>
                                <TouchableOpacity onPress={onClose} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                                    <X size={18} color={colors.textSecondary} />
                                </TouchableOpacity>
                            </View>

                            <View style={styles.divider} />

                            {/* SPEC ROWS */}
                            <ScrollView showsVerticalScrollIndicator={false}>
                                {SPECS.map((spec, index) => (
                                    <View
                                        key={index}
                                        style={[
                                            styles.specRow,
                                            index < SPECS.length - 1 && styles.specRowBorder,
                                        ]}
                                    >
                                        <AppText style={styles.specLabel}>{spec.label}</AppText>
                                        <AppText style={styles.specValue}>{spec.value}</AppText>
                                    </View>
                                ))}

                                {/* ENGINEER NOTE */}
                                <View style={styles.noteCard}>
                                    <View style={styles.noteHeader}>
                                        <Lightbulb size={14} color="#FFB800" fill="#FFB800" />
                                        <AppText style={styles.noteTitle}>Engineer's Note:</AppText>
                                    </View>
                                    <AppText style={styles.noteText}>
                                        Provides excellent early strength for fast construction
                                    </AppText>
                                </View>

                                {/* VENDOR INFO */}
                                <View style={styles.vendorCard}>
                                    <AppText style={styles.vendorTitle}>Vendor Info:</AppText>
                                    <AppText style={styles.vendorText}>Shree Traders | 23 km away</AppText>
                                    <AppText style={styles.vendorText}>Rating: ⭐ 4.6 (89 reviews)</AppText>
                                    <AppText style={styles.vendorText}>MOQ: 10 bags</AppText>
                                </View>

                                <View style={{ height: vs(20) }} />
                            </ScrollView>

                        </View>
                    </TouchableWithoutFeedback>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    )
}

export default QuickSpecModal

const getStyles = (colors, isDark) =>
    StyleSheet.create({
        overlay: {
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.4)',
            justifyContent: 'flex-end',
        },

        sheet: {
            backgroundColor: colors.surface,
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            paddingHorizontal: s(20),
            paddingTop: vs(12),
            paddingBottom: vs(10),
            maxHeight: '80%',
        },

        dragHandle: {
            width: s(40),
            height: 4,
            borderRadius: 2,
            backgroundColor: colors.border,
            alignSelf: 'center',
            marginBottom: vs(12),
        },

        header: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: vs(12),
        },

        headerTitle: {
            fontSize: fs(16),
            fontWeight: '700',
            color: colors.textPrimary,
        },

        divider: {
            height: 1,
            backgroundColor: colors.border,
            marginBottom: vs(4),
        },

        specRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingVertical: vs(12),
        },

        specRowBorder: {
            borderBottomWidth: 1,
            borderBottomColor: colors.border,
        },

        specLabel: {
            fontSize: fs(13),
            color: colors.textSecondary,
            flex: 1,
        },

        specValue: {
            fontSize: fs(13),
            fontWeight: '600',
            color: colors.textPrimary,
            textAlign: 'right',
        },

        noteCard: {
            backgroundColor: isDark ? '#2A2200' : '#FFFBEA',
            borderRadius: 12,
            padding: s(14),
            marginTop: vs(12),
            borderWidth: 1,
            borderColor: '#FFB800',
        },

        noteHeader: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: s(6),
            marginBottom: vs(4),
        },

        noteTitle: {
            fontSize: fs(13),
            fontWeight: '700',
            color: '#CC8800',
        },

        noteText: {
            fontSize: fs(12),
            color: isDark ? '#FFD966' : '#7A5500',
        },

        vendorCard: {
            backgroundColor: isDark ? '#1E1E2A' : '#FFF5F0',
            borderRadius: 12,
            padding: s(14),
            marginTop: vs(10),
            borderWidth: 1,
            borderColor: isDark ? colors.border : '#FFDAC9',
        },

        vendorTitle: {
            fontSize: fs(13),
            fontWeight: '700',
            color: colors.textPrimary,
            marginBottom: vs(4),
        },

        vendorText: {
            fontSize: fs(12),
            color: colors.textSecondary,
            marginBottom: vs(2),
        },
    })
