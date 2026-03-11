import React, { useMemo } from 'react'
import {
    TouchableOpacity,
    View,
    StyleSheet,
} from 'react-native'
import { ChevronRight } from 'lucide-react-native'
import AppText from '../../../shared/components/ui/AppText'
import { useTheme } from '../../../shared/context/ThemeContext'
import { s, vs, fs } from '../../../shared/constant'

const CustomInfoCard = ({
    title,
    subtitle,
    icon,
    onPress,
}) => {
    const { colors, isDark } = useTheme()

    const styles = useMemo(
        () => getStyles(colors, isDark),
        [colors, isDark]
    )

    return (
        <TouchableOpacity
            activeOpacity={0.85}
            onPress={onPress}
            style={styles.card}
        >
            {/* LEFT SIDE */}
            <View style={styles.leftSection}>

                <View style={styles.iconWrapper}>
                    {icon}
                </View>

                <View>
                    <AppText style={styles.title}>
                        {title}
                    </AppText>

                    {subtitle && (
                        <AppText style={styles.subtitle}>
                            {subtitle}
                        </AppText>
                    )}
                </View>
            </View>

            {/* RIGHT CHEVRON */}
            <ChevronRight
                size={20}
                color={colors.textSecondary}
            />
        </TouchableOpacity>
    )
}

export default CustomInfoCard

/* ---------------- STYLES ---------------- */

const getStyles = (colors, isDark) =>
    StyleSheet.create({

        card: {
            marginHorizontal: s(16),
            marginTop: vs(14),
            paddingHorizontal: s(16),
            paddingVertical: vs(16),
            borderRadius: 16,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            backgroundColor: colors.surface,

            borderWidth: isDark ? 1 : 0,
            borderColor: isDark ? colors.border : 'transparent',

            ...(!isDark && {
                shadowColor: '#000',
                shadowOpacity: 0.05,
                shadowRadius: 12,
                shadowOffset: { width: 0, height: 6 },
                elevation: 4,
            }),
        },

        leftSection: {
            flexDirection: 'row',
            alignItems: 'center',
        },

        iconWrapper: {
            width: 38,
            height: 38,
            borderRadius: 12,
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: s(12),
            backgroundColor: colors.primaryLight,
        },

        title: {
            fontSize: fs(15),
            fontWeight: '600',
            color: colors.textPrimary,
        },

        subtitle: {
            fontSize: fs(12),
            marginTop: 2,
            color: colors.textSecondary,
        },

    })
