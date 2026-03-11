import React from 'react'
import {
    View,
    StyleSheet,
    TouchableOpacity,
    Image,
} from 'react-native'

import AppText from '../../../shared/components/ui/AppText'
import { useTheme } from '../../../shared/context/ThemeContext'
import { s, vs, RF } from '../../../shared/constant'
import { ChevronDown } from 'lucide-react-native'

const DropDownCard = ({
    title,
    description,
    icon,
    expanded,
    onPress,
}) => {

    const { colors, isDark } = useTheme()
    const styles = getStyles(colors, isDark)

    return (
        <TouchableOpacity
            activeOpacity={0.9}
            style={styles.card}
            onPress={onPress}
        >
            <View style={styles.row}>

                {/* Icon */}
                <View style={styles.iconWrapper}>
                    <Image
                        source={icon}
                        style={styles.icon}
                        resizeMode="contain"
                    />
                </View>

                {/* Text */}
                <View style={styles.content}>
                    <AppText style={styles.title}>
                        {title}
                    </AppText>

                    {expanded && (
                        <AppText style={styles.description}>
                            {description}
                        </AppText>
                    )}
                </View>

                {/* Arrow */}
                <ChevronDown
                    size={18}
                    color={colors.textSecondary}
                    style={{
                        transform: [
                            { rotate: expanded ? '180deg' : '0deg' }
                        ]
                    }}
                />
            </View>
        </TouchableOpacity>
    )
}

export default DropDownCard;

const getStyles = (colors, isDark) =>
    StyleSheet.create({

        card: {
            backgroundColor: isDark
                ? colors.surfaceElevated
                : colors.surface,
            borderRadius: s(16),
            paddingVertical: vs(16),
            paddingHorizontal: s(16),
            marginBottom: vs(14),
            elevation: isDark ? 4 : 2,
        },

        row: {
            flexDirection: 'row',
            alignItems: 'flex-start',
        },

        iconWrapper: {
            // width: s(42),
            // height: s(42),
            // borderRadius: s(12),
            // backgroundColor: '#FFF1E6',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: s(14),
        },

        icon: {
            width: s(22),
            height: s(22),
        },

        content: {
            flex: 1,
        },

        title: {
            fontSize: RF(14),
            fontWeight: '600',
            color: colors.textPrimary,
        },

        description: {
            fontSize: RF(12),
            color: colors.textSecondary,
            marginTop: vs(6),
            lineHeight: RF(18),
        },

    })

