import React, { useState } from 'react'
import { Text, View, ScrollView, TouchableOpacity } from 'react-native'
import CustomHeader from "../../../shared/components/layout/CustomHeader"
import MainView from "../../../shared/components/layout/MainView"
import SearchBar from '../../../shared/components/home/SearchBar'
import BannerCarousel from '../../../shared/components/home/BannerCarousel'
import { dummyImage } from '../../../shared/constant/images'
import HorizontalScroll from '../../../shared/components/home/HorizontalScroll'
import TrendingCards from '../../../shared/components/customCards/TrendingCards'
import CategoryCard from '../../../shared/components/customCards/CategoryCard'
import { vs } from '../../../shared/constant'
import ProductCard from '../../../shared/components/customCards/ProductCard'

// Dummy Data
const trendingProducts = [
    {
        id: '1',
        title: 'Prime Cement',
        weight: '50 kg Bag',
        price: '395',
        oldPrice: '420',
        rating: '4.8',
        isTrending: true,
        seller: 'Ramesh Trades',
        image: dummyImage.cement,
        discountValue: '14'
    },
    {
        id: '2',
        title: 'UltraTech Cement',
        weight: '50 kg Bag',
        price: '410',
        oldPrice: '450',
        rating: '4.9',
        isTrending: true,
        seller: 'BuildMat',
        image: dummyImage.cement,
        discountValue: '10'
    },
    {
        id: '3',
        title: 'Ambuja Cement',
        weight: '50 kg Bag',
        price: '400',
        oldPrice: '430',
        rating: '4.7',
        isTrending: false,
        seller: 'Ramesh Trades',
        image: dummyImage.cement,
        discountValue: '7'
    }
];

const trendingCategories = [
    { id: '1', title: 'Building Material', image: dummyImage.cement2 },
    { id: '2', title: 'Tools & Equipment', image: dummyImage.bundlebucket },
    { id: '3', title: 'Plumbing & Sanitary', image: dummyImage.cement },
    { id: '4', title: 'Electrical & lighting', image: dummyImage.material },
    { id: '5', title: 'Interior & Finishing', image: dummyImage.matrial },
];

const hotDealsData = [
    {
        id: '1',
        title: 'Asian Paints Royale',
        weight: '20 Litre',
        price: '8500',
        oldPrice: '10000',
        rating: '4.9',
        vendor: 'Color World',
        image: dummyImage.trending02, // Placeholder, replace if other image available
        discount: '15'
    },
    {
        id: '2',
        title: 'Dr. Fixit Waterproofing',
        weight: '10 Litre',
        price: '2800',
        oldPrice: '3500',
        rating: '4.8',
        vendor: 'BuildSafe',
        image: dummyImage.trending03,
        discount: '20'
    },
    {
        id: '3',
        title: 'Havells Wire Bundle',
        weight: '90m Coil',
        price: '1800',
        oldPrice: '2200',
        rating: '4.7',
        vendor: 'Electric City',
        image: dummyImage.cement,
        discount: '18'
    }
];

const Trending = ({ navigation }) => {
    const handleSearchPress = () => {
        navigation.navigate('UserSearch');
    }

    return (

        <MainView topSafe >
            {/* <CustomHeader title="Trending" /> */}


            <SearchBar
                showQrCode={false}
                editable={false}
                // onPressMic={async () => {
                //     const { startVoiceSearch } = require('../../../shared/services/voiceSearchService');
                //     const text = await startVoiceSearch();
                //     if (text) {
                //         navigation.navigate('UserSearch', { voiceQuery: text });
                //     }
                // }}
                onPressSearch={handleSearchPress}
            />

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: vs(40) }}>
                <BannerCarousel banners={[dummyImage.trending01, dummyImage.trending02, dummyImage.trending03]} />

                <HorizontalScroll
                    data={trendingCategories}
                    renderItem={({ item }) => (
                        <CategoryCard item={item} onPress={() => navigation.navigate('TrendingCategories', item)} />
                    )}
                    title="Trending Categories"
                    showSeeAll={false}
                    contentContainerStyle={{ paddingBottom: vs(8) }}
                />

                <HorizontalScroll
                    data={trendingProducts}
                    renderItem={({ item }) => (
                        <TrendingCards item={item} onPress={() => navigation.navigate('ProductDetail')} />
                    )}
                    title="Top Trending Products"
                    showSeeAll={true}
                    onSeeAllPress={() => { }}
                />

                {/* Hot Deals */}
                <HorizontalScroll
                    data={hotDealsData}
                    renderItem={({ item }) => (
                        <ProductCard item={item} onPress={() => navigation.navigate('ProductDetail')} />
                    )}
                    title="Hot Deals"
                    showSeeAll={true}
                    onSeeAllPress={() => { }}
                />

            </ScrollView>
        </MainView>
    )
}

export default Trending
