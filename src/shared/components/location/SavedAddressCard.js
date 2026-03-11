import React, { useMemo } from 'react'
import {
    View,
    TouchableOpacity,
    StyleSheet,
} from 'react-native'
import { Phone, Trash2, Pencil } from 'lucide-react-native'

import AppText from '../../../shared/components/ui/AppText'
import { useTheme } from '../../../shared/context/ThemeContext'
import { s, vs, fs, FONTS } from '../../../shared/constant'

const SavedAddressCard = ({
    name,
    address,
    phone,
    selected,
    onSelect,
    onEdit,
    onDelete,
}) => {

    const { colors } = useTheme()
    const styles = useMemo(() => getStyles(colors), [colors])
    return (
        <TouchableOpacity
            activeOpacity={0.9}
            style={styles.card}
            onPress={onSelect}
        >
            {/* Top Row */}
            <View style={styles.topRow}>
                <View style={{ flex: 1 }}>
                    <AppText style={styles.name}>
                        {name}
                    </AppText>
                    <AppText style={styles.address}>
                        {address}
                    </AppText>
                </View>

                {/* Radio Indicator */}
                <View
                    style={[
                        styles.radio,
                        {
                            backgroundColor: selected
                                ? colors.primary
                                : colors.border,
                        },
                    ]}
                />
            </View>

            {/* Phone Row */}
            <View style={styles.bottomRow}>
                <View style={styles.phoneRow}>
                    <Phone size={14} color={colors.textSecondary} />
                    <AppText style={styles.phoneText}>
                        {phone}
                    </AppText>
                </View>

                <View style={styles.iconRow}>
                    <TouchableOpacity onPress={onDelete}>
                        <Trash2 size={16} color={colors.textSecondary} />
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={onEdit}
                        style={{ marginLeft: s(14) }}
                    >
                        <Pencil size={16} color={colors.textSecondary} />
                    </TouchableOpacity>
                </View>
            </View>
        </TouchableOpacity>
    )
}

export default SavedAddressCard

const getStyles = colors =>
    StyleSheet.create({
        card: {
            backgroundColor: colors.surface,
            borderRadius: 16,
            padding: s(16),
            marginBottom: vs(14),
            elevation: 3,
            shadowColor: '#000',
            shadowOpacity: 0.08,
            shadowRadius: 8,
        },

        topRow: {
            flexDirection: 'row',
            alignItems: 'center',
        },

        name: {
            fontSize: fs(14),
            fontFamily: FONTS.MontserratSemiBold,
            marginBottom: vs(4),
            color: colors.textPrimary,
        },

        address: {
            fontSize: fs(12),
            color: colors.textSecondary,
        },

        radio: {
            width: 14,
            height: 14,
            borderRadius: 7,
        },

        bottomRow: {
            marginTop: vs(12),
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
        },

        phoneRow: {
            flexDirection: 'row',
            alignItems: 'center',
        },

        phoneText: {
            marginLeft: s(6),
            fontSize: fs(12),
            color: colors.textPrimary,
        },

        iconRow: {
            flexDirection: 'row',
            alignItems: 'center',
        },
    })