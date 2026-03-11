import React, { useMemo, useCallback } from 'react'
import { View, FlatList, StyleSheet } from 'react-native'
import AppText from '../../../shared/components/ui/AppText'
import { useTheme } from '../../../shared/context/ThemeContext'
import { s, vs, fs } from '../../../shared/constant'
import SimilarStoreCard from './SimilarStoreCard'
import { dummyImage } from '../../../shared/constant/images'

const SimilarStores = () => {

    const { colors } = useTheme()
    const styles = useMemo(() => getStyles(colors), [colors])

    const similarStoresData = useMemo(() => ([
        {
            id: '1',
            name: 'Fresh Mart',
            image: dummyImage.similarstore1,
            rating: 4.2,
            reviews: 51,
            time: '25-30 Min',
        },
        {
            id: '2',
            name: 'Daily Needs Store',
            image: dummyImage.similarstore2,
            rating: 4.5,
            reviews: 89,
            time: '20-25 Min',
        },
        {
            id: '3',
            name: 'Wholesale Hub',
            image: dummyImage.similarstore1,
            rating: 4.1,
            reviews: 34,
            time: '30-35 Min',
        },
    ]), [])

    const renderItem = useCallback(({ item }) => (
        <SimilarStoreCard
            item={item}
            onPress={(store) => console.log('Selected:', store.name)}
        />
    ), [])

    return (
        <View style={styles.container}>
            <AppText style={styles.heading}>
                Similar Stores
            </AppText>

            <FlatList
                data={similarStoresData}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.listContent}
                initialNumToRender={3}
                maxToRenderPerBatch={3}
                windowSize={5}
                removeClippedSubviews
            />
        </View>
    )
}

export default SimilarStores

const getStyles = (colors) =>
    StyleSheet.create({
        container: {
            marginTop: vs(20),
        },
        heading: {
            fontSize: fs(18),
            fontWeight: '700',
            color: colors.textPrimary,
            marginBottom: vs(14),
            paddingHorizontal: s(20),
        },
        listContent: {
            paddingLeft: s(20),
        },
    })

