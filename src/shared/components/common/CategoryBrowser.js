/**
 * CategoryBrowser
 * ─────────────────────────────────────────────────────────
 * A fully reusable component that renders:
 *   - Left sidebar (scrollable category list with active indicator)
 *   - Retail / Bulk toggle
 *   - Filter icon + Sort By chip (opens SortFilter bottom sheet)
 *   - 2-column product grid
 *
 * Props
 * ─────
 * sidebarCategories  Array<{ id, title, image }>     Sidebar items
 * retailProducts     Array<product>                  Products shown in Retail mode
 * bulkProducts       Array<product>                  Products shown in Bulk mode
 * filterChips        Array<string>                   Filter chip labels (default: ['Sort By','Brands','Type'])
 * onCardPress        (item, isBulk) => void          Called when a product card is pressed
 * onAddPress         (item) => void                  Called when Add+ button is pressed
 * onRfqPress         (item) => void                  Called when RFQ button is pressed (bulk)
 * initialCategoryId  string                          Which sidebar item is selected initially
 * initialIsBulk      bool                            Start in Bulk mode?  (default false)
 */

import React, { useMemo, useState } from 'react'
import {
    View,
    Text,
    Image,
    TouchableOpacity,
    FlatList,
    ScrollView,
    StyleSheet,
    Pressable,
} from 'react-native'
import { SlidersHorizontal, ChevronDown } from 'lucide-react-native'

import { useTheme } from '../../context/ThemeContext'
import { s, vs, fs, Fonts } from '../../constant'
import { Icon } from '../../constant/images'
import useCart from '../../hooks/useCart'
import AddToCartButton from './AddToCartButton'
import ViewCartBar from './ViewCartBar'

const DEFAULT_FILTER_CHIPS = ['Sort By', 'Brands', 'Type']

