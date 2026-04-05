import React, { useState, useMemo } from 'react'
import {
    View,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Image,
} from 'react-native'
import { useNavigation } from '@react-navigation/native'

import MainView from '../../shared/components/layout/MainView'
import AppText from '../../shared/components/ui/AppText'
import CustomHeader from '../../shared/components/layout/CustomHeader'
import { useTheme } from '../../shared/context/ThemeContext'
import { s, vs, fs } from '../../shared/constant'
import { Icon } from '../../shared/constant/images'
import OrderSuccessModal from '../cart/modal/OrderSuccessModal'

const recommendedMethods = [
    { id: 'upi', label: 'By using UPI', icon: Icon.upi },
    { id: 'phonepe', label: 'Phone pay', icon: Icon.phonepe },
    { id: 'gpay', label: 'Google Pay', icon: Icon.gpay },
    { id: 'wallet', label: 'Wallet', icon: Icon.walletpay },
]

const Payment = () => {
    const navigation = useNavigation()
    const theme = useTheme()
    const { colors = {} } = theme || {}
    const styles = useMemo(() => createStyles(colors), [colors])

    const [selected, setSelected] = useState('phonepe')
    const [showSuccess, setShowSuccess] = useState(false)

    /* ---------- OPTION ROW ---------- */

    const OptionRow = ({ item, showRadio = true, rightText }) => (
        <TouchableOpacity
            style={styles.optionRow}
            onPress={() => showRadio && setSelected(item.id)}
        >
            <View style={styles.optionLeft}>
                <Image source={item.icon} style={styles.optionIcon} />
                <AppText style={styles.optionText}>{item.label}</AppText>
            </View>

            {rightText ? (
                <AppText style={styles.addText}>{rightText}</AppText>
            ) : (
                showRadio && (
                    <View
                        style={[
                            styles.radioOuter,
                            selected === item.id && styles.radioOuterActive,
                        ]}
                    >
                        {selected === item.id && <View style={styles.radioInner} />}
                    </View>
                )
            )}
        </TouchableOpacity>
    )

    /* ---------- PAY HANDLER ---------- */

    const handlePay = () => {
        // Normally API call here
        setShowSuccess(true)
    }

    return (
        <MainView topSafe>
            <CustomHeader title="Select Payment Method" noShadow />

            <View style={styles.container}>
                <ScrollView showsVerticalScrollIndicator={false}>
                    {/* RECOMMENDED */}
                    <View style={styles.section}>
                        <AppText style={styles.sectionTitle}>Recommended</AppText>
                        {recommendedMethods.map(item => (
                            <OptionRow key={item.id} item={item} />
                        ))}
                    </View>

                    {/* CARDS */}
                    <View style={styles.section}>
                        <AppText style={styles.sectionTitle}>Cards</AppText>

                        <OptionRow
                            item={{
                                label: 'Add credit or debit cards',
                                icon: Icon.creditcard,
                            }}
                            showRadio={false}
                            rightText="ADD"
                        />
                    </View>

                    {/* COD */}
                    {/* <View style={styles.section}>
                        <OptionRow
                            item={{
                                id: 'cod',
                                label: 'Cash on Delivery',
                                icon: Icon.cod,
                            }}
                        />
                    </View> */}
                </ScrollView>
            </View>

            {/* BOTTOM CTA */}
            <View style={styles.bottomBar}>
                <TouchableOpacity
                    style={styles.payButton}
                    onPress={handlePay}
                    activeOpacity={0.85}
                >
                    <AppText style={styles.payButtonText}>
                        Continue to Pay
                    </AppText>
                </TouchableOpacity>
            </View>

            {/* SUCCESS MODAL */}
            <OrderSuccessModal
                visible={showSuccess}
                onClose={() => setShowSuccess(false)}
                onBackHome={() => {
                    setShowSuccess(false)
                    navigation.replace('Home')
                }}
            />
        </MainView>
    )
}

export default Payment
const createStyles = (colors) => StyleSheet.create({

    container: {
        flex: 1,
        paddingHorizontal: s(16),
        paddingTop: vs(10),
        paddingBottom: vs(90),
        backgroundColor: colors.background
    },

    section: {
        backgroundColor: colors.surface,
        borderRadius: s(14),
        padding: s(14),
        marginBottom: vs(16),
        borderWidth: 1,
        borderColor: colors.border
    },

    sectionTitle: {
        fontSize: fs(14),
        marginBottom: vs(10),
        color: colors.textPrimary
    },

    /* ---------- OPTION ---------- */

    optionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: vs(12),
        borderBottomWidth: 1,
        borderBottomColor: colors.border
    },

    optionLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: s(12)
    },

    optionIcon: {
        width: s(22),
        height: s(22),
        resizeMode: 'contain'
    },

    optionText: {
        fontSize: fs(14),
        color: colors.textPrimary
    },

    addText: {
        color: '#16A34A',
        fontWeight: '600'
    },

    /* ---------- RADIO ---------- */

    radioOuter: {
        width: s(18),
        height: s(18),
        borderRadius: s(9),
        borderWidth: 2,
        borderColor: colors.border,
        alignItems: 'center',
        justifyContent: 'center'
    },

    radioOuterActive: {
        borderColor: colors.primary
    },

    radioInner: {
        width: s(8),
        height: s(8),
        borderRadius: s(4),
        backgroundColor: colors.primary
    },

    /* ---------- BOTTOM ---------- */

    bottomBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: colors.background,
        paddingHorizontal: s(16),
        paddingVertical: vs(16),
        borderTopWidth: 1,
        borderColor: colors.border
    },

    payButton: {
        backgroundColor: colors.primary,
        paddingVertical: vs(14),
        borderRadius: s(30),
        alignItems: 'center'
    },

    payButtonText: {
        color: '#fff',
        fontSize: fs(15)
    }

})
