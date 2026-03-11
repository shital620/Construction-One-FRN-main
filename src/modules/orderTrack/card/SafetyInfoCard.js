import React, { useMemo } from 'react'
import {
    View,
    StyleSheet,
    TouchableOpacity,
} from 'react-native'
import AppText from '../../../shared/components/ui/AppText'
import { s, fs, vs, FONTS } from '../../../shared/constant'
import { useTheme } from '../../../shared/context/ThemeContext'
import { ShieldCheck, ChevronRight } from 'lucide-react-native'

const SafetyInfoCard = () => {

    const { colors, isDark } = useTheme()
    const styles = useMemo(() => getStyles(colors, isDark), [colors, isDark])

    return (
        <TouchableOpacity activeOpacity={0.8} style={styles.card}>

            {/* LEFT ICON */}
            <View style={styles.iconContainer}>
                <ShieldCheck size={22} color="#22C55E" />
            </View>

            {/* TEXT */}
            <AppText style={styles.text}>
                Your store is 1.1 km away. Learn about your delivery partner safety.
            </AppText>

            {/* RIGHT ARROW */}
            <ChevronRight size={18} color={colors.textSecondary} />

        </TouchableOpacity>
    )
}

export default SafetyInfoCard

const getStyles = (colors, isDark) =>
    StyleSheet.create({

        card: {
            flexDirection: 'row',
            alignItems: 'center',
            marginHorizontal: s(16),
            marginBottom: vs(20),
            marginTop: vs(20),
            paddingVertical: vs(14),
            paddingHorizontal: s(14),
            borderRadius: s(12),
            borderWidth: 1,
            borderColor: colors.border,
            backgroundColor: colors.surface,
        },

        iconContainer: {
            width: s(32),
            height: s(32),
            borderRadius: s(16),
            justifyContent: 'center',
            alignItems: 'center',
            marginRight: s(12),
        },

        text: {
            flex: 1,
            fontSize: fs(13),
            lineHeight: fs(18),
            color: colors.textPrimary,
            fontFamily: FONTS.MontserratRegular,
        },

    })