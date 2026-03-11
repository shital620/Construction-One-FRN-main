import React, { useCallback } from 'react'
import {
    View,
    TouchableOpacity,
    StyleSheet,
    Image,
    FlatList
} from 'react-native'
import AppText from '../../../shared/components/ui/AppText'
import { s, vs, RF } from '../../../shared/constant'
import { useTheme } from '../../../shared/context/ThemeContext'
import { ChevronRight } from 'lucide-react-native'
import { vendor } from '../../../shared/constant/images'
import FilterChips from '../FilterChips'

/* ---------------- DATA ---------------- */

const categories = [
    { id: '1', title: 'Cement & Concrete', icon: vendor.cementIcon },
    { id: '2', title: 'Steel & Metals', icon: vendor.steel },
    { id: '3', title: 'Bricks & Blocks', icon: vendor.bricks },
    { id: '4', title: 'Sand & Aggregation', icon: vendor.sand },
    { id: '5', title: 'Tiles & Flooring', icon: vendor.tiles },
    { id: '6', title: 'Plumbing', icon: vendor.plumbing },
    { id: '7', title: 'Electrical', icon: vendor.electricity },
    { id: '8', title: 'Paints & Chemicals', icon: vendor.paints },
    { id: '9', title: 'Tools & Safety', icon: vendor.toolSafety },
]

const CATEGORY_LIST_FILTERS = {
    showIcon: false,
    // filters: ['Brand', 'Price', 'In Stock', 'BIS', 'Bulk Available']
}

/* ---------------- COMPONENT ---------------- */

const CategoryList = ({ onSelect }) => {

    const { colors, isDark } = useTheme()
    const styles = getStyles(colors, isDark)

    const renderItem = useCallback(({ item }) => (
        <TouchableOpacity
            style={styles.card}
            activeOpacity={0.85}
            onPress={() => onSelect?.(item.title)}
        >
            <View style={styles.left}>
                <Image
                    source={item.icon}
                    style={styles.icon}
                    resizeMode="contain"
                />
                <AppText style={styles.text}>
                    {item.title}
                </AppText>
            </View>

            <ChevronRight
                size={18}
                color={colors.textSecondary}
            />
        </TouchableOpacity>
    ), [colors.textSecondary, onSelect])

    const keyExtractor = useCallback((item) => item.id, [])

    const ListHeader = () => (
        <>
            {/* <FilterChips
                filters={CATEGORY_LIST_FILTERS.filters}
                showIcon={CATEGORY_LIST_FILTERS.showIcon}
            /> */}

            <AppText style={styles.title}>
                Available Categories
            </AppText>
        </>
    )

    return (
        <FlatList
            data={categories}
            keyExtractor={keyExtractor}
            renderItem={renderItem}
            ListHeaderComponent={ListHeader}
            contentContainerStyle={styles.container}
            showsVerticalScrollIndicator={false}
            scrollEnabled={false}
        />
    )
}

export default CategoryList

/* ---------------- STYLES ---------------- */

const getStyles = (colors, isDark) =>
    StyleSheet.create({
        container: {
            paddingHorizontal: s(16),
            paddingTop: vs(10),
            paddingBottom: vs(20),
        },
        title: {
            fontSize: RF(16),
            fontWeight: '700',
            marginBottom: vs(14),
            marginTop: vs(14),
            color: colors.textPrimary,
        },
        card: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingVertical: vs(14),
            paddingHorizontal: s(16),
            borderRadius: 16,
            backgroundColor: isDark
                ? colors.surfaceElevated
                : colors.surface,
            marginBottom: vs(12),
            elevation: isDark ? 4 : 2,
        },
        left: {
            flexDirection: 'row',
            alignItems: 'center',
        },
        icon: {
            width: s(22),
            height: s(22),
            marginRight: s(14),
        },
        text: {
            fontSize: RF(14),
            fontWeight: '500',
            color: colors.textPrimary,
        },
    })
