import React, { useRef, useState, useEffect, useMemo } from 'react'
import {
    View,
    FlatList,
    Image,
    StyleSheet,
    Dimensions
} from 'react-native'
import { useTheme } from '../../shared/context/ThemeContext'
import { vs, s } from '../../shared/constant'
import { dummyImage } from '../../shared/constant/images'

const { width } = Dimensions.get('window')

const images = [
    dummyImage.vendorShopSlide,
    dummyImage.vendorShopSlide,
    dummyImage.vendorShopSlide,
]

const VendorBanner = () => {

    const { colors } = useTheme()
    const styles = useMemo(() => getStyles(colors), [colors])

    const flatListRef = useRef(null)
    const [activeIndex, setActiveIndex] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {

            setActiveIndex(prev => {
                const next = prev === images.length - 1 ? 0 : prev + 1

                flatListRef.current?.scrollToIndex({
                    index: next,
                    animated: true
                })

                return next
            })

        }, 3000)

        return () => clearInterval(interval)
    }, [])

    return (
        <View style={styles.container}>

            <FlatList
                ref={flatListRef}
                data={images}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                keyExtractor={(_, i) => i.toString()}
                renderItem={({ item }) => (
                    <Image
                        source={item}
                        style={styles.image}
                    />
                )}
            />

            {/* Premium Gradient Overlay */}
            <View style={styles.bottomFade} />

            {/* Dots */}
            <View style={styles.dotsContainer}>
                {images.map((_, index) => {

                    const isActive = activeIndex === index

                    return (
                        <View
                            key={index}
                            style={[
                                styles.dot,
                                isActive && styles.activeDot
                            ]}
                        />
                    )
                })}
            </View>

        </View>
    )
}

export default VendorBanner
const getStyles = (colors) => StyleSheet.create({

    container: {
        // borderBottomLeftRadius: s(30),
        //  borderBottomRightRadius: s(30),
        overflow: 'hidden',
        position: 'relative'
    },

    image: {
        width: width,
        height: vs(240),
        resizeMode: 'cover'
    },

    /* Soft bottom fade (premium look) */
    bottomFade: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        height: vs(70),
        backgroundColor: 'rgba(0,0,0,0.15)'
    },

    dotsContainer: {
        position: 'absolute',
        bottom: vs(20),
        alignSelf: 'center',
        flexDirection: 'row',
        alignItems: 'center'
    },

    dot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        marginHorizontal: 4,
        backgroundColor: '#fff',
        opacity: 0.5
    },

    activeDot: {
        width: 20,
        height: 6,
        borderRadius: 3,
        opacity: 1,
        backgroundColor: colors.primary
    }

})
