import React, { useRef, useCallback } from 'react'
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet'
import MainView from '../../../shared/components/layout/MainView'
import CustomHeader from '../../../shared/components/layout/CustomHeader'
import CategoryBrowser from '../../../shared/components/common/CategoryBrowser'
import SortFilter from '../../../shared/components/common/SortFilter'
import { dummyImage, categories as catImages } from '../../../shared/constant/images'

/* ── Trending-specific data ── */

const sidebarData = [
    { id: '1', title: 'All', image: dummyImage.bundlebucket },
    { id: '2', title: 'Cement', image: catImages.interior },
    { id: '3', title: 'Sand', image: dummyImage.sand || dummyImage.material },
    { id: '4', title: 'Bricks', image: dummyImage.bricks || dummyImage.matrial },
    { id: '5', title: 'Aggregates', image: dummyImage.aggregates || dummyImage.cement2 },
]

const retailProducts = [
    { id: '1', title: 'Brick Trowel', weight: '50 kg Bag', price: '395', oldPrice: '420', rating: '4.8', seller: 'Ramesh Trades', image: dummyImage.cement, save: '6' },
    { id: '2', title: 'Plumb Bob', weight: '50 kg Bag', price: '395', oldPrice: '420', rating: '4.8', seller: 'Ramesh Trades', image: dummyImage.cement2, save: '6' },
    { id: '3', title: 'Brick Trowel', weight: '50 kg Bag', price: '395', oldPrice: '420', rating: '4.8', seller: 'Ramesh Trades', image: dummyImage.cement, save: '6' },
    { id: '4', title: 'Plumb Bob', weight: '50 kg Bag', price: '395', oldPrice: '420', rating: '4.8', seller: 'Ramesh Trades', image: dummyImage.cement2, save: '6' },
]

const bulkProducts = [
    { id: '1', title: 'Prime Cement', moq: '50 Bags', price: '390 / bag', rating: '4.8', seller: 'Ramesh Trades', image: dummyImage.cement, save: '6' },
    { id: '2', title: 'Prime Cement', moq: '50 Bags', price: '390 / bag', rating: '4.8', seller: 'Ramesh Trades', image: dummyImage.cement2, save: '6' },
    { id: '3', title: 'Prime Cement', moq: '50 Bags', price: '390 / bag', rating: '4.8', seller: 'Ramesh Trades', image: dummyImage.cement, save: '6' },
    { id: '4', title: 'Prime Cement', moq: '50 Bags', price: '390 / bag', rating: '4.8', seller: 'Ramesh Trades', image: dummyImage.cement2, save: '6' },
]

/* ── Screen ── */

const TrendingCategories = ({ navigation, route }) => {
    const [isFilterOpen, setIsFilterOpen] = React.useState(false)
    const sortFilterRef = useRef(null)
    const openSortFilter = useCallback(() => {
        setIsFilterOpen(true) // Instant trigger
        sortFilterRef.current?.present()
    }, [])

    const handleSheetChange = useCallback((index) => {
        setIsFilterOpen(index >= 0)
    }, [])

    const handleAnimate = useCallback((fromIndex, toIndex) => {
        setIsFilterOpen(toIndex >= 0)
    }, [])

    const handleDismiss = useCallback(() => {
        setIsFilterOpen(false)
    }, [])

    const handleFilterApply = useCallback((filters) => {
        console.log('Applied filters:', filters)
    }, [])

    return (
        <BottomSheetModalProvider>
            <MainView topSafe bottomSafe>
                <CustomHeader title={route?.params?.title || 'Building Materials'} dimmed={isFilterOpen} />

                <CategoryBrowser
                    sidebarCategories={sidebarData}
                    retailProducts={retailProducts}
                    bulkProducts={bulkProducts}
                    initialCategoryId={sidebarData[1].id}
                    onSortPress={openSortFilter}
                    onCartPress={() => navigation.navigate('Cart')}
                    onCardPress={(item) => navigation.navigate('ProductDetail', { item })}
                    onRfqPress={() => navigation.navigate('RfqForm')}
                />

                <SortFilter
                    ref={sortFilterRef}
                    onApply={handleFilterApply}
                    onChange={handleSheetChange}
                    onAnimate={handleAnimate}
                    onDismiss={handleDismiss}
                />
            </MainView>
        </BottomSheetModalProvider>
    )
}

export default TrendingCategories
