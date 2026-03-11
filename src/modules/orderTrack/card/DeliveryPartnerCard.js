import React, { useMemo } from 'react'
import {
    View,
    StyleSheet,
    Image,
    TouchableOpacity,
} from 'react-native'
import { PhoneCall } from 'lucide-react-native'
import AppText from '../../../shared/components/ui/AppText'
import { s, vs, fs, FONTS } from '../../../shared/constant'
import { useTheme } from '../../../shared/context/ThemeContext'

const DeliveryPartnerCard = ({
    name = "Ashok",
    message = "I have reached the store, will pick up your order soon.",
    avatar,
    onCallPress,
}) => {

    const { colors, isDark } = useTheme()
    const styles = useMemo(() => getStyles(colors, isDark), [colors, isDark])

    return (
        <View style={styles.card}>

            {/* TOP ROW */}
            <View style={styles.row}>

                <Image
                    source={avatar}
                    style={styles.avatar}
                />

                <AppText style={styles.name}>
                    I'm {name}, Your Delivery Partner
                </AppText>

                <TouchableOpacity
                    style={styles.callBtn}
                    activeOpacity={0.7}
                    onPress={onCallPress}
                >
                    <PhoneCall size={18} color="#16A34A" />
                </TouchableOpacity>

            </View>

            {/* STATUS MESSAGE */}
            <View style={styles.message}>
                <AppText style={styles.messageText}>
                    {message}
                </AppText>
            </View>

        </View>
    )
}

export default DeliveryPartnerCard

const getStyles = (colors, isDark) =>
    StyleSheet.create({

        card: {
            marginHorizontal: s(16),
            marginTop: -vs(35),
            backgroundColor: colors.surface,
            borderRadius: s(10),
            padding: s(16),
            borderWidth: 1,
            borderColor: colors.border,

            shadowColor: '#000',
            shadowOpacity: isDark ? 0.4 : 0.08,
            shadowRadius: 12,
            shadowOffset: { width: 0, height: 4 },
            elevation: 6,
        },

        row: {
            flexDirection: 'row',
            alignItems: 'center',
        },

        avatar: {
            width: s(48),
            height: s(48),
            borderRadius: s(24),
            marginRight: s(12),
        },

        name: {
            flex: 1,
            fontSize: fs(15),
            fontFamily: FONTS.MontserratSemiBold,
            color: colors.textPrimary,
        },

        callBtn: {
            width: s(36),
            height: s(36),
            borderRadius: s(18),
            backgroundColor: isDark ? '#064E3B' : '#ECFDF5',
            justifyContent: 'center',
            alignItems: 'center',
        },

        message: {
            marginTop: vs(14),
            backgroundColor: isDark ? '#065F46' : '#D1FAE5',
            paddingVertical: vs(10),
            paddingHorizontal: s(12),
            borderRadius: s(12),
        },

        messageText: {
            fontSize: fs(12),
            textAlign: 'center',
            lineHeight: fs(18),
            color: isDark ? '#A7F3D0' : '#065F46',
            fontFamily: FONTS.MontserratRegular,
        },

    })