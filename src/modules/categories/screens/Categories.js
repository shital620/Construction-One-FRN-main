import React, { useRef, useCallback } from 'react'
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet'
import MainView from '../../../shared/components/layout/MainView'
import CustomHeader from '../../../shared/components/layout/CustomHeader'
import CategoryBrowser from '../../../shared/components/common/CategoryBrowser'
import SortFilter from '../../../shared/components/common/SortFilter'
import { dummyImage, categories as catImages } from '../../../shared/constant/images'

/* ── Categories-specific data ── */

const sidebarData = [
    { id: '1', title: 'All', image: dummyImage.bundlebucket },
    { id: '2', title: 'Masonry', image: catImages.interior },
    { id: '3', title: 'Plumbing', image: dummyImage.sand || dummyImage.material },
    { id: '4', title: 'Electrical', image: dummyImage.bricks || dummyImage.matrial },
    { id: '5', title: 'Flooring', image: dummyImage.aggregates || dummyImage.cement2 },
    { id: '6', title: 'Paints', image: dummyImage.cement },
]

const retailProducts = [
    { id: '1', title: 'Chalk Powder', weight: '50 kg Bag', price: '395', oldPrice: '420', rating: '4.8', seller: 'Ramesh Trades', image: dummyImage.cement, save: '6' },
    { id: '2', title: 'Measuring Tape', weight: '10 m Roll', price: '250', oldPrice: '300', rating: '4.7', seller: 'BuildMart', image: dummyImage.cement2, save: '10' },
    { id: '3', title: 'Masonry Cement', weight: '25 kg Bag', price: '480', oldPrice: '520', rating: '4.9', seller: 'Ramesh Trades', image: dummyImage.trending02 || dummyImage.cement, save: '8' },
    { id: '4', title: 'Wall Putty', weight: '20 kg Bag', price: '340', oldPrice: '370', rating: '4.6', seller: 'ColorWorld', image: dummyImage.trending03 || dummyImage.cement2, save: '5' },
]

const bulkProducts = [
    { id: '1', title: 'Chalk Powder', moq: '100 Bags', price: '370 / bag', rating: '4.8', seller: 'Ramesh Trades', image: dummyImage.cement, save: '8' },
    { id: '2', title: 'Masonry Cement', moq: '50 Bags', price: '450 / bag', rating: '4.9', seller: 'BuildMart', image: dummyImage.cement2, save: '12' },
    { id: '3', title: 'Wall Putty', moq: '75 Bags', price: '310 / bag', rating: '4.6', seller: 'ColorWorld', image: dummyImage.trending02 || dummyImage.cement, save: '6' },
    { id: '4', title: 'Floor Tile', moq: '200 pcs', price: '25 / pc', rating: '4.7', seller: 'TileHub', image: dummyImage.trending03 || dummyImage.cement2, save: '10' },
]

/* ── Screen ── */

const Categories = ({ navigation }) => {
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
            <MainView topSafe>
                <CustomHeader title="Categories" dimmed={isFilterOpen} />

                <CategoryBrowser
                    sidebarCategories={sidebarData}
                    retailProducts={retailProducts}
                    bulkProducts={bulkProducts}
                    initialCategoryId={sidebarData[0].id}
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

export default Categories
