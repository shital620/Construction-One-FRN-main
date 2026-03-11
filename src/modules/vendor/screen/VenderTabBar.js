import React, { useMemo, useState } from 'react'
import { View, ScrollView, TouchableOpacity, Image, StyleSheet, Pressable } from 'react-native'
import MainView from '../../../shared/components/layout/MainView'
import SearchBar from '../../../shared/components/home/SearchBar'
import BannerCarousel from '../../../shared/components/home/BannerCarousel'
import HorizontalScroll from '../../../shared/components/home/HorizontalScroll'
import CategoryCard from '../../../shared/components/customCards/CategoryCard'
import SimilarStoreCard from '../similarStore/SimilarStoreCard'
import FeaturedStoreCard from '../component/FeaturedStoreCard'
import HotDealCard from '../component/HotDealCard'
import Images, { dummyImage } from '../../../shared/constant/images'
import { vs, s, fs, FONTS } from '../../../shared/constant'
import AppText from '../../../shared/components/ui/AppText'
import { useTheme } from '../../../shared/context/ThemeContext'
import CustomHeader from '../../../shared/components/layout/CustomHeader'


// Dummy Data
const categoriesData = [
    { id: '1', title: 'Materials', image: Images.browse_materials },
    { id: '2', title: 'Interior', image: Images.browse_interior },
    { id: '3', title: 'Electrical', image: Images.browse_electrical },
    { id: '4', title: 'Plumbing', image: Images.browse_plumbing },
    { id: '5', title: 'Tools', image: Images.browse_tools },
];

const featuredStoresData = [
    {
        id: '1',
        name: 'BuildMart Pro',
        image: dummyImage.featuredStore,
        rating: 4,
        reviews: 120,
        time: '2-3 Days',
        category: 'Building Materials',
        isOpen: true
    },
    {
        id: '2',
        name: 'BuildMart Pro',
        image: dummyImage.similarstore1,
        rating: 4,
        reviews: 120,
        time: '2-3 Days',
        category: 'Building Materials',
        isOpen: true
    }
];

const hotDealsData = [
    {
        id: '1',
        title: 'Ambuja Cement',
        weight: '50 kg',
        price: '270',
        oldPrice: '350',
        discount: 20, // 8% OFF in design, using random logic or static
        rating: 4.0,
        reviews: 120,
        image: dummyImage.cement,
        unit: 'Bag'
    },
    {
        id: '2',
        title: 'UltraTech Cement',
        weight: '50 kg',
        price: '280',
        oldPrice: '360',
        discount: 15,
        rating: 4.2,
        reviews: 95,
        image: dummyImage.cement,
        unit: 'Bag'
    }
];

const featuredBrandsData = [
    { id: '1', image: dummyImage.acc },
    { id: '2', image: dummyImage.birla },
    { id: '3', image: dummyImage.jsw },
    { id: '4', image: dummyImage.kajaria },
    { id: '5', image: dummyImage.asianpaints },
];

const VenderTabBar = ({ navigation }) => {
    const { colors } = useTheme()
    const styles = useMemo(() => getStyles(colors), [colors])

    const handleSearchPress = () => {
        navigation.navigate('Search');
    }

    const onImageSelected = (image) => {
        if (image) {
            navigation.navigate('Search', { visualSearchImage: image.uri });
        }
    }

    return (
        <MainView topSafe>
            <CustomHeader title="Vendor" />
            <SearchBar
                showQrCode={true}
                onPressCamera={() => navigation.navigate('VisualSearchCamera')}
                onPressSearch={handleSearchPress}
                onPressMic={handleSearchPress}
                editable={false}
            />

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

                {/* Banner */}
                <BannerCarousel banners={[dummyImage.trending01, dummyImage.trending02]} />

                {/* Browse Categories */}
                <HorizontalScroll
                    title="Popular Categories"
                    data={categoriesData}
                    renderItem={({ item }) => (
                        <CategoryCard item={item} onPress={() => navigation.navigate('BrowseCategories')} isBrowse={true} />
                    )}
                    showSeeAll={true}
                    seeAllLabel="View All"
                    onSeeAllPress={() => navigation.navigate('BrowseCategories')}
                />

                {/* Featured Stores */}
                <HorizontalScroll
                    title="Featured Stores"
                    data={featuredStoresData}
                    renderItem={({ item }) => (
                        <FeaturedStoreCard item={item} onPress={() => navigation.navigate('FeaturedStore')} />
                    )}
                    showSeeAll={true}
                    seeAllLabel="View All"
                    onSeeAllPress={() => navigation.navigate('FeaturedStore')}
                />

                {/* Today's Hot Deals */}
                <HorizontalScroll
                    title="Today’s Hot Deals"
                    data={hotDealsData}
                    renderItem={({ item }) => (
                        <HotDealCard item={item} onPress={() => { }} />
                    )}
                    seeAllLabel="View All"
                    onSeeAllPress={() => { }}
                />

                {/* Featured Brands */}
                <HorizontalScroll
                    title="Featured Brands"
                    data={featuredBrandsData}
                    renderItem={({ item }) => (
                        <Pressable style={styles.brandCard} onPress={() => navigation.navigate('BrandsResults', { brandName: item.brandName })}>
                            <Image source={item.image} style={styles.brandImage} resizeMode="contain" />
                        </Pressable>
                    )}
                    seeAllLabel="View All"
                    showSeeAll={true}
                    onSeeAllPress={() => navigation.navigate('FeaturedBrand')}
                    contentContainerStyle={styles.horizontalContent}
                />

            </ScrollView>
        </MainView>
    )
}

export default VenderTabBar

const getStyles = (colors) => StyleSheet.create({
    scrollContent: {
        paddingBottom: vs(10)
    },
    sectionContainer: {
        marginTop: vs(20)
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: s(16),
    },
    sectionTitle: {
        fontSize: fs(18),
        fontFamily: FONTS.InterSemiBold,
        color: colors.textPrimary
    },
    seeAllText: {
        fontSize: fs(12),
        color: colors.textSecondary
    },
    noMarginTop: {
        marginTop: 0
    },
    storeCardWrapper: {
        width: s(260),
        marginRight: s(16)
    },
    storeMetaRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: vs(8),
        alignItems: 'center'
    },
    storeCategory: {
        fontSize: fs(12),
        color: colors.textSecondary
    },
    openNowBadge: {
        backgroundColor: '#D1FAE5',
        paddingHorizontal: s(6),
        paddingVertical: vs(2),
        borderRadius: s(4)
    },
    openNowText: {
        fontSize: fs(10),
        color: '#059669',
        fontFamily: FONTS.InterMedium
    },
    brandCard: {
        width: s(80),
        height: s(60),
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: s(8),
        padding: s(2),
        backgroundColor: colors.card
    },
    brandImage: {
        width: '100%',
        height: '100%'
    },
    horizontalContent: {
        paddingHorizontal: s(16)
    }
})
