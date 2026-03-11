import React, { useCallback } from 'react'
import { FlatList, View } from 'react-native'
import AppText from '../../../shared/components/ui/AppText'
import ProductGridCard from '../../../shared/components/customCards/ProductGridCard'
import { FONTS, s, vs } from '../../../shared/constant'

const SuggestedProductsList = ({ data }) => {

    const renderItem = useCallback(({ item }) => (
        <ProductGridCard
            item={item}
            width={s(160)}
        />
    ), [])

    return (
        <>
            <AppText style={{ marginHorizontal: s(16), fontFamily: FONTS.MontserratMedium }}>
                You might also like
            </AppText>

            <FlatList
                horizontal
                data={data}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: s(2), paddingVertical: vs(16) }}
                ItemSeparatorComponent={() => <View style={{ width: s(12) }} />}
            />
        </>
    )
}

export default SuggestedProductsList