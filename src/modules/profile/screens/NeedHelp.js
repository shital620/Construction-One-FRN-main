import React, { useMemo } from 'react'
import { View, StyleSheet, TouchableOpacity } from 'react-native'
import Ionicons from '@react-native-vector-icons/ionicons'

import MainView from '../../../shared/components/layout/MainView'
import CustomHeader from '../../../shared/components/layout/CustomHeader'
import AppText from '../../../shared/components/ui/AppText'
import { useTheme } from '../../../shared/context/ThemeContext'
import { s, vs, fs, FONTS } from '../../../shared/constant'

const contacts = [
    {
        id: 'toll',
        icon: 'headset',
        label: 'Toll Free Number',
        value: '80000000',
    },
    {
        id: 'email',
        icon: 'at-circle-outline',
        label: 'Email',
        value: 'info@homein.ae',
    },
    {
        id: 'call',
        icon: 'call',
        label: 'Call Us',
        value: '+971 50 00 0000',
    },
]

const NeedHelp = () => {
    const { colors } = useTheme()
    const styles = useMemo(() => getStyles(colors), [colors])

    return (
        <MainView topSafe bottomSafe>
            <CustomHeader title="Need Help?" />

            <View style={styles.container}>

                {/* Hero text */}
                <AppText style={styles.heading}>
                    Ask us anything.
                </AppText>
                <AppText style={styles.subHeading}>
                    We will answer your questions and help you find exactly what you need.
                </AppText>

                {/* Contact rows */}
                <View style={styles.contactList}>
                    {contacts.map((item) => (
                        <TouchableOpacity key={item.id} style={styles.contactRow} activeOpacity={0.7}>
                            <Ionicons
                                name={item.icon}
                                size={s(20)}
                                color={colors.primary}
                                style={styles.icon}
                            />
                            <View style={styles.contactText}>
                                <AppText style={styles.contactLabel}>{item.label}</AppText>
                                <AppText style={styles.contactValue}>
                                    {item.value}
                                </AppText>
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>
        </MainView>
    )
}

export default NeedHelp

const getStyles = (colors) => StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: s(20),
        paddingTop: vs(24),
    },
    heading: {
        fontSize: fs(20),
        color: colors.textPrimary,
        fontFamily: FONTS.InterSemiBold,

    },
    subHeading: {
        fontSize: fs(14),
        color: colors.textSecondary,
        lineHeight: fs(22),
        marginBottom: vs(34),
    },
    contactList: {
        gap: vs(20),
    },
    contactRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: s(14),
    },
    contactText: {
        flex: 1,
    },
    contactLabel: {
        fontSize: fs(14),
        color: colors.primary,
        marginBottom: vs(2),
    },
    contactValue: {
        fontSize: fs(15),
        fontFamily: FONTS.InterMedium,
        color: colors.textPrimary,
    },
})