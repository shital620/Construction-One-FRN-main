import React, { useMemo } from 'react'
import {
    View,
    FlatList,
    TouchableOpacity,
    StyleSheet,
    Image
} from 'react-native'
import AppText from '../../../shared/components/ui/AppText'
import { useTheme } from '../../../shared/context/ThemeContext'
import { s, vs, fs, FONTS } from '../../../shared/constant'
import { dummyImage } from '../../../shared/constant/images'

const brands = [
    { name: 'UltraTech', logo: dummyImage.birla, products: '29 Products Available' },
    { name: 'ACC', logo: dummyImage.acc, products: '29 Products Available' },
    { name: 'TATA Steel', logo: dummyImage.tata, products: '29 Products Available' },
    { name: 'JSW Steel', logo: dummyImage.jsw, products: '29 Products Available' },
    { name: 'Kajaria PLY', logo: dummyImage.kajaria, products: '29 Products Available' },
    { name: 'Havells', logo: dummyImage.havells, products: '29 Products Available' },
    { name: 'Asian Paints', logo: dummyImage.asianpaints, products: '29 Equipment Available' },
    { name: 'Bosch', logo: dummyImage.bosch, products: '29 Equipment Available' },
]

// showTitle: show the "Brands" heading (default true). Pass showTitle={false} to hide it.
const BrandGrid = ({ onSelect, showTitle = true }) => {
    const { colors } = useTheme()
    const styles = useMemo(() => getStyles(colors), [colors])

    const renderItem = ({ item }) => (
        <TouchableOpacity
            style={styles.card}
            activeOpacity={0.85}
            onPress={() => onSelect?.(item.name)}
        >
            <Image
                source={item.logo}
                style={styles.logo}
                resizeMode="contain"
            />

            <AppText style={styles.brandName} numberOfLines={1}>
                {item.name}
            </AppText>

            <AppText style={styles.productText} numberOfLines={2}>
                {item.products}
            </AppText>

            <TouchableOpacity style={styles.button} activeOpacity={0.8} onPress={() => onSelect?.(item.name)}>
                <AppText style={styles.buttonText}>Explore</AppText>
            </TouchableOpacity>
        </TouchableOpacity>
    )

    return (
        <View style={styles.container}>
            {showTitle && (
                <AppText style={styles.heading}>Brands</AppText>
            )}

            <FlatList
                data={brands}
                renderItem={renderItem}
                keyExtractor={(item, index) => index.toString()}
                numColumns={2}
                columnWrapperStyle={styles.columnWrapper}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.listContent}
                scrollEnabled={false}
            />
        </View>
    )
}

export default BrandGrid

const getStyles = (colors) =>
    StyleSheet.create({
        container: {
            paddingHorizontal: s(16),
            paddingTop: vs(10),
        },

        heading: {
            fontSize: fs(18),
            fontFamily: FONTS.PoppinsSemiBold,
            color: colors.textPrimary,
            marginBottom: vs(14),
        },

        listContent: {
            paddingBottom: vs(20),
        },

        columnWrapper: {
            justifyContent: 'space-between',
        },

        card: {
            width: '48%',
            backgroundColor: colors.card,
            borderRadius: s(12),
            borderWidth: 1,
            borderColor: colors.border,
            paddingVertical: vs(14),
            paddingHorizontal: s(12),
            alignItems: 'center',
            marginBottom: vs(12),
            shadowColor: colors.textPrimary,
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.07,
            shadowRadius: 6,
            elevation: 2,
        },

        logo: {
            width: s(100),
            height: s(60),
            resizeMode: 'contain',
            marginBottom: vs(10),
        },

        brandName: {
            fontSize: fs(12),
            fontFamily: FONTS.InterMedium,
            color: colors.textPrimary,
            textAlign: 'center',
        },

        productText: {
            fontSize: fs(10),
            fontFamily: FONTS.InterRegular,
            color: colors.textSecondary,
            marginBottom: vs(12),
            textAlign: 'center',
            lineHeight: fs(14),
        },

        button: {
            backgroundColor: colors.primary,
            paddingVertical: vs(4),
            paddingHorizontal: s(24),
            borderRadius: s(6),
            alignSelf: 'stretch',
            alignItems: 'center',
        },

        buttonText: {
            fontSize: fs(13),
            fontFamily: FONTS.PoppinsMedium,
            color: '#fff',
        },
    })
