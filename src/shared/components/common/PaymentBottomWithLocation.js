import React from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { MapPin, ChevronDown } from 'lucide-react-native'
import { useTheme } from '../../context/ThemeContext'

const PaymentBottomWithLocation = ({
    amount,
    address,
    paymentMethod,
    onPressAddress,
    onPressPayment,
    onPressCTA
}) => {
    const { colors } = useTheme()
    const styles = getStyles(colors)

    const hasAddress = !!address

    return (
        <View style={styles.wrapper}>

            {/* If No Address → Show Only Select Address */}
            {!hasAddress ? (
                <TouchableOpacity
                    style={styles.singleCTA}
                    onPress={onPressAddress}
                    activeOpacity={0.85}
                >
                    <Text style={styles.singleText}>Choose address at next step</Text>
                </TouchableOpacity>
            ) : (
                <>
                    {/* Address Row */}
                    <TouchableOpacity
                        style={styles.addressRow}
                        onPress={onPressAddress}
                        activeOpacity={0.7}
                    >
                        <View style={styles.rowLeft}>
                            <MapPin size={16} color={colors.success} />
                            <Text style={styles.addressText} numberOfLines={1}>
                                {address.title}
                            </Text>
                        </View>

                        <View style={styles.changeBox}>
                            <Text style={styles.changeText}>Change</Text>
                            <ChevronDown size={14} color={colors.textSecondary} />
                        </View>
                    </TouchableOpacity>

                    {/* Bottom Row */}
                    <View style={styles.bottomRow}>

                        <TouchableOpacity
                            style={styles.paymentBox}
                            onPress={onPressPayment}
                            activeOpacity={0.7}
                        >
                            <Text style={styles.payUsing}>Pay using</Text>
                            <Text style={styles.paymentMethod}>
                                {paymentMethod}
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.ctaButton}
                            onPress={onPressCTA}
                            activeOpacity={0.85}
                        >
                            <View>
                                <Text style={styles.amount}>₹{amount}</Text>
                                <Text style={styles.total}>Total</Text>
                            </View>

                            <Text style={styles.placeOrder}>Place order</Text>
                        </TouchableOpacity>

                    </View>
                </>
            )}
        </View>
    )
}

export default PaymentBottomWithLocation

const getStyles = (colors) =>
    StyleSheet.create({
        wrapper: {
            position: 'absolute',
            bottom: 14,
            left: 14,
            right: 14,
            backgroundColor: colors.card,
            borderRadius: 24,
            padding: 16,
            elevation: 15,
            shadowColor: colors.shadow,
            shadowOpacity: 0.25,
            shadowRadius: 16,
            shadowOffset: { width: 0, height: 6 }
        },

        singleCTA: {
            backgroundColor: colors.primary,
            paddingVertical: 16,
            borderRadius: 20,
            alignItems: 'center'
        },

        singleText: {
            color: '#fff',
            fontWeight: '700',
            fontSize: 15
        },

        addressRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 14
        },

        rowLeft: {
            flexDirection: 'row',
            alignItems: 'center',
            flex: 1
        },

        addressText: {
            marginLeft: 6,
            fontSize: 14,
            fontWeight: '600',
            color: colors.textPrimary
        },

        changeBox: {
            flexDirection: 'row',
            alignItems: 'center'
        },

        changeText: {
            fontSize: 12,
            color: colors.textSecondary,
            marginRight: 4
        },

        bottomRow: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between'
        },

        paymentBox: {
            flex: 1,
            paddingRight: 12
        },

        payUsing: {
            fontSize: 12,
            color: colors.textMuted
        },

        paymentMethod: {
            fontSize: 14,
            fontWeight: '600',
            marginTop: 2,
            color: colors.textPrimary
        },

        ctaButton: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: colors.primary,
            paddingVertical: 12,
            paddingHorizontal: 18,
            borderRadius: 20,
            minWidth: 170
        },

        amount: {
            color: '#fff',
            fontWeight: '700',
            fontSize: 15
        },

        total: {
            color: '#fff',
            fontSize: 11,
            opacity: 0.9
        },

        placeOrder: {
            color: '#fff',
            fontWeight: '700',
            fontSize: 14,
            marginLeft: 12
        }
    })