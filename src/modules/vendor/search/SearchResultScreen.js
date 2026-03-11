import React, { useMemo, useState } from 'react'
import {
    View,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    FlatList,
    ScrollView,
} from 'react-native'
import {
    Search,
    Mic,
    SlidersHorizontal,
    ChevronDown,
    ArrowUpDown,
    ListFilter
} from 'lucide-react-native'

import MainView from '../../../shared/components/layout/MainView'
import CustomHeader from '../../../shared/components/layout/CustomHeader'
import AppText from '../../../shared/components/ui/AppText'
import ProductCard from '../../vendor/ProductGrid/ProductCard'

import { useTheme } from '../../../shared/context/ThemeContext'
import { s, vs, fs } from '../../../shared/constant'
import SearchBar from '../../../shared/components/home/SearchBar'
import { useNavigation } from '@react-navigation/native'

const PRODUCTS = Array.from({ length: 8 })

const FILTERS = ['Sort By', 'Brands', 'Type', 'Size']

const SearchResultScreen = () => {
    const { colors } = useTheme()
    const styles = useMemo(() => getStyles(colors), [colors])

    const [orderType, setOrderType] = useState('Bulk')
    const navigation = useNavigation()

    const onImageSelected = (image) => {
        if (image) {
            navigation.navigate('Search', { visualSearchImage: image.uri });
        }
    }

    const renderProduct = () => (
        <ProductCard orderType={orderType} />
    )

    return (
        <MainView topSafe>

            {/* Header */}
            <CustomHeader title="Search" transparent />

            {/* Search Bar */}
            {/* <View style={styles.searchBar}>
                <Search size={18} color={colors.textSecondary} />

                <TextInput
                    placeholder="Cement Product"
                    placeholderTextColor={colors.textMuted}
                    style={styles.input}
                />

                <Mic size={18} color={colors.textSecondary} />

                <TouchableOpacity>
                    <ListFilter
                        size={18}
                        color={colors.textPrimary}
                    />
                </TouchableOpacity>
            </View> */}
            <SearchBar
                onPressCamera={() => navigation.replace('VisualSearchCamera', { from: 'Search' })}
            />

            {/* Toggle */}
            <View style={styles.toggleWrapper}>
                {['Retail', 'Bulk'].map(type => {
                    const active = orderType === type
                    return (
                        <TouchableOpacity
                            key={type}
                            style={[
                                styles.toggleBtn,
                                active && styles.activeToggle
                            ]}
                            onPress={() => setOrderType(type)}
                        >
                            <AppText
                                style={{
                                    color: active ? '#fff' : colors.textSecondary
                                }}
                            >
                                {type}
                            </AppText>
                        </TouchableOpacity>
                    )
                })}
            </View>

            {/* Filter Row */}
            <View style={styles.filterContainer}>

                {/* Sort Icon */}
                <TouchableOpacity style={styles.sortIcon}>
                    <ArrowUpDown size={18} color="#F97316" />
                </TouchableOpacity>

                {/* Horizontal Filters */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.filterRow}
                >
                    {FILTERS.map(item => (
                        <TouchableOpacity
                            key={item}
                            style={styles.filterChip}
                        >
                            <AppText style={styles.filterText}>
                                {item}
                            </AppText>
                            <ChevronDown
                                size={14}
                                color={colors.textSecondary}
                            />
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            {/* Product Grid */}
            <FlatList
                data={PRODUCTS}
                numColumns={2}
                keyExtractor={(_, i) => i.toString()}
                contentContainerStyle={styles.listContainer}
                columnWrapperStyle={styles.columnWrapper}
                showsVerticalScrollIndicator={false}
                renderItem={renderProduct}
            />

        </MainView>
    )
}

export default SearchResultScreen
const getStyles = (colors) =>
    StyleSheet.create({

        /* SEARCH BAR */

        // searchBar: {
        //     flexDirection: 'row',
        //     alignItems: 'center',
        //     marginHorizontal: s(16),
        //     paddingHorizontal: s(12),
        //     paddingVertical: vs(10),
        //     borderRadius: s(14),
        //     borderWidth: 1,
        //     borderColor: colors.border,
        //     backgroundColor: colors.surface,
        //     gap: s(8),
        // },

        // input: {
        //     flex: 1,
        //     fontSize: fs(13),
        //     color: colors.textPrimary,
        // },

        /* TOGGLE */

        toggleWrapper: {
            flexDirection: 'row',
            margin: s(16),
            backgroundColor: '#F2F2F2',
            borderRadius: 30,
            padding: 4,
        },

        toggleBtn: {
            flex: 1,
            alignItems: 'center',
            paddingVertical: vs(8),
            borderRadius: 30,
        },

        activeToggle: {
            backgroundColor: colors.primary,
        },

        /* FILTER SECTION */

        filterContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: s(16),
            marginBottom: vs(12),
        },

        sortIcon: {
            width: 36,
            height: 36,
            borderRadius: 10,
            backgroundColor: '#FFF4EB',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: s(10),
        },

        filterRow: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: s(10),
        },

        filterChip: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 4,
            borderWidth: 1,
            borderColor: colors.border,
            paddingHorizontal: s(12),
            paddingVertical: vs(6),
            borderRadius: 20,
            backgroundColor: colors.surface,
        },

        filterText: {
            fontSize: fs(12),
            color: colors.textPrimary,
        },

        /* PRODUCT GRID */

        listContainer: {
            paddingHorizontal: s(16),
            paddingBottom: vs(30),
        },

        columnWrapper: {
            justifyContent: 'space-between',
            marginBottom: vs(10),
        },

    })
