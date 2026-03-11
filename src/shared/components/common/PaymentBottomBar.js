import React, { useMemo } from 'react'
import { View, TouchableOpacity, StyleSheet } from 'react-native'
import AppText from '../ui/AppText'
import { useTheme } from '../../context/ThemeContext'
import { s, vs, fs } from '../../constant'

const PaymentBottomBar = ({
    amount = 0,
    paymentMethod = 'PhonePe UPI',
    onPressPayment,
    onPressCTA,
    disabled = false,
}) => {

    const { colors } = useTheme()
    const styles = useMemo(() => createStyles(colors), [colors])

    return (
        <View style={styles.wrapper}>
            <View style={styles.container}>

                {/* LEFT SIDE – PAYMENT SELECTOR */}
                <TouchableOpacity
                    style={styles.paymentSelector}
                    onPress={onPressPayment}
                    activeOpacity={0.8}
                >
                    <View style={styles.iconCircle}>
                        <AppText style={styles.iconText}>पे</AppText>
                    </View>

                    <View>
                        <AppText style={styles.payLabel}>
                            Pay using
                        </AppText>

                        <AppText
                            weight="PoppinsSemiBold"
                            style={styles.paymentText}
                        >
                            {paymentMethod} ⌄
                        </AppText>
                    </View>
                </TouchableOpacity>

                {/* RIGHT SIDE – CTA BUTTON */}
                <TouchableOpacity
                    style={[
                        styles.ctaButton,
                        disabled && { opacity: 0.5 }
                    ]}
                    onPress={onPressCTA}
                    disabled={disabled}
                    activeOpacity={0.9}
                >
                    <AppText
                        weight="PoppinsSemiBold"
                        style={styles.ctaText}
                    >
                        Add ₹{amount}
                    </AppText>
                </TouchableOpacity>

            </View>
        </View>
    )
}

export default PaymentBottomBar

const createStyles = (colors) => StyleSheet.create({

    wrapper: {
        position: 'absolute',
        bottom: 20,
        left: 16,
        right: 16,
    },

    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.card,
        borderRadius: s(20),
        paddingHorizontal: s(14),
        paddingVertical: vs(12),

        shadowColor: '#000',
        shadowOpacity: 0.15,
        shadowOffset: { width: 0, height: 4 },
        shadowRadius: 12,
        elevation: 10,
    },

    paymentSelector: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: s(10),
    },

    iconCircle: {
        width: s(38),
        height: s(38),
        borderRadius: s(19),
        backgroundColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },

    iconText: {
        color: '#fff',
        fontSize: fs(12),
        fontWeight: '600',
    },

    payLabel: {
        fontSize: fs(11),
        color: colors.textSecondary,
    },

    paymentText: {
        fontSize: fs(14),
        color: colors.textPrimary,
    },

    ctaButton: {
        backgroundColor: colors.primary,
        paddingHorizontal: s(20),
        paddingVertical: vs(12),
        borderRadius: s(14),
    },

    ctaText: {
        color: colors.background,
        fontSize: fs(14),
    },
})