const CategoryBrowser = ({
    sidebarCategories = [],
    retailProducts = [],
    bulkProducts = [],
    onCardPress,
    onRfqPress,
    onSortPress,
    onCartPress,
    initialCategoryId,
    initialIsBulk = false,
}) => {
    const { colors } = useTheme()
    const styles = useMemo(() => getStyles(colors), [colors])

    const defaultCatId =
        initialCategoryId ??
        (sidebarCategories.length > 0 ? sidebarCategories[0].id : null)

    const [selectedCategory, setSelectedCategory] = useState(defaultCatId)
    const [isBulk, setIsBulk] = useState(initialIsBulk)

    const { getQty, increment, decrement, totalItems } = useCart()

    /* ── Sidebar item ── */
    const renderSidebarItem = (item) => {
        const isSelected = selectedCategory === item.id
        return (
            <TouchableOpacity
                key={item.id}
                style={[styles.sidebarItem, isSelected && styles.sidebarItemActive]}
                onPress={() => setSelectedCategory(item.id)}
                activeOpacity={0.8}
            >
                {isSelected && <View style={styles.activeIndicator} />}

                <View style={[styles.sidebarIconContainer, isSelected && styles.sidebarIconActive]}>
                    <Image source={item.image} style={styles.sidebarIcon} resizeMode="contain" />
                </View>

                <Text style={[styles.sidebarText, isSelected && styles.sidebarTextActive]}>
                    {item.title}
                </Text>
            </TouchableOpacity>
        )
    }

    /* ── Product card ── */
    const renderProductItem = ({ item }) => (
        <Pressable style={styles.card} onPress={() => onCardPress?.(item, isBulk)}>
            {/* Image */}
            <View style={styles.imageContainer}>
                <Image source={item.image} style={styles.productImage} resizeMode="contain" />
                <AddToCartButton
                    qty={getQty(item.id)}
                    onAdd={() => increment(item)}
                    onRemove={() => decrement(item.id)}
                />
            </View>

            {/* Content */}
            <View style={styles.cardContent}>
                <Text style={styles.productTitle} numberOfLines={1}>{item.title}</Text>

                {isBulk ? (
                    /* ── BULK ── */
                    <View>
                        <Text style={styles.moqText}>MOQ {item.moq}</Text>
                        <Text style={styles.sellerText}>{item.seller}</Text>

                        <View style={styles.cardBottomRow}>
                            <TouchableOpacity
                                style={styles.rfqBtn}
                                onPress={() => onRfqPress?.(item)}
                            >
                                {Icon?.rfq && (
                                    <Image
                                        source={Icon.rfq}
                                        style={{ width: s(10), height: s(10), marginRight: s(4) }}
                                        resizeMode="contain"
                                    />
                                )}
                                <Text style={styles.rfqText}>RFQ</Text>
                            </TouchableOpacity>

                            <View style={styles.saveBadgeSmall}>
                                <Text style={styles.saveTextSmall}>Save {item.save}%</Text>
                            </View>
                        </View>

                        <View style={{ marginTop: vs(4) }}>
                            <Text style={styles.bulkPrice}>₹{item.price}</Text>
                        </View>
                    </View>
                ) : (
                    /* ── RETAIL ── */
                    <View>
                        <Text style={styles.weightText}>{item.weight}</Text>
                        <View style={styles.priceRow}>
                            <Text style={styles.price}>₹{item.price}</Text>
                            <Text style={styles.oldPrice}>₹{item.oldPrice}</Text>
                            <View style={styles.saveBadgeTiny}>
                                <Text style={styles.saveTextTiny}>{item.save}% OFF</Text>
                            </View>
                        </View>
                        <Text style={styles.sellerText}>{item.seller}</Text>
                    </View>
                )}
            </View>
        </Pressable>
    )

    /* ── Main render ── */
    return (
        <View style={styles.container}>

            {/* LEFT SIDEBAR */}
            <View style={styles.sidebar}>
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.sidebarContent}
                >
                    {sidebarCategories.map((item) => (
                        <View key={item.id} style={{ width: '100%' }}>
                            {renderSidebarItem(item)}
                        </View>
                    ))}
                </ScrollView>
            </View>

            {/* RIGHT CONTENT */}
            <View style={styles.mainContent}>

                {/* 1. Retail / Bulk Toggle */}
                <View style={styles.toggleWrapper}>
                    <View style={styles.toggleContainer}>
                        <TouchableOpacity
                            style={[styles.toggleBtn, !isBulk && styles.toggleBtnActive]}
                            onPress={() => setIsBulk(false)}
                            activeOpacity={1}
                        >
                            <Text style={[styles.toggleText, !isBulk && styles.toggleTextActive]}>
                                Retail
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.toggleBtn, isBulk && styles.toggleBtnActive]}
                            onPress={() => setIsBulk(true)}
                            activeOpacity={1}
                        >
                            <Text style={[styles.toggleText, isBulk && styles.toggleTextActive]}>
                                Bulk
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* 2. Filter bar – icon + Sort By only */}
                <View style={styles.filterWrapper}>
                    <View style={styles.sortRow}>
                        <TouchableOpacity style={styles.filterIconBtn} onPress={onSortPress} activeOpacity={0.8}>
                            <SlidersHorizontal size={fs(16)} color={colors.primary} />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.filterChip} onPress={onSortPress} activeOpacity={0.8}>
                            <Text style={styles.filterText}>Sort By</Text>
                            <ChevronDown size={fs(14)} color={colors.textSecondary} />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* 3. Product grid */}
                <FlatList
                    data={isBulk ? bulkProducts : retailProducts}
                    renderItem={renderProductItem}
                    keyExtractor={(item) => item.id}
                    numColumns={2}
                    showsVerticalScrollIndicator={false}
                    columnWrapperStyle={styles.columnWrapper}
                    contentContainerStyle={styles.listContainer}
                />
            </View>

            <ViewCartBar totalItems={totalItems} onPress={onCartPress} />
        </View>
    )
}

export default CategoryBrowser

/* ─────────────────────────────────────────────
   Styles
───────────────────────────────────────────── */

