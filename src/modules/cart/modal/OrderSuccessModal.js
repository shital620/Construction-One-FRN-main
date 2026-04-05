import React, { useMemo } from 'react'
import {
    View,
    Modal,
    StyleSheet,
    TouchableOpacity,
    Pressable,
} from 'react-native'
import { Check } from 'lucide-react-native'

import AppText from '../../../shared/components/ui/AppText'
import { useTheme } from '../../../shared/context/ThemeContext'
import { s, vs, fs, FONTS } from '../../../shared/constant'

const OrderSuccessModal = ({
    visible,
    onClose,
    onBackHome,
}) => {

    const theme = useTheme()
    const { colors = {} } = theme || {}
    const styles = useMemo(() => createStyles(colors), [colors])

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            statusBarTranslucent
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>

                {/* Close when tapping outside */}
                <Pressable
                    style={StyleSheet.absoluteFill}
                    onPress={onClose}
                />

                <View style={styles.card}>

                    {/* Green Circle */}
                    <View style={styles.successCircle}>
                        <Check size={36} color="#fff" strokeWidth={3} />
                    </View>

                    {/* Title */}
                    <AppText style={styles.title}>
                        Order confirmed
                    </AppText>

                    {/* Description */}
                    <AppText style={styles.description}>
                        Your order has been placed successfully.
                        {'\n'}
                        You can track your order from the Orders section.
                    </AppText>

                    {/* Button */}
                    <TouchableOpacity
                        style={styles.button}
                        onPress={onBackHome}
                        activeOpacity={0.85}
                    >
                        <AppText style={styles.buttonText}>
                            Back to Home
                        </AppText>
                    </TouchableOpacity>

                </View>
            </View>
        </Modal>
    )
}

export default OrderSuccessModal

const createStyles = (colors) =>
    StyleSheet.create({

        overlay: {
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.45)',
            justifyContent: 'center',
            alignItems: 'center',
            paddingHorizontal: s(24),
        },

        card: {
            width: '100%',
            backgroundColor: colors.card,
            borderRadius: 28,
            paddingVertical: vs(32),
            paddingHorizontal: s(24),
            alignItems: 'center',
            elevation: 12,
            shadowColor: '#000',
            shadowOpacity: 0.2,
            shadowRadius: 20,
            shadowOffset: { width: 0, height: 10 },
        },

        successCircle: {
            width: s(100),
            height: s(100),
            borderRadius: s(50),
            backgroundColor: '#2DBE60',
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: vs(22),
        },

        title: {
            fontSize: fs(20),
            fontFamily: FONTS.MontserratSemiBold,
            color: colors.textPrimary,
            marginBottom: vs(12),
        },

        description: {
            fontSize: fs(14),
            color: colors.textSecondary,
            textAlign: 'center',
            lineHeight: 22,
            marginBottom: vs(28),
        },

        button: {
            width: '100%',
            backgroundColor: '#F97316',
            paddingVertical: vs(16),
            borderRadius: 30,
            alignItems: 'center',
        },

        buttonText: {
            fontSize: fs(16),
            fontFamily: FONTS.MontserratSemiBold,
            color: '#fff',
        },

    })