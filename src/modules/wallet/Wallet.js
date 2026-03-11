import React, { useState, useMemo } from 'react'
import {
    View,
    StyleSheet,
    TouchableOpacity,
    TextInput,
} from 'react-native'
import LinearGradient from 'react-native-linear-gradient'

import AppText from '../../shared/components/ui/AppText'
import { useTheme } from '../../shared/context/ThemeContext'
import { s, vs, fs, FONTS } from '../../shared/constant'
import CustomHeader from '../../shared/components/layout/CustomHeader'
import MainView from '../../shared/components/layout/MainView'

const amounts = [2000, 3000, 5000]

const Wallet = ({ navigation }) => {
    const { colors } = useTheme()

    const [selectedTab, setSelectedTab] = useState('once')
    const [selectedAmount, setSelectedAmount] = useState('2000')

    const styles = useMemo(() => createStyles(colors), [colors])

    const handleManualInput = (value) => {
        const clean = value.replace(/[^0-9]/g, '')
        setSelectedAmount(clean)
    }

    const handleAddMoney = () => {
        if (!selectedAmount) return
        navigation.navigate('Payment', { amount: selectedAmount })
    }

    return (
        <MainView topSafe bottomSafe>
            <View style={styles.container}>

                <CustomHeader title="Add Money" transparent={true} />

                <LinearGradient
                    colors={[colors.primaryLight, colors.background]}
                    start={{ x: 1, y: 1 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.topCurvedSection}
                >

                    {/* ---------- TAB SWITCHER ---------- */}
                    <View style={styles.tabWrapper}>
                        <TouchableOpacity
                            style={[styles.tab, selectedTab === 'auto' && styles.activeTab]}
                            onPress={() => setSelectedTab('auto')}
                        >
                            <AppText style={[styles.tabText, selectedTab === 'auto' && styles.activeTabText]}>
                                Auto Add
                            </AppText>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.tab, selectedTab === 'once' && styles.activeTab]}
                            onPress={() => setSelectedTab('once')}
                        >
                            <AppText style={[styles.tabText, selectedTab === 'once' && styles.activeTabText]}>
                                Add Once
                            </AppText>
                        </TouchableOpacity>
                    </View>

                    {/* ---------- TAB CONTENT ---------- */}
                    <View style={styles.contentWrapper}>

                        {/* ADD ONCE */}
                        {selectedTab === 'once' && (
                            <>
                                <AppText style={styles.label}>Enter amount to add</AppText>

                                <View style={styles.inputWrapper}>
                                    <AppText weight="PoppinsSemiBold" style={styles.currencySymbol}>₹ </AppText>
                                    <TextInput
                                        keyboardType="numeric"
                                        value={selectedAmount}
                                        placeholder="0"
                                        placeholderTextColor={colors.textSecondary}
                                        onChangeText={handleManualInput}
                                        style={styles.input}
                                        maxLength={8}
                                    />
                                </View>

                                <View style={styles.amountRow}>
                                    {amounts.map((amt) => {
                                        const selected = Number(selectedAmount) === amt
                                        return (
                                            <TouchableOpacity
                                                key={amt}
                                                style={[styles.amountBtn, selected && styles.amountBtnActive]}
                                                onPress={() => setSelectedAmount(String(amt))}
                                            >
                                                <AppText style={[styles.amountBtnText, selected && styles.amountBtnTextActive]}>
                                                    ₹{amt}
                                                </AppText>
                                            </TouchableOpacity>
                                        )
                                    })}
                                </View>
                            </>
                        )}

                        {/* AUTO ADD */}
                        {selectedTab === 'auto' && (
                            <>
                                <AppText style={styles.label}>Add Automatically</AppText>

                                <AppText weight="PoppinsSemiBold" style={styles.amountTextStatic}>
                                    ₹{selectedAmount || 0}
                                </AppText>

                                <AppText style={styles.autoSub}>
                                    When Balance goes below <AppText weight="PoppinsSemiBold" style={styles.autoSubBold}>₹500</AppText>
                                </AppText>
                            </>
                        )}
                    </View>

                </LinearGradient>

            </View>

            {/* ---------- BOTTOM BAR ---------- */}
            <View style={styles.bottomBar}>

                <TouchableOpacity style={styles.paymentLeft}>
                    <View style={styles.iconPlaceholder}>
                        <AppText style={{ fontSize: fs(10), color: '#fff' }}>पे</AppText>
                    </View>
                    <View>
                        <AppText style={styles.payUsing}>
                            Pay using a  <AppText style={{ fontSize: fs(10) }}>⌄</AppText>
                        </AppText>
                        <AppText weight="PoppinsMedium" style={styles.upiText}>
                            PhonePe UPI
                        </AppText>
                    </View>
                </TouchableOpacity>

                {/* ADD MONEY BUTTON */}
                <TouchableOpacity
                    style={[styles.addMoneyBtn, !selectedAmount && { opacity: 0.6 }]}
                    onPress={handleAddMoney}
                    disabled={!selectedAmount}
                >
                    <View style={styles.addMoneyContent}>
                        <View style={styles.totalContainer}>
                            <AppText weight="PoppinsMedium" style={styles.totalText}>
                                ₹{selectedAmount || '0'}
                            </AppText>
                            <AppText style={styles.totalLabel}>
                                Total
                            </AppText>
                        </View>

                        <View style={styles.btnDivider} />

                        <AppText weight="PoppinsMedium" style={styles.addMoneyText}>
                            Add money
                        </AppText>
                    </View>
                </TouchableOpacity>
            </View>

        </MainView>
    )
}

