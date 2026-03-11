import React, { useMemo, useRef, useState } from 'react'
import { ScrollView, StyleSheet, View } from 'react-native'

import MainView from '../../shared/components/layout/MainView'
import CustomHeader from '../../shared/components/layout/CustomHeader'
import VendorTabs from './VendorTabs'
import VendorSearchBar from './VendorSearchBar'
import FilterChips from './FilterChips'
import VendorBanner from './VendorBanner'
import OrderTypeToggle from './VendorInfoCard/OrderTypeToggle'
import ProductGrid from './ProductGrid/ProductGrid'
import BulkOnlyBanner from './BulkOnlyBanner'
import VendorInfoCard from './VendorInfoCard/VendorInfoCard'
import SimilarStores from './similarStore/SimilarStores'
import VendorFilterSheet from './modal/VendorFilterSheet'
import CategoryList from './component/CategoryList'
import BrandGrid from './Brand/BrandGrid'
import OffersList from './component/OffersList'
import RatingsSection from './component/RatingsSection'
import TrustSection from './component/TrustSection'

import { s, vs } from '../../shared/constant'
import { useTheme } from '../../shared/context/ThemeContext'
import CategoryProducts from '../vendor/ProductGrid/CategoryProducts'
import BrandProducts from './Brand/BrandProducts'



export const TAB_FILTERS = {
    Categories: {
        showIcon: true,
        filters: ['Sort By', 'Brands', 'Type', 'Size']
    },
    // Ratings: {
    //     showIcon: false,
    //     filters: ['4★ & above', 'With Photos']
    // }

}





const Vendor = () => {

    const [orderType, setOrderType] = useState('Bulk')
    const [selectedFilter, setSelectedFilter] = useState(null)
    const [activeTab, setActiveTab] = useState('Products')
    const [selectedCategory, setSelectedCategory] = useState(null)
    const [selectedBrand, setSelectedBrand] = useState(null)

    const bottomSheetRef = useRef(null)

    const { colors } = useTheme()
    const styles = useMemo(() => getStyles(colors), [colors])

    const openFilter = () => {
        bottomSheetRef.current?.present()
    }

    const handleApplyFilters = (data) => {
        setSelectedFilter(data)
    }

    const currentFilters = TAB_FILTERS[activeTab]




    return (
        <>
            <MainView topSafe bottomSafe>

                <CustomHeader
                    title={`Vendor (${orderType} orders)`}
                    transparent
                />

                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.scrollContainer}
                >

                    <VendorBanner />

                    <VendorInfoCard
                        orderType={orderType}
                        setOrderType={setOrderType}
                    />

                    <View style={styles.orderTypeContainer}>
                        <OrderTypeToggle
                            orderType={orderType}
                            setOrderType={setOrderType}
                        />
                    </View>


                    <VendorTabs
                        activeTab={activeTab}
                        onTabChange={(tab) => {
                            setActiveTab(tab)
                            setSelectedFilter(null)
                            setSelectedCategory(null)
                        }}
                    />

                    {['Products', 'Categories', 'Brands'].includes(activeTab) && (
                        <VendorSearchBar
                            onFilterPress={openFilter}
                            navigateTo="SearchResultScreen"
                            showFilter={activeTab == 'Products'}
                            showMic={activeTab == 'Products'}
                        />
                    )}
                    {activeTab !== 'Categories' && currentFilters && (
                        <FilterChips
                            filters={currentFilters.filters}
                            showIcon={currentFilters.showIcon}
                            selectedFilter={selectedFilter}
                            onSelect={setSelectedFilter}
                            onIconPress={openFilter}
                        />
                    )}

                    {activeTab === 'Products' && (
                        <BulkOnlyBanner orderType={orderType} />
                    )}

                    {activeTab === 'Products' && (
                        <ProductGrid orderType={orderType} />
                    )}

                    {activeTab === 'Categories' && (
                        <>
                            {!selectedCategory ? (
                                <CategoryList
                                    onSelect={setSelectedCategory}
                                />
                            ) : (
                                <CategoryProducts
                                    category={selectedCategory}
                                    onBack={() => setSelectedCategory(null)}
                                    orderType={orderType}
                                />
                            )}
                        </>
                    )}


                    {activeTab === 'Brands' && (
                        selectedBrand ? (
                            <BrandProducts
                                brand={selectedBrand}
                                onBack={() => setSelectedBrand(null)}
                                orderType={orderType}
                            />
                        ) : (
                            <BrandGrid onSelect={setSelectedBrand} />
                        )
                    )}

                    {activeTab === 'Offers' && <OffersList />}

                    {activeTab === 'Ratings' && <RatingsSection />}

                    {activeTab === 'About' && <TrustSection />}

                    {activeTab === 'Products' && (

                        <SimilarStores />
                    )}
                </ScrollView>
            </MainView>

            <VendorFilterSheet
                ref={bottomSheetRef}
                onApply={handleApplyFilters}
            />
        </>
    )
}

export default Vendor




const getStyles = (colors) =>
    StyleSheet.create({

        scrollContainer: {
            paddingBottom: vs(24)
        },

        orderTypeContainer: {
            backgroundColor: colors.primaryLight,
            paddingVertical: vs(16),
            paddingHorizontal: s(25)
        }

    })
