import React, { useMemo } from 'react'
import { View, FlatList, StyleSheet } from 'react-native'
import AppText from '../ui/AppText'
import { useTheme } from '../../context/ThemeContext'
import { s, vs } from '../../constant'
import BrandCardStore from '../customCards/BrandCardStore'

const FeaturedBrands = ({ title, data = [], onPress }) => {
    const { colors } = useTheme()
    const styles = useMemo(() => getStyles(colors), [colors])

    return (
        <View style={styles.container}>
            <AppText variant="h4" weight="PoppinsSemiBold">
                {title}
            </AppText>

            <FlatList
                horizontal
                data={data}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <BrandCardStore item={item} onPress={onPress} />
                )}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.listContent}
                ItemSeparatorComponent={() => (
                    <View style={styles.separator} />
                )}
            />
        </View>
    )
}

export default React.memo(FeaturedBrands)

const getStyles = (colors) =>
    StyleSheet.create({
        container: {
            paddingHorizontal: s(16),
            marginTop: vs(20),
        },
        listContent: {
            marginTop: vs(12),
            marginBottom: vs(12)
        },
        separator: {
            width: s(12),
        },
    })