export default Wallet

const createStyles = (colors) => StyleSheet.create({
    container: {
        flex: 1,
    },
    topCurvedSection: {
        borderBottomLeftRadius: s(30),
        borderBottomRightRadius: s(30),
        paddingHorizontal: s(20),
        paddingTop: vs(20),
        paddingBottom: vs(20),
    },
    tabWrapper: {
        flexDirection: 'row',
        backgroundColor: colors.background,
        borderRadius: s(40),
        padding: s(4),
        position: 'relative',
        shadowColor: colors.textPrimary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
    },
    tab: {
        flex: 1,
        paddingVertical: vs(12),
        alignItems: 'center',
        borderRadius: s(30),
    },
    activeTab: {
        backgroundColor: colors.primary,
    },
    tabText: {
        fontSize: fs(14),
        fontFamily: FONTS.InterMedium,
        color: colors.textSecondary,
    },
    activeTabText: {
        color: colors.background,
        fontFamily: FONTS.InterRegular,
    },
    contentWrapper: {
        marginTop: vs(30),
        alignItems: 'center',
    },
    label: {
        color: colors.textSecondary,
        fontFamily: FONTS.InterMedium,
        fontSize: fs(14),
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    currencySymbol: {
        fontSize: fs(16),
        color: colors.textPrimary,
        fontFamily: FONTS.InterSemiBold,
    },
    input: {
        fontSize: fs(16),
        color: colors.textPrimary,
        fontFamily: FONTS.InterSemiBold,
    },
    amountTextStatic: {
        fontSize: fs(28),
        color: colors.textPrimary,
        marginVertical: vs(10),
    },
    autoSub: {
        color: colors.textSecondary,
        fontSize: fs(14),
        marginTop: vs(5),
    },
    autoSubBold: {
        color: colors.textPrimary,
        fontSize: fs(14),
    },
    amountRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: s(14),
        marginTop: vs(25),
        width: '100%',
    },
    amountBtn: {
        paddingHorizontal: s(18),
        paddingVertical: vs(10),
        borderRadius: s(20),
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.card,
    },
    amountBtnActive: {
        backgroundColor: colors.primaryLight,
        borderColor: colors.primary,
    },
    amountBtnText: {
        fontSize: fs(14),
        color: colors.textPrimary,
        fontWeight: '500',
    },
    amountBtnTextActive: {
        color: colors.primary,
        fontWeight: '600',
    },
    bottomBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: colors.background,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: s(20),
        paddingTop: vs(15),
        paddingBottom: vs(30),
        borderTopWidth: 1,
        borderColor: colors.border,
    },
    paymentLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: s(10),
    },
    iconPlaceholder: {
        width: s(34),
        height: s(34),
        backgroundColor: '#6739B7',
        borderRadius: s(17),
        alignItems: 'center',
        justifyContent: 'center',
    },
    payUsing: {
        fontSize: fs(12),
        color: colors.textSecondary,
    },
    upiText: {
        fontSize: fs(15),
        color: colors.textPrimary,
    },
    addMoneyBtn: {
        backgroundColor: colors.primary,
        paddingHorizontal: s(16),
        paddingVertical: vs(12),
        borderRadius: s(10),
        minWidth: s(170),
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 6,
    },
    addMoneyContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    totalContainer: {
        alignItems: 'center',
        marginRight: s(12),
    },
    totalText: {
        color: colors.background,
        fontSize: fs(15),
        lineHeight: fs(18),
    },
    totalLabel: {
        color: 'rgba(255, 255, 255, 0.7)',
        fontSize: fs(9),
        marginTop: -vs(1),
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    btnDivider: {
        width: 1,
        height: vs(24),
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        marginRight: s(12),
    },
    addMoneyText: {
        color: colors.background,
        fontSize: fs(14),
        fontFamily: FONTS.PoppinsSemiBold,
        textTransform: 'uppercase',
        letterSpacing: 0.4,
    },
})