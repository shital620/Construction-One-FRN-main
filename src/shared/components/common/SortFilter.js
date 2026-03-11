import React, {
    useMemo,
    useState,
    useCallback,
    forwardRef,
    useRef,
} from 'react'
import {
    View,
    TouchableOpacity,
    StyleSheet,
    TextInput,
    ScrollView,
    Keyboard,
} from 'react-native'
import {
    BottomSheetModal,
    BottomSheetBackdrop,
    BottomSheetView,
} from '@gorhom/bottom-sheet'
import Ionicons from '@react-native-vector-icons/ionicons'

import AppText from '../ui/AppText'
import { useTheme } from '../../context/ThemeContext'
import { s, vs, fs, FONTS } from '../../constant'


const FILTER_CATEGORIES = [
    {
        key: 'type',
        label: 'Type',
        options: [
            'Cement',
            'Bricks',
            'Steel',
            'Sand & Aggregates',
            'Tiles & Flooring',
            'Paints & Coatings',
            'Electrical',
        ],
    },
    {
        key: 'properties',
        label: 'Properties',
        options: [
            'Waterproof',
            'Fire Resistant',
            'Eco-Friendly',
            'Heavy Duty',
            'Lightweight',
        ],
    },
    {
        key: 'brands',
        label: 'Brands',
        options: [
            'UltraTech',
            'JSW',
            'Ambuja',
            'ACC',
            'Birla',
            'Tata Steel',
        ],
    },
    {
        key: 'size',
        label: 'Size',
        options: [
            'Small (< 10 kg)',
            'Medium (10–50 kg)',
            'Large (50–200 kg)',
            'Extra Large (> 200 kg)',
        ],
    },
    {
        key: 'sortBy',
        label: 'Sort by',
        options: [
            'Price: Low to High',
            'Price: High to Low',
            'Newest First',
            'Most Popular',
            'Best Rating',
        ],
    },
]
const CheckboxItem = ({ label, checked, onToggle, colors, styles }) => (
    <TouchableOpacity
        activeOpacity={0.75}
        style={styles.checkRow}
        onPress={onToggle}
    >
        <AppText style={[styles.checkLabel, checked && styles.checkLabelActive]}>
            {label}
        </AppText>
        <View style={[styles.checkbox, checked && styles.checkboxActive]}>
            {checked && (
                <Ionicons name="checkmark" size={s(11)} color="#FFFFFF" />
            )}
        </View>
    </TouchableOpacity>
)

const SortFilter = forwardRef(({ onApply, onChange, onAnimate, onDismiss }, ref) => {
    const { colors } = useTheme()
    const styles = useMemo(() => getStyles(colors), [colors])

    const snapPoints = useMemo(() => ['70%'], ['80%'])

    // Active left-sidebar category
    const [activeCategory, setActiveCategory] = useState(
        FILTER_CATEGORIES[0].key
    )

    // Selected options per category: { type: Set, properties: Set, ... }
    const [selected, setSelected] = useState(() =>
        Object.fromEntries(FILTER_CATEGORIES.map(c => [c.key, new Set()]))
    )

    // Search text
    const [search, setSearch] = useState('')

    /* ── Helpers ── */

    const activeCategoryData = useMemo(
        () => FILTER_CATEGORIES.find(c => c.key === activeCategory),
        [activeCategory]
    )

    const filteredOptions = useMemo(() => {
        if (!search.trim()) return activeCategoryData?.options ?? []
        const lower = search.toLowerCase()
        return (activeCategoryData?.options ?? []).filter(o =>
            o.toLowerCase().includes(lower)
        )
    }, [search, activeCategoryData])

    const toggleOption = useCallback(
        (catKey, option) => {
            setSelected(prev => {
                const next = { ...prev }
                const s = new Set(prev[catKey])
                s.has(option) ? s.delete(option) : s.add(option)
                next[catKey] = s
                return next
            })
        },
        []
    )

    const clearAll = () => {
        setSelected(
            Object.fromEntries(FILTER_CATEGORIES.map(c => [c.key, new Set()]))
        )
        setSearch('')
    }

    const applyFilters = () => {
        const result = Object.fromEntries(
            Object.entries(selected).map(([k, v]) => [k, [...v]])
        )
        onApply?.(result)
        ref?.current?.dismiss()
    }

    const totalSelected = useMemo(
        () =>
            Object.values(selected).reduce(
                (acc, s) => acc + s.size,
                0
            ),
        [selected]
    )

    const renderBackdrop = useCallback(
        props => (
            <BottomSheetBackdrop
                {...props}
                appearsOnIndex={0}
                disappearsOnIndex={-1}
                opacity={0.45}
            />
        ),
        []
    )

    /* ── Render ── */

    return (
        <BottomSheetModal
            ref={ref}
            index={0}
            snapPoints={snapPoints}
            enablePanDownToClose
            enableDynamicSizing={false}
            backdropComponent={renderBackdrop}
            backgroundStyle={styles.sheetBg}
            handleIndicatorStyle={styles.handle}
            onChange={onChange}
            onAnimate={onAnimate}
            onDismiss={() => {
                onDismiss?.();
                setSearch(''); // Clear search on close
            }}
        >
            <BottomSheetView style={styles.sheetContent}>

                {/* Header */}
                <View style={styles.header}>
                    <AppText style={styles.headerTitle}>Filters</AppText>
                </View>

                {/* Search bar */}
                <View style={styles.searchBar}>
                    <Ionicons
                        name="search-outline"
                        size={s(16)}
                        color={colors.textSecondary}
                        style={{ marginRight: s(8) }}
                    />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search across filters..."
                        placeholderTextColor={colors.textSecondary}
                        value={search}
                        onChangeText={setSearch}
                        returnKeyType="search"
                        onSubmitEditing={() => Keyboard.dismiss()}
                    />
                    {search.length > 0 && (
                        <TouchableOpacity onPress={() => setSearch('')}>
                            <Ionicons
                                name="close-circle"
                                size={s(17)}
                                color={colors.textSecondary}
                            />
                        </TouchableOpacity>
                    )}
                    <View style={styles.searchDivider} />
                    <Ionicons
                        name="mic-outline"
                        size={s(18)}
                        color={colors.textSecondary}
                    />
                </View>

                {/* Two-panel filter area */}
                <View style={styles.panelContainer}>

                    {/* Left – category sidebar */}
                    <View style={styles.sidebar}>
                        <ScrollView showsVerticalScrollIndicator={false}>
                            {FILTER_CATEGORIES.map(cat => {
                                const isActive = cat.key === activeCategory
                                const count = selected[cat.key]?.size ?? 0
                                return (
                                    <TouchableOpacity
                                        key={cat.key}
                                        activeOpacity={0.75}
                                        style={[
                                            styles.sidebarItem,
                                            isActive && styles.sidebarItemActive,
                                        ]}
                                        onPress={() => {
                                            setActiveCategory(cat.key)
                                            setSearch('')
                                        }}
                                    >
                                        {isActive && (
                                            <View style={styles.activeBar} />
                                        )}
                                        <AppText
                                            style={[
                                                styles.sidebarText,
                                                isActive && styles.sidebarTextActive,
                                            ]}
                                        >
                                            {cat.label}
                                        </AppText>
                                        {count > 0 && (
                                            <View style={styles.countDot}>
                                                <AppText style={styles.countText}>
                                                    {count}
                                                </AppText>
                                            </View>
                                        )}
                                    </TouchableOpacity>
                                )
                            })}
                        </ScrollView>
                    </View>

                    {/* Vertical divider */}
                    <View style={styles.verticalDivider} />

                    {/* Right – options list */}
                    <View style={styles.optionsPanel}>
                        <ScrollView showsVerticalScrollIndicator={false}>
                            {filteredOptions.length === 0 ? (
                                <AppText style={styles.noResult}>
                                    No results found
                                </AppText>
                            ) : (
                                filteredOptions.map(option => (
                                    <CheckboxItem
                                        key={option}
                                        label={option}
                                        checked={
                                            selected[activeCategory]?.has(option) ??
                                            false
                                        }
                                        onToggle={() =>
                                            toggleOption(activeCategory, option)
                                        }
                                        colors={colors}
                                        styles={styles}
                                    />
                                ))
                            )}
                        </ScrollView>
                    </View>
                </View>

                {/* Action buttons */}
                <View style={styles.footer}>
                    <TouchableOpacity
                        style={styles.clearBtn}
                        onPress={clearAll}
                        activeOpacity={0.8}
                    >
                        <AppText style={styles.clearText}>Clear all</AppText>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.applyBtn}
                        onPress={applyFilters}
                        activeOpacity={0.85}
                    >
                        <AppText style={styles.applyText}>Apply</AppText>
                    </TouchableOpacity>
                </View>

            </BottomSheetView>
        </BottomSheetModal>
    )
})

SortFilter.displayName = 'SortFilter'

