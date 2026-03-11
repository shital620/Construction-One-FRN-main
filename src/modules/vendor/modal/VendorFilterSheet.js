import React, {
    useMemo,
    useState,
    forwardRef,
    useCallback,
} from 'react'
import {
    View,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
} from 'react-native'
import {
    BottomSheetModal,
    BottomSheetBackdrop,
} from '@gorhom/bottom-sheet'
import {
    Sparkles,
    MapPin,
    ArrowUpDown,
    ArrowDownUp,
    Package,
    Shovel,
    Boxes,
    Ruler,
    PaintBucket,
} from 'lucide-react-native'

import AppText from '../../../shared/components/ui/AppText'
import { useTheme } from '../../../shared/context/ThemeContext'
import { s, vs, fs } from '../../../shared/constant'

/* ---------------- DATA ---------------- */

const MATERIALS = [
    { label: 'Cement', icon: Package },
    { label: 'Sand', icon: Shovel },
    { label: 'Bricks', icon: Boxes },
    { label: 'Steel Rod', icon: Ruler },
    { label: 'Paints', icon: PaintBucket },
]

/* ---------------- COMPONENT ---------------- */

const VendorFilterSheet = forwardRef(({ onApply }, ref) => {
    const { colors } = useTheme()
    const styles = useMemo(() => getStyles(colors), [colors])
    const snapPoints = useMemo(() => ['75%'], [])

    const [filters, setFilters] = useState({
        sort: 'Newest',
        price: 'Low to High',
        materials: ['Cement'],
    })

    const renderBackdrop = useCallback(
        props => (
            <BottomSheetBackdrop
                {...props}
                appearsOnIndex={0}
                disappearsOnIndex={-1}
                opacity={0.5}
            />
        ),
        []
    )

    const updateFilter = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value }))
    }

    const toggleMaterial = material => {
        setFilters(prev => ({
            ...prev,
            materials: prev.materials.includes(material)
                ? prev.materials.filter(m => m !== material)
                : [...prev.materials, material],
        }))
    }

    const clearFilters = () => {
        setFilters({
            sort: null,
            price: null,
            materials: [],
        })
    }

    const applyFilters = () => {
        onApply?.(filters)
        ref?.current?.dismiss()
    }

    return (
        <BottomSheetModal
            ref={ref}
            index={0}
            snapPoints={snapPoints}
            enablePanDownToClose
            enableDynamicSizing={false}
            backdropComponent={renderBackdrop}
            backgroundStyle={{
                backgroundColor: colors.surface,
                borderTopLeftRadius: 22,
                borderTopRightRadius: 22,
            }}
            handleIndicatorStyle={{
                backgroundColor: colors.border,
            }}
        >
            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <AppText style={styles.heading}>
                    Filters
                </AppText>

                {/* SORT */}
                <Section title="Sort by">
                    <View style={styles.row}>
                        <FilterChip
                            label="Newest"
                            IconComponent={Sparkles}
                            active={filters.sort === 'Newest'}
                            onPress={() =>
                                updateFilter('sort', 'Newest')
                            }
                        />
                        <FilterChip
                            label="Nearest"
                            IconComponent={MapPin}
                            active={filters.sort === 'Nearest'}
                            onPress={() =>
                                updateFilter('sort', 'Nearest')
                            }
                        />
                    </View>
                </Section>

                {/* PRICE */}
                <Section title="Price">
                    <View style={styles.row}>
                        <FilterChip
                            label="Low to High"
                            IconComponent={ArrowUpDown}
                            active={
                                filters.price === 'Low to High'
                            }
                            onPress={() =>
                                updateFilter(
                                    'price',
                                    'Low to High'
                                )
                            }
                        />
                        <FilterChip
                            label="High to Low"
                            IconComponent={ArrowDownUp}
                            active={
                                filters.price === 'High to Low'
                            }
                            onPress={() =>
                                updateFilter(
                                    'price',
                                    'High to Low'
                                )
                            }
                        />
                    </View>
                </Section>

                {/* MATERIALS */}
                <Section title="Filter by material">
                    <View style={styles.wrapRow}>
                        {MATERIALS.map(item => (
                            <FilterChip
                                key={item.label}
                                label={item.label}
                                IconComponent={item.icon}
                                active={filters.materials.includes(
                                    item.label
                                )}
                                onPress={() =>
                                    toggleMaterial(item.label)
                                }
                            />
                        ))}
                    </View>
                </Section>

                {/* BUTTONS */}
                <View style={styles.buttonRow}>
                    <TouchableOpacity
                        style={styles.clearBtn}
                        onPress={clearFilters}
                    >
                        <AppText style={styles.clearText}>
                            Clear all
                        </AppText>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.applyBtn}
                        onPress={applyFilters}
                    >
                        <AppText style={styles.applyText}>
                            Apply
                        </AppText>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </BottomSheetModal>
    )
})

VendorFilterSheet.displayName =
    'VendorFilterSheet'

export default VendorFilterSheet

/* ---------------- SECTION ---------------- */

const Section = ({ title, children }) => {
    const { colors } = useTheme()

    return (
        <View style={{ marginBottom: vs(20) }}>
            <AppText
                style={{
                    fontSize: fs(14),
                    fontWeight: '600',
                    marginBottom: vs(10),
                    color: colors.textPrimary,
                }}
            >
                {title}
            </AppText>
            {children}
        </View>
    )
}

/* ---------------- CHIP ---------------- */

const FilterChip = ({
    label,
    IconComponent,
    active,
    onPress,
}) => {
    const { colors } = useTheme()

    return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={onPress}
            style={[
                chipStyles.container,
                {
                    borderColor: active
                        ? colors.primary
                        : colors.border,
                    backgroundColor: active
                        ? colors.primaryLight
                        : colors.surface,
                },
            ]}
        >
            {IconComponent && (
                <IconComponent
                    size={14}
                    color={
                        active
                            ? colors.primary
                            : colors.textSecondary
                    }
                    style={{ marginRight: s(6) }}
                />
            )}

            <AppText
                style={{
                    fontSize: fs(12),
                    fontWeight: '600',
                    color: active
                        ? colors.primary
                        : colors.textPrimary,
                }}
            >
                {label}
            </AppText>
        </TouchableOpacity>
    )
}

const chipStyles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: s(14),
        paddingVertical: vs(8),
        borderRadius: 18,
        borderWidth: 1,
        marginRight: s(10),
        marginBottom: vs(10),
    },
})

/* ---------------- STYLES ---------------- */

const getStyles = colors =>
    StyleSheet.create({
        content: {
            paddingHorizontal: s(20),
            paddingVertical: vs(12),
        },

        heading: {
            fontSize: fs(18),
            fontWeight: '700',
            marginBottom: vs(24),
            color: colors.textPrimary,
        },

        row: {
            flexDirection: 'row',
        },

        wrapRow: {
            flexDirection: 'row',
            flexWrap: 'wrap',
        },

        buttonRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: vs(25),
        },

        clearBtn: {
            flex: 1,
            borderWidth: 1,
            borderColor: colors.border,
            paddingVertical: vs(13),
            borderRadius: 14,
            alignItems: 'center',
            marginRight: s(10),
            backgroundColor: colors.surface,
        },

        clearText: {
            fontSize: fs(13),
            fontWeight: '600',
            color: colors.textPrimary,
        },

        applyBtn: {
            flex: 1,
            backgroundColor: colors.primary,
            paddingVertical: vs(13),
            borderRadius: 14,
            alignItems: 'center',
        },

        applyText: {
            fontSize: fs(13),
            fontWeight: '600',
            color: '#fff',
        },
    })
