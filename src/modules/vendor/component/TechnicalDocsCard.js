import React, { useMemo } from 'react'
import {
    TouchableOpacity,
    View,
    StyleSheet,
} from 'react-native'
import { ChevronDown, FileText } from 'lucide-react-native'
import AppText from '../../../shared/components/ui/AppText'
import { useTheme } from '../../../shared/context/ThemeContext'
import { s, vs, fs } from '../../../shared/constant'

const TechnicalDocsCard = ({ onPress }) => {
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
            {/* LEFT SECTION */}
            <View style={styles.leftSection}>

                <View style={styles.iconWrapper}>
                    <FileText
                        size={18}
                        color={colors.primary}
                    />
                </View>

                <AppText style={styles.title}>
                    Technical Documents
                </AppText>

            </View>

            {/* RIGHT ICON */}
            <ChevronDown
                size={20}
                color={colors.textSecondary}
            />
        </TouchableOpacity>
    )
}

export default TechnicalDocsCard

/* ---------------- STYLES ---------------- */

const getStyles = (colors, isDark) =>
    StyleSheet.create({

        card: {
            marginHorizontal: s(16),
            marginTop: vs(20),
            marginBottom: vs(20),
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
                shadowOpacity: 0.06,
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
            width: 40,
            height: 40,
            borderRadius: 12,
            backgroundColor: colors.primaryLight,
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: s(12),
        },

        title: {
            fontSize: fs(15),
            fontWeight: '600',
            color: colors.textPrimary,
        },

    })
