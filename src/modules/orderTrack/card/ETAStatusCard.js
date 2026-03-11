import React, { useMemo } from 'react'
import { View, StyleSheet, Image, TouchableOpacity } from 'react-native'
import AppText from '../../../shared/components/ui/AppText'
import { s, vs, fs, FONTS } from '../../../shared/constant'
import { useTheme } from '../../../shared/context/ThemeContext'
import { MAPIMG } from '../../../shared/constant/images'
import { useNavigation } from '@react-navigation/native'

const ETAStatusCard = () => {

    const navigation = useNavigation()

    const { colors, isDark } = useTheme()
    const styles = useMemo(() => getStyles(colors, isDark), [colors, isDark])

    return (
        <View style={styles.card}>

            {/* LEFT TEXT */}
            <View style={styles.left}>
                <AppText style={styles.smallText}>
                    Picking your order
                </AppText>

                <AppText style={styles.arrivingText}>
                    Arriving in
                </AppText>

                <AppText style={styles.minutes}>
                    10 Minutes
                </AppText>
            </View>

            {/* RIGHT MAP PREVIEW */}
            <TouchableOpacity
                style={styles.mapWrapper}
                activeOpacity={0.8}
                onPress={() => navigation.navigate('DeliveryTracking')}
            >
                <Image
                    source={MAPIMG.smallImage}
                    style={styles.map}
                />
            </TouchableOpacity>

        </View>
    )
}

export default ETAStatusCard
const getStyles = (colors, isDark) =>
    StyleSheet.create({

        card: {
            marginHorizontal: s(16),
            marginTop: -vs(20),
            marginBottom: vs(55),
            backgroundColor: colors.surface,
            borderRadius: s(10),
            paddingVertical: vs(18),
            paddingHorizontal: s(18),

            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',

            shadowColor: '#000',
            shadowOpacity: isDark ? 0.3 : 0.08,
            shadowRadius: 15,
            shadowOffset: { width: 0, height: 6 },
            elevation: 8,
        },

        left: {
            flex: 1,
            paddingRight: s(12),
        },

        smallText: {
            fontSize: fs(14),
            color: colors.textSecondary,
            fontFamily: FONTS.MontserratRegular,
        },

        arrivingText: {
            fontSize: fs(22),
            fontFamily: FONTS.MontserratSemiBold,
            //marginTop: vs(4),
            color: colors.textPrimary,
        },

        minutes: {
            fontSize: fs(22),
            fontFamily: FONTS.MontserratSemiBold,
            //  marginTop: vs(1),
            color: colors.textPrimary,
        },

        mapWrapper: {
            width: s(120),
            height: s(85),
            borderRadius: s(18),
            overflow: 'hidden',
            backgroundColor: isDark ? '#1E293B' : '#F3F4F6',
        },

        map: {
            width: '100%',
            height: '100%',
            resizeMode: 'cover',
        },

    })