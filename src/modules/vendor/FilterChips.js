import React, { useMemo } from 'react'
import {
    View,
    ScrollView,
    TouchableOpacity,
    StyleSheet
} from 'react-native'
import { SlidersHorizontal, ChevronDown } from 'lucide-react-native'
import AppText from '../../shared/components/ui/AppText'
import { useTheme } from '../../shared/context/ThemeContext'
import { s, vs, fs } from '../../shared/constant'


const FilterChips = ({
    filters = [],
    selectedFilter,
    onSelect,
    showIcon = false,
    onIconPress
}) => {

    const { colors } = useTheme()
    const styles = useMemo(() => getStyles(colors), [colors])

    if (!filters?.length) return null

    return (
        <View style={styles.wrapper}>

            <View style={styles.row}>

                {showIcon && (
                    <TouchableOpacity
                        activeOpacity={0.8}
                        style={styles.iconButton}
                        onPress={onIconPress}
                    >
                        <SlidersHorizontal
                            size={18}
                            color={colors.primary}
                        />
                    </TouchableOpacity>
                )}

                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.scrollContent}
                >
                    {filters.map((item) => {
                        const isSelected = selectedFilter === item

                        return (
                            <TouchableOpacity
                                key={item}
                                activeOpacity={0.8}
                                onPress={() => onSelect?.(item)}
                                style={[
                                    styles.chip,
                                    isSelected && styles.activeChip
                                ]}
                            >
                                <AppText
                                    weight="PoppinsMedium"
                                    style={[
                                        styles.chipText,
                                        isSelected && styles.activeChipText
                                    ]}
                                >
                                    {item}
                                </AppText>

                                <ChevronDown
                                    size={14}
                                    color={
                                        isSelected
                                            ? colors.primary
                                            : colors.textSecondary
                                    }
                                    style={styles.arrow}
                                />
                            </TouchableOpacity>
                        )
                    })}
                </ScrollView>

            </View>
        </View>

    )
}

export default FilterChips
const getStyles = (colors) =>
    StyleSheet.create({

        wrapper: {
            marginTop: vs(12),
        },

        row: {
            flexDirection: 'row',
            alignItems: 'center',
            paddingLeft: s(16),
        },

        iconButton: {
            height: s(40),
            width: s(40),
            borderRadius: 12,
            backgroundColor: colors.surface,
            borderWidth: 1,
            borderColor: colors.border,
            justifyContent: 'center',
            alignItems: 'center',
            marginRight: s(10),
        },

        scrollContent: {
            paddingRight: s(16),
            alignItems: 'center',
        },

        chip: {
            height: s(40),
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: s(14),
            borderRadius: 12,
            marginRight: s(10),
            backgroundColor: colors.surface,
            borderWidth: 1,
            borderColor: colors.border,
        },

        activeChip: {
            backgroundColor: colors.primaryLight,
            borderColor: colors.primary,
        },

        chipText: {
            fontSize: fs(13),
            color: colors.textSecondary,
        },

        activeChipText: {
            color: colors.primary,
        },

        arrow: {
            marginLeft: s(6),
        }

    })
