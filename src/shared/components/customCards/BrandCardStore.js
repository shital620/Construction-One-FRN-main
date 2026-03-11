import React, { useState, useMemo, useRef, useEffect } from 'react'
import {
    View,
    ScrollView,
    Image,
    StyleSheet,
    TouchableOpacity
} from 'react-native'
import Ionicons from '@react-native-vector-icons/ionicons'
import AppText from '../ui/AppText'
import { useTheme } from '../../context/ThemeContext'
import { FONTS, fs, s, vs } from '../../constant'
import { RF } from '../../utils/responsiveFont'

const CARD_WIDTH = RF(200)

const BrandCardStore = ({ item, onPress }) => {
    const { colors } = useTheme()
    const styles = useMemo(() => getStyles(colors), [colors])

    const scrollRef = useRef(null)
    const [activeIndex, setActiveIndex] = useState(0)

    const imagesLength = item.images?.length || 0

    /* AUTO SLIDE */
    useEffect(() => {
        if (imagesLength <= 1) return

        const interval = setInterval(() => {
            const nextIndex =
                activeIndex === imagesLength - 1 ? 0 : activeIndex + 1

            scrollRef.current?.scrollTo({
                x: nextIndex * CARD_WIDTH,
                animated: true,
            })

            setActiveIndex(nextIndex)
        }, 3000)

        return () => clearInterval(interval)
    }, [activeIndex, imagesLength])

    const handleScrollEnd = (e) => {
        const index = Math.round(
            e.nativeEvent.contentOffset.x / CARD_WIDTH
        )
        setActiveIndex(index)
    }

    return (
        <TouchableOpacity
            style={styles.card}
            activeOpacity={0.9}
            onPress={() => onPress?.(item)}
        >
            {/* IMAGE SECTION */}
            <View style={styles.imageContainer}>
                <ScrollView
                    ref={scrollRef}
                    horizontal
                    pagingEnabled
                    showsHorizontalScrollIndicator={false}
                    onMomentumScrollEnd={handleScrollEnd}
                >
                    {item.images?.map((img, index) => (
                        <Image
                            key={index}
                            source={img}
                            style={styles.image}
                            resizeMode="cover"
                        />
                    ))}
                </ScrollView>

                {/* OFFER BADGE */}
                {item.offer && (
                    <View
                        style={[
                            styles.offerBadge,
                            { backgroundColor: item.offerColor || colors.primary }
                        ]}
                    >
                        <AppText style={styles.offerText}>
                            {item.offer}
                        </AppText>
                    </View>
                )}

                {/* ⭐ RATING BADGE (UI LIKE SCREENSHOT) */}
                <View style={styles.ratingBadge}>
                    <Ionicons name="star" size={s(14)} color="#F59E0B" />
                    <AppText style={styles.ratingText}>
                        {' '}{item.rating}
                    </AppText>
                </View>

                {/* DOTS */}
                <View style={styles.dotsRow}>
                    {item.images?.map((_, i) => (
                        <View
                            key={i}
                            style={[
                                styles.dot,
                                i === activeIndex && styles.activeDot
                            ]}
                        />
                    ))}
                </View>
            </View>

            {/* CARD BOTTOM */}
            <View style={styles.cardBottom}>
                <AppText
                    numberOfLines={1}
                    weight="PoppinsSemiBold"
                    style={styles.brandName}
                >
                    {item.name}
                </AppText>
            </View>
        </TouchableOpacity>
    )
}

export default React.memo(BrandCardStore)

const getStyles = (colors) =>
    StyleSheet.create({
        card: {
            width: CARD_WIDTH,
            borderRadius: s(14),
            overflow: 'hidden',
            backgroundColor: colors.card,
            elevation: 1,
        },

        imageContainer: {
            height: vs(145),
            width: CARD_WIDTH,
        },

        image: {
            width: CARD_WIDTH,
            height: '100%',
        },

        /* OFFER BADGE */
        offerBadge: {
            position: 'absolute',
            top: 0,
            left: 0,
            paddingHorizontal: s(10),
            paddingVertical: vs(5),
            borderBottomRightRadius: s(8),
        },

        offerText: {
            color: '#fff',
            fontSize: fs(12),
            fontWeight: '700',
        },

        /* ⭐ CURVED RATING BADGE */
        ratingBadge: {
            position: 'absolute',
            bottom: 0,
            left: 0,
            backgroundColor: '#fff',
            paddingHorizontal: s(12),
            paddingVertical: vs(3),
            borderTopRightRadius: s(8),
            // borderBottomRightRadius: s(6),
            flexDirection: 'row',
            alignItems: 'center',

            // elevation: 4,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.15,
            shadowRadius: 4,
        },

        ratingText: {
            fontSize: fs(13),
            fontWeight: '700',
            color: '#333',
            fontFamily: FONTS.MontserratSemiBold,
        },

        /* DOTS */
        dotsRow: {
            position: 'absolute',
            bottom: vs(8),
            right: s(10),
            flexDirection: 'row',
        },

        dot: {
            width: s(6),
            height: s(6),
            borderRadius: s(3),
            marginHorizontal: s(2),
            backgroundColor: 'rgba(255,255,255,0.6)',
        },

        activeDot: {
            width: s(16),
            backgroundColor: colors.primary,
        },

        /* CARD BOTTOM */
        cardBottom: {
            paddingHorizontal: s(10),
            paddingVertical: vs(10),
        },

        brandName: {
            fontSize: fs(14),
            fontFamily: FONTS.MontserratSemiBold,
            color: colors.textPrimary,
        },
    })