export default SortFilter
const getStyles = colors => StyleSheet.create({
    sheetBg: {
        backgroundColor: colors.surface,
        borderTopLeftRadius: s(24),
        borderTopRightRadius: s(24),
    },
    handle: {
        backgroundColor: colors.border,
        width: s(36),
    },
    sheetContent: {
        flex: 1,
        paddingBottom: vs(16),
    },

    /* Header */
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: s(20),
        paddingTop: vs(4),
        paddingBottom: vs(14),
    },
    headerTitle: {
        fontSize: fs(18),
        fontFamily: FONTS.InterSemiBold,
        color: colors.textPrimary,
    },
    /* Search */
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: s(16),
        marginBottom: vs(12),
        backgroundColor: colors.background,
        borderRadius: s(12),
        paddingHorizontal: s(14),
        paddingVertical: vs(12),
        borderWidth: 1,
        borderColor: colors.border,
    },
    searchInput: {
        flex: 1,
        fontSize: fs(13),
        fontFamily: FONTS.PoppinsRegular,
        color: colors.textPrimary,
        padding: 0,
    },
    searchDivider: {
        width: 1,
        height: vs(18),
        backgroundColor: colors.border,
        marginHorizontal: s(10),
    },

    /* Two-panel */
    panelContainer: {
        flex: 1,
        flexDirection: 'row',
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: s(12),
        marginHorizontal: s(16),
        overflow: 'hidden',
        backgroundColor: colors.surface,
    },

    sidebar: {
        width: s(100),
        backgroundColor: colors.background,
    },
    sidebarItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: vs(14),
        paddingHorizontal: s(12),
        position: 'relative',
    },
    sidebarItemActive: {
        backgroundColor: colors.surface,
    },
    activeBar: {
        position: 'absolute',
        right: 0,
        top: vs(8),
        bottom: vs(8),
        width: s(3),
        borderTopLeftRadius: s(4),
        borderBottomLeftRadius: s(4),
        backgroundColor: colors.primary,
    },
    sidebarText: {
        flex: 1,
        fontSize: fs(12),
        fontFamily: FONTS.PoppinsMedium,
        color: colors.textSecondary,
    },
    sidebarTextActive: {
        fontFamily: FONTS.PoppinsSemiBold,
        color: colors.textPrimary,
    },
    countDot: {
        backgroundColor: colors.primary,
        borderRadius: s(8),
        minWidth: s(18),
        height: s(18),
        paddingHorizontal: s(4),
        alignItems: 'center',
        justifyContent: 'center',
    },
    countText: {
        fontSize: fs(9),
        fontFamily: FONTS.PoppinsSemiBold,
        color: '#FFFFFF',
        textAlign: 'center',
        lineHeight: s(18),
    },

    verticalDivider: {
        width: 1,
        backgroundColor: colors.border,
    },

    /* Options panel */
    optionsPanel: {
        flex: 1,
        paddingHorizontal: s(4),
    },
    checkRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: vs(11),
        paddingHorizontal: s(12),
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: colors.border,
    },
    checkLabel: {
        flex: 1,
        fontSize: fs(12.5),
        fontFamily: FONTS.PoppinsRegular,
        color: colors.textPrimary,
        marginRight: s(8),
    },
    checkLabelActive: {
        fontFamily: FONTS.PoppinsSemiBold,
        color: colors.textPrimary,
    },
    checkbox: {
        width: s(18),
        height: s(18),
        borderRadius: s(4),
        borderWidth: 1.5,
        borderColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'transparent',
    },
    checkboxActive: {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
    },
    noResult: {
        fontSize: fs(12),
        color: colors.textSecondary,
        textAlign: 'center',
        marginTop: vs(24),
    },

    /* Footer */
    footer: {
        flexDirection: 'row',
        paddingHorizontal: s(16),
        paddingTop: vs(14),
        gap: s(12),
    },
    clearBtn: {
        flex: 1,
        borderWidth: 1.2,
        borderColor: colors.border,
        paddingVertical: vs(13),
        borderRadius: s(12),
        alignItems: 'center',
        backgroundColor: colors.surface,
    },
    clearText: {
        fontSize: fs(13),
        fontFamily: FONTS.PoppinsSemiBold,
        color: colors.textPrimary,
    },
    applyBtn: {
        flex: 1,
        backgroundColor: colors.primary,
        paddingVertical: vs(13),
        borderRadius: s(12),
        alignItems: 'center',
    },
    applyText: {
        fontSize: fs(13),
        fontFamily: FONTS.PoppinsSemiBold,
        color: '#FFFFFF',
    },
})
