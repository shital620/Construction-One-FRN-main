import React, { useMemo } from 'react'
import { View, StyleSheet, TouchableOpacity, Image } from 'react-native'

import MainView from '../../shared/components/layout/MainView'
import CustomHeader from '../../shared/components/layout/CustomHeader'
import AppText from '../../shared/components/ui/AppText'
import { useTheme } from '../../shared/context/ThemeContext'
import { s, vs, fs } from '../../shared/constant'

import { Icon } from '../../shared/constant/images'

const WalletHome = ({ navigation }) => {

    const theme = useTheme()
    const { colors = {} } = theme || {}
    const styles = useMemo(() => createStyles(colors), [colors])

    return (
        <MainView topSafe>

            {/* HEADER */}
            <CustomHeader
                title="Wallet"
                noShadow={true}
            />


            <View style={styles.container}>

                {/* BALANCE CARD */}
                <View style={styles.balanceCard}>

                    <Image
                        source={Icon.walletOriginal}
                        style={styles.walletIcon}
                    />

                    <AppText style={styles.balanceLabel}>
                        YOUR BALANCE
                    </AppText>

                    <AppText weight="PoppinsSemiBold" style={styles.balanceAmount}>
                        ₹ 100
                    </AppText>

                    {/* INFO BOX */}
                    <View style={styles.infoBox}>
                        <AppText style={styles.infoText}>
                            Your balance is low. please add money to enjoy one click payment
                        </AppText>
                    </View>

                    {/* ADD MONEY BUTTON */}
                    <TouchableOpacity
                        style={styles.addMoneyBtn}
                        onPress={() => navigation.navigate('Wallet')}
                    >
                        <AppText weight="PoppinsSemiBold" style={styles.addMoneyText}>
                            Add Money
                        </AppText>
                    </TouchableOpacity>

                </View>

                {/* TRANSACTION HISTORY */}
                <AppText weight="PoppinsSemiBold" style={styles.historyTitle}>
                    Transaction History
                </AppText>

                <View style={styles.transactionCard}>

                    <View style={styles.transactionLeft}>
                        <Image
                            source={Icon.wallet}
                            style={styles.transactionIcon}
                        />

                        <View>
                            <AppText weight="PoppinsMedium">
                                Balance added
                            </AppText>

                            <AppText style={styles.transactionDate}>
                                7 oct, 2025
                            </AppText>
                        </View>
                    </View>

                    <AppText weight="PoppinsSemiBold" style={styles.amountAdded}>
                        +₹500
                    </AppText>

                </View>

            </View>

        </MainView>
    )
}

export default WalletHome
const createStyles = (colors) => StyleSheet.create({

    container: {
        flex: 1,
        paddingHorizontal: s(16),
        backgroundColor: colors.background
    },

    /* BALANCE CARD */

    balanceCard: {
        backgroundColor: colors.surface,
        borderRadius: s(18),
        padding: s(20),
        alignItems: 'center',
        elevation: 4,
        marginTop: vs(10)
    },

    walletIcon: {
        width: s(90),
        height: s(90),
        resizeMode: 'contain',
        marginBottom: vs(10)
    },

    balanceLabel: {
        fontSize: fs(12),
        color: colors.textSecondary,
        marginTop: vs(6)
    },

    balanceAmount: {
        fontSize: fs(24),
        color: colors.textPrimary,
        marginTop: vs(4)
    },

    /* INFO BOX */

    infoBox: {
        backgroundColor: colors.primaryLight,
        padding: s(12),
        borderRadius: s(10),
        marginTop: vs(14),
        width: '100%'
    },

    infoText: {
        textAlign: 'center',
        fontSize: fs(12),
        color: colors.textSecondary
    },

    /* ADD MONEY BUTTON */

    addMoneyBtn: {
        backgroundColor: colors.primary,
        paddingVertical: vs(12),
        borderRadius: s(10),
        marginTop: vs(16),
        width: '100%',
        alignItems: 'center'
    },

    addMoneyText: {
        color: '#fff',
        fontSize: fs(14)
    },

    /* TRANSACTION */

    historyTitle: {
        marginTop: vs(24),
        marginBottom: vs(10),
        fontSize: fs(14),
        color: colors.textPrimary
    },

    transactionCard: {
        backgroundColor: colors.surface,
        borderRadius: s(12),
        padding: s(14),
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },

    transactionLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: s(10)
    },

    transactionIcon: {
        width: s(26),
        height: s(26),
        resizeMode: 'contain'
    },

    transactionDate: {
        fontSize: fs(11),
        color: colors.textSecondary
    },

    amountAdded: {
        fontSize: fs(14),
        color: '#22C55E'
    }

})