const getStyles = (colors) =>
    StyleSheet.create({
        container: {
            flex: 1,
            flexDirection: 'row',
        },

        // ── Sidebar ──
        sidebar: {
            width: s(75),
            backgroundColor: colors.background,
            borderRightWidth: 1,
            borderColor: colors.border,
            elevation: 5,
        },
        sidebarContent: {
            paddingTop: vs(20),
            alignItems: 'center',
        },
        sidebarItem: {
            alignItems: 'center',
            marginBottom: vs(25),
            width: '100%',
            position: 'relative',
        },
        sidebarItemActive: {},
        activeIndicator: {
            position: 'absolute',
            right: 0,
            top: '0%',
            bottom: '14%',
            width: s(4),
            backgroundColor: colors.primary,
            borderTopLeftRadius: s(4),
            borderBottomLeftRadius: s(4),
        },
        sidebarIconContainer: {
            width: s(50),
            height: s(50),
            borderRadius: s(25),
            backgroundColor: colors.surfaceLight,
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: vs(4),
        },
        sidebarIconActive: {
            borderWidth: 1,
            borderColor: colors.primary,
        },
        sidebarIcon: {
            width: '68%',
            height: '68%',
            resizeMode: 'cover',
        },
        sidebarText: {
            fontSize: fs(10),
            fontFamily: Fonts.InterMedium,
            color: colors.textPrimary,
            textAlign: 'center',
        },
        sidebarTextActive: {
            fontFamily: Fonts.InterBold,
            color: colors.textPrimary,
        },

        // ── Main content ──
        mainContent: {
            flex: 1,
            backgroundColor: colors.background,
        },

        // ── Toggle ──
        toggleWrapper: {
            paddingHorizontal: s(16),
            paddingTop: vs(12),
            paddingBottom: vs(8),
        },
        toggleContainer: {
            flexDirection: 'row',
            height: vs(50),
            borderRadius: s(25),
            backgroundColor: colors.background,
            borderWidth: 1,
            borderColor: colors.border,
            padding: s(4),
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.08,
            shadowRadius: 4,
            elevation: 10,
        },
        toggleBtn: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: s(20),
        },
        toggleBtnActive: {
            backgroundColor: colors.primary,
        },
        toggleText: {
            fontSize: fs(13),
            fontFamily: Fonts.InterMedium,
            color: colors.textMuted,
        },
        toggleTextActive: {
            fontSize: fs(14),
            color: '#FFFFFF',
            fontFamily: Fonts.InterBold,
        },

        // ── Filter bar ──
        filterWrapper: {
            marginBottom: vs(10),
            paddingHorizontal: s(14),
        },
        sortRow: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: s(6),
        },
        filterIconBtn: {
            width: s(34),
            height: s(34),
            borderRadius: s(6),
            borderWidth: 1,
            borderColor: colors.border,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: colors.card,
        },
        filterChip: {
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: s(12),
            height: s(34),
            borderRadius: s(6),
            borderWidth: 1,
            borderColor: colors.border,
            backgroundColor: colors.card,
            gap: s(6),
        },
        filterText: {
            fontSize: fs(11),
            fontFamily: Fonts.InterRegular,
            color: colors.textPrimary,
        },

        // ── Product card ──
        listContainer: {
            paddingHorizontal: s(16),
            paddingBottom: vs(20),
        },
        columnWrapper: {
            justifyContent: 'space-between',
        },
        card: {
            width: '48%',
            backgroundColor: colors.card,
            marginBottom: vs(16),
        },
        imageContainer: {
            height: vs(110),
            width: '100%',
            backgroundColor: colors.surface,
            borderRadius: s(12),
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: vs(4),
            position: 'relative',
            overflow: 'hidden',
        },
        productImage: {
            width: '70%',
            height: '70%',
        },
        addBtnText: {},
        cardContent: {
            paddingHorizontal: s(2),
        },
        productTitle: {
            fontSize: fs(13),
            fontFamily: Fonts.InterSemiBold,
            color: colors.textPrimary,
        },

        // ── Retail ──
        weightText: {
            fontSize: fs(10),
            color: colors.textSecondary,
            marginBottom: vs(4),
        },
        priceRow: {
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: vs(4),
        },
        price: {
            fontSize: fs(12),
            fontFamily: Fonts.InterBold,
            color: colors.textPrimary,
            marginRight: s(6),
        },
        oldPrice: {
            fontSize: fs(10),
            fontFamily: Fonts.InterRegular,
            color: colors.textMuted,
            textDecorationLine: 'line-through',
            marginRight: s(6),
        },
        saveBadgeTiny: {
            backgroundColor: colors.primaryLight,
            paddingHorizontal: s(4),
            paddingVertical: vs(1),
            borderRadius: s(3),
        },
        saveTextTiny: {
            fontSize: fs(8),
            color: colors.primary,
            fontFamily: Fonts.InterBold,
        },
        sellerText: {
            fontSize: fs(10),
            color: colors.textMuted,
            marginBottom: vs(8),
        },

        // ── Bulk ──
        moqText: {
            fontSize: fs(10),
            color: colors.primary,
            fontFamily: Fonts.InterBold,
            marginBottom: vs(2),
        },
        cardBottomRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: vs(4),
        },
        bulkPrice: {
            fontSize: fs(12),
            fontFamily: Fonts.InterBold,
            color: colors.textPrimary,
        },
        rfqBtn: {
            flexDirection: 'row',
            alignItems: 'center',
            borderWidth: 1,
            borderColor: colors.primary,
            borderRadius: s(10),
            paddingHorizontal: s(10),
            paddingVertical: vs(3),
            backgroundColor: colors.card,
        },
        rfqText: {
            fontSize: fs(10),
            color: colors.primary,
            fontFamily: Fonts.InterBold,
        },
        saveBadgeSmall: {
            backgroundColor: colors.primary,
            paddingHorizontal: s(6),
            paddingVertical: vs(4),
            borderRadius: s(4),
        },
        saveTextSmall: {
            color: '#FFFFFF',
            fontSize: fs(9),
            fontFamily: Fonts.InterBold,
        },
    })
