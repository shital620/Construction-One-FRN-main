import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import MainView from '../../../shared/components/layout/MainView';
import FeaturedStoreCard from '../component/FeaturedStoreCard'; // Adjust import path as needed
import { s, vs } from '../../../shared/constant';
import { dummyImage } from '../../../shared/constant/images';
import CustomHeader from '../../../shared/components/layout/CustomHeader';

const DUMMY_STORES = [
    {
        id: '1',
        name: 'BuildMart Pro',
        image: dummyImage.featuredStore, // Replace with your actual image path
        rating: '4',
        reviews: '120',
        time: '2-3 Days',
        category: 'Building Materials',
        isOpen: true,
    },
    {
        id: '2',
        name: 'BuildMart Pro',
        image: dummyImage.featuredStore,
        rating: '4',
        reviews: '120',
        time: '2-3 Days',
        category: 'Building Materials',
        isOpen: true,
    },
    {
        id: '3',
        name: 'BuildMart Pro',
        image: dummyImage.featuredStore,
        rating: '4',
        reviews: '120',
        time: '2-3 Days',
        category: 'Building Materials',
        isOpen: true,
    },
    {
        id: '4',
        name: 'BuildMart Pro',
        image: dummyImage.featuredStore,
        rating: '4',
        reviews: '120',
        time: '2-3 Days',
        category: 'Building Materials',
        isOpen: true,
    },
];

const FeaturedStore = ({ navigation }) => {
    const handleStorePress = (store) => {
        navigation.navigate('VendorShop');
        // console.log('Store pressed:', store.name);
    };

    const renderItem = ({ item }) => (
        <FeaturedStoreCard
            item={item}
            onPress={handleStorePress}
            isGrid={true}
            // Override the default width to fit 2 columns
            containerStyle={styles.cardGridStyle}
        />
    );

    return (
        <MainView topSafe bottomSafe>
            <CustomHeader title="Featured Stores" noShadow={true} />
            <FlatList
                data={DUMMY_STORES}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                numColumns={2} // This creates the 2-column layout
                contentContainerStyle={styles.listContainer}
                columnWrapperStyle={styles.rowWrapper} // Spaces out the columns
                showsVerticalScrollIndicator={false}
            />
        </MainView>
    );
};

export default FeaturedStore;

const styles = StyleSheet.create({
    listContainer: {
        paddingHorizontal: s(16),
        paddingVertical: vs(16),
        paddingBottom: vs(100), // Extra padding for scrolling past bottom nav
    },
    rowWrapper: {
        justifyContent: 'space-between',
        marginBottom: vs(16), // Vertical spacing between rows
    },
    cardGridStyle: {
        width: '49%', // Takes up roughly half the screen width
        marginRight: 0, // Reset the margin from the original component
    },
});