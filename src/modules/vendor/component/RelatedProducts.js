import React, { useMemo } from 'react'
import {
    View,
    FlatList,
    StyleSheet,
    Image,
    TouchableOpacity,
} from 'react-native'
import AppText from '../../../shared/components/ui/AppText'
import { useTheme } from '../../../shared/context/ThemeContext'
import { s, vs, fs } from '../../../shared/constant'
import { dummyImage } from '../../../shared/constant/images'
import { Star } from 'lucide-react-native'

const DATA = [1, 2, 3]

const RelatedProducts = () => {
    const { colors, isDark } = useTheme()
    const styles = useMemo(
        () => getStyles(colors, isDark),
        [colors, isDark]
    )

    const renderItem = () => (
        <View style={styles.card}>

            {/* IMAGE */}
            <View style={styles.imageWrapper}>
                <Image
                    source={dummyImage.cement}
                    style={styles.image}
                />

                <TouchableOpacity style={styles.addBtn}>
                    <AppText style={styles.addText}>
                        Add +
                    </AppText>
                </TouchableOpacity>
            </View>

            {/* TITLE */}
            <AppText style={styles.title}>
                Rakesh Traders
            </AppText>

            {/* SUBTITLE + RATING */}
            <View style={styles.subRow}>
                <AppText style={styles.subText}>
                    50 kg Bag
                </AppText>

                <View style={styles.ratingRow}>
                    <Star
                        size={14}
                        color="#FFC107"
                        fill="#FFC107"
                    />
                    <AppText style={styles.rating}>
                        4.5
                    </AppText>
                </View>
            </View>

            {/* PRICE ROW */}
            <View style={styles.priceRow}>
                <View style={styles.priceLeft}>
                    <AppText style={styles.price}>
                        ₹395
                    </AppText>
                    <AppText style={styles.mrp}>
                        ₹420
                    </AppText>
                </View>

                <View style={styles.saveBadge}>
                    <AppText style={styles.saveText}>
                        Save 6%
                    </AppText>
                </View>
            </View>
        </View>
    )

    return (
        <View style={styles.container}>
            <AppText style={styles.heading}>
                Related Products
            </AppText>

            <FlatList
                horizontal
                data={DATA}
                keyExtractor={(item) => item.toString()}
                renderItem={renderItem}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.listContent}
            />
        </View>
    )
}

export default RelatedProducts

/* ---------------- STYLES ---------------- */

const getStyles = (colors, isDark) =>
    StyleSheet.create({

        container: {
            marginTop: vs(20),
        },

        heading: {
            fontSize: fs(16),
            fontWeight: '700',
            marginBottom: vs(14),
            marginLeft: s(16),
            color: colors.textPrimary,
        },

        listContent: {
            paddingLeft: s(16),
            paddingRight: s(10),
        },

        /* CARD */

        card: {
            width: s(200),
            marginRight: s(14),
        },

        imageWrapper: {
            backgroundColor: colors.surface,
            borderRadius: 18,
            padding: s(14),
            alignItems: 'center',
            justifyContent: 'center',

            ...(!isDark && {
                shadowColor: '#000',
                shadowOpacity: 0.06,
                shadowRadius: 10,
                shadowOffset: { width: 0, height: 4 },
                elevation: 4,
            }),
        },

        image: {
            width: '100%',
            height: 150,
            resizeMode: 'contain',
        },

        addBtn: {
            position: 'absolute',
            right: 10,
            bottom: 10,
            backgroundColor: colors.primary,
            paddingHorizontal: s(14),
            paddingVertical: vs(6),
            borderRadius: 10,
        },

        addText: {
            color: '#fff',
            fontSize: fs(12),
            fontWeight: '600',
        },

        /* TEXT */

        title: {
            marginTop: vs(10),
            fontSize: fs(16),
            fontWeight: '700',
            color: colors.textPrimary,
        },

        subRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: vs(4),
        },

        subText: {
            fontSize: fs(14),
            color: colors.textSecondary,
        },

        ratingRow: {
            flexDirection: 'row',
            alignItems: 'center',
        },

        rating: {
            marginLeft: 4,
            fontSize: fs(14),
            color: colors.textPrimary,
        },

        /* PRICE */

        priceRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: vs(8),
        },

        priceLeft: {
            flexDirection: 'row',
            alignItems: 'center',
        },

        price: {
            fontSize: fs(16),
            fontWeight: '700',
            color: colors.textPrimary,
        },

        mrp: {
            marginLeft: 6,
            fontSize: fs(14),
            color: colors.textSecondary,
            textDecorationLine: 'line-through',
        },

        saveBadge: {
            backgroundColor: colors.primary,
            paddingHorizontal: s(8),
            paddingVertical: vs(4),
            borderRadius: 8,
        },

        saveText: {
            color: '#fff',
            fontSize: fs(11),
            fontWeight: '600',
        },
    })
