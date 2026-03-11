import React, { useState } from 'react'
import { View, TouchableOpacity, StyleSheet } from 'react-native'
import AppText from '../../../shared/components/ui/AppText'
import { s, vs } from '../../../shared/constant'
import { useTheme } from '../../../shared/context/ThemeContext'
import ProductGrid from '../ProductGrid/ProductGrid'
import FilterChips from '../FilterChips'
import { ArrowLeft } from 'lucide-react-native'

const CategoryProducts = ({
    category,
    onBack,
    orderType
}) => {

    const { colors } = useTheme()
    const styles = getStyles(colors)

    const [showSortOptions, setShowSortOptions] = useState(false)
    const [selectedSort, setSelectedSort] = useState(null)

    const CATEGORY_PRODUCT_FILTERS = {
        showIcon: true,
        filters: ['Sort By']  //'Brands', 'Type', 'Size'
    }
    return (
        <View style={styles.container}>
            <FilterChips
                filters={CATEGORY_PRODUCT_FILTERS.filters}
                showIcon
                onSelect={(value) => {
                    if (value === 'Sort By') {
                        setShowSortOptions(prev => !prev)
                    }
                }}
            />

            {showSortOptions && (
                <View style={styles.dropdownWrapper}>
                    <View style={styles.dropdown}>
                        {['Brands', 'Type', 'Size', 'Price'].map(option => (
                            <TouchableOpacity
                                key={option}
                                style={styles.dropdownItem}
                                activeOpacity={0.7}
                                onPress={() => {
                                    setSelectedSort(option)
                                    setShowSortOptions(false)
                                }}
                            >
                                <AppText
                                    style={[
                                        styles.dropdownText,
                                        selectedSort === option && styles.activeDropdownText
                                    ]}
                                >
                                    {option}
                                </AppText>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            )}

            <TouchableOpacity
                onPress={onBack}
                style={styles.backBtn}
                activeOpacity={0.85}
            >
                <ArrowLeft
                    size={16}
                    color={colors.primary}
                    style={styles.backIcon}
                />
                <AppText style={styles.backText}>
                    Back to Categories
                </AppText>
            </TouchableOpacity>

            <AppText style={styles.heading}>
                {category}
            </AppText>


            <ProductGrid orderType={orderType} />
        </View>

    )
}

export default CategoryProducts

const getStyles = (colors) =>
    StyleSheet.create({
        container: {
            marginTop: vs(10),
        },
        backBtn: {
            flexDirection: 'row',
            alignItems: 'center',
            alignSelf: 'flex-start',
            marginHorizontal: s(16),
            marginVertical: vs(12),
            paddingHorizontal: s(16),
            paddingVertical: vs(10),
            borderRadius: 30,
            backgroundColor: colors.surfaceElevated || colors.surface,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 3 },
            shadowOpacity: 0.1,
            shadowRadius: 6,
            elevation: 1, // Android shadow
        },

        backIcon: {
            marginRight: s(8),
        },

        backText: {
            color: colors.primary,
            fontWeight: '600',
            fontSize: 14,
        },
        heading: {
            paddingHorizontal: s(16),
            marginBottom: vs(10),
            marginTop: vs(10),
            fontWeight: '700',
        },
        dropdownWrapper: {
            paddingHorizontal: s(5),
            marginTop: vs(4),
            marginBottom: vs(12),
            marginLeft: s(55)
        },

        dropdown: {
            backgroundColor: colors.surfaceElevated || colors.surface,
            borderRadius: 14,
            paddingVertical: vs(2),
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.15,
            shadowRadius: 8,
            elevation: 6,
            width: s(100)
        },

        dropdownItem: {
            paddingVertical: vs(12),
            paddingHorizontal: s(16),
        },

        dropdownText: {
            fontSize: 14,
            color: colors.textPrimary,
        },

        activeDropdownText: {
            color: colors.primary,
            fontWeight: '600',
        },
    })
