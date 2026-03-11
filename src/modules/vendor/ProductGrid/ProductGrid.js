import React from 'react'
import { FlatList } from 'react-native'
import ProductCard from './ProductCard'
import { useNavigation } from '@react-navigation/native'
import { s, vs } from '../../../shared/constant'

const ProductGrid = ({ orderType = 'Bulk' }) => {
    const navigation = useNavigation()
    const data = [1, 2, 3, 4, 5, 6, 7, 8]

    return (
        <FlatList
            data={data}
            numColumns={2}
            scrollEnabled={false}
            keyExtractor={(item, index) => index.toString()}
            columnWrapperStyle={{
                justifyContent: 'space-between',
                paddingHorizontal: s(16),
            }}
            contentContainerStyle={{
                paddingTop: vs(6),
            }}
            renderItem={({ index }) => (
                <ProductCard
                    handleRFQ={() => navigation.navigate('RfqForm')}
                    orderType={orderType}
                    onPress={() => navigation.navigate('ProductDetail')}
                    index={index}
                />
            )}
        />
    )
}

export default ProductGrid
