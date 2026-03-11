import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';

import MainView from '../../../shared/components/layout/MainView';
import CustomHeader from '../../../shared/components/layout/CustomHeader';
import BrandGrid from '../Brand/BrandGrid';
import { vs } from '../../../shared/constant';

const FeaturedBrand = ({ navigation }) => {
    const handleSelect = (brandName) => {
        navigation.navigate('BrandsResults', { brandName });
    };

    return (
        <MainView topSafe bottomSafe>
            <CustomHeader title="Brands" />
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.container}>
                <BrandGrid showTitle={false} onSelect={handleSelect} />
            </ScrollView>
        </MainView>
    );
};

export default FeaturedBrand;

const styles = StyleSheet.create({
    container: {
        marginTop: vs(12),
        paddingBottom: vs(20),
    },
})
