import React, { useEffect, useRef, useState, useMemo } from 'react'
import {
    View,
    Image,
    FlatList,
    StyleSheet,
    Dimensions,
    TouchableOpacity,
} from 'react-native'
import { useTheme } from '../../../shared/context/ThemeContext'
import { s, vs } from '../../../shared/constant'
import { dummyImage } from '../../../shared/constant/images'
import { Lightbulb } from 'lucide-react-native'
import ProTipsModal from './ProTipsModal'

const { width } = Dimensions.get('window')

const IMAGES = [
    dummyImage.cement,
    dummyImage.cement,
    dummyImage.cement,
]

const ProductImageSlider = () => {
    const { colors, isDark } = useTheme()
    const [showTips, setShowTips] = useState(false)
    const styles = useMemo(
        () => getStyles(colors, isDark),
        [colors, isDark]
    )

    const flatListRef = useRef(null)
    const [currentIndex, setCurrentIndex] = useState(0)

    /* -------- AUTO SLIDE -------- */

    useEffect(() => {
        const interval = setInterval(() => {
            const nextIndex =
                currentIndex === IMAGES.length - 1
                    ? 0
                    : currentIndex + 1

            flatListRef.current?.scrollToIndex({
                index: nextIndex,
                animated: true,
            })

            setCurrentIndex(nextIndex)
        }, 3000)

        return () => clearInterval(interval)
    }, [currentIndex])

    /* -------- ON SCROLL -------- */

    const onViewRef = useRef(({ viewableItems }) => {
        if (viewableItems.length > 0) {
            setCurrentIndex(viewableItems[0].index)
        }
    })

    const viewConfigRef = useRef({
        viewAreaCoveragePercentThreshold: 50,
    })

    return (
        <View style={styles.wrapper}>

            {/* BULB ICON */}
            <TouchableOpacity
                style={styles.bulbIcon}
                onPress={() => setShowTips(true)}
                activeOpacity={0.8}
            >
                <Lightbulb size={18} color="#FFB800" fill="#FFB800" />
            </TouchableOpacity>

            <ProTipsModal visible={showTips} onClose={() => setShowTips(false)} />

            {/* SLIDER */}
            <FlatList
                ref={flatListRef}
                data={IMAGES}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                keyExtractor={(_, index) => index.toString()}
                renderItem={({ item }) => (
                    <View style={styles.imageContainer}>
                        <Image
                            source={item}
                            style={styles.image}
                            resizeMode="contain"
                        />
                    </View>
                )}
                onViewableItemsChanged={onViewRef.current}
                viewabilityConfig={viewConfigRef.current}
            />

            {/* DOTS */}
            <View style={styles.dotContainer}>
                {IMAGES.map((_, index) => (
                    <View
                        key={index}
                        style={[
                            styles.dot,
                            {
                                backgroundColor:
                                    index === currentIndex
                                        ? colors.textPrimary
                                        : colors.border,
                            },
                        ]}
                    />
                ))}
            </View>

        </View>
    )
}

export default ProductImageSlider

/* ---------------- STYLES ---------------- */

const getStyles = (colors, isDark) =>
    StyleSheet.create({

        wrapper: {
            marginHorizontal: s(16),
            marginTop: vs(12),
            borderRadius: 20,
            overflow: 'hidden',
            backgroundColor: colors.surface,
            paddingVertical: vs(20),

            ...(!isDark && {
                shadowColor: '#000',
                shadowOpacity: 0.08,
                shadowRadius: 12,
                shadowOffset: { width: 0, height: 6 },
                //  elevation: 6,
            }),
        },

        imageContainer: {
            width: width - s(32),
            alignItems: 'center',
            justifyContent: 'center',
        },

        image: {
            width: '70%',
            height: vs(220),
        },

        /* BULB */

        bulbIcon: {
            position: 'absolute',
            right: 14,
            top: 14,
            zIndex: 10,
            backgroundColor: '#FFF4D6',
            padding: 8,
            borderRadius: 20,
        },

        /* DOTS */

        dotContainer: {
            flexDirection: 'row',
            justifyContent: 'center',
            marginTop: vs(10),
        },

        dot: {
            width: 8,
            height: 8,
            borderRadius: 4,
            marginHorizontal: 4,
        },
    })
