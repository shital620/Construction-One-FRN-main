import React, { useMemo, useCallback } from 'react'
import {
    View,
    FlatList,
    Image,
    StyleSheet,
    TouchableOpacity
} from 'react-native'

import AppText from '../ui/AppText'
import { dummyImage } from '../../constant/images'
import { useTheme } from '../../context/ThemeContext'
import { fs, s, vs } from '../../constant'
import ProductGridCard from '../../../shared/components/customCards/ProductGridCard'
import { ChevronRight } from 'lucide-react-native'
import SeeMoreCard from '../common/SeeMoreCard'

const TopSellingProducts = ({
    data = [],
    onPressProduct,
    onPressSeeMore,
    title = 'Top Selling Product',
}) => {

    const { colors } = useTheme()
    const styles = useMemo(() => createStyles(colors), [colors])

    const renderItem = useCallback(
        ({ item }) => (
            <ProductGridCard
                item={item}
                onPress={() => onPressProduct?.(item)}
                width="48%"
            />
        ),
        [onPressProduct]
    )

    return (
        <View style={styles.container}>

            {/* HEADER */}
            <AppText style={styles.headerTitle}>
                {title}
            </AppText>

            {/* GRID */}
            <View style={styles.gridContainer}>
                {data.map((item) => (
                    <React.Fragment key={item.id}>
                        {renderItem({ item })}
                    </React.Fragment>
                ))}
            </View>

            {/* SEE MORE */}
            <SeeMoreCard
                title="See more products"
                images={[
                    dummyImage.acc,
                    dummyImage.bundlebucket,
                    dummyImage.acc
                ]}
                onPress={onPressSeeMore}
            />

        </View>
    )
}

export default React.memo(TopSellingProducts)
const createStyles = (colors) => StyleSheet.create({

    container: {
        paddingHorizontal: s(16),
        marginTop: vs(20)
    },

    headerTitle: {
        fontSize: fs(18),
        fontWeight: '700',
        color: colors.textPrimary
    },

    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginTop: vs(14)
    },
})