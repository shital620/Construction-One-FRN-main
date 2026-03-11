import React, { useRef, useState, useMemo, useEffect } from 'react'
import { FlatList, Image, View, StyleSheet } from 'react-native'
import { SIZES } from '../../constant'
import { useTheme } from '../../context/ThemeContext'
import { s, vs } from '../../constant'

const SPACING = s(16)
const ITEM_WIDTH = SIZES.WIDTH - SPACING * 2

const BannerCarousel = ({ banners = [] }) => {

    const { colors } = useTheme()
    const styles = useMemo(() => getStyles(colors), [colors])

    const flatListRef = useRef(null)
    const [active, setActive] = useState(0)

    /* ⭐ AUTO SLIDE */
    useEffect(() => {

        if (!banners.length) return

        const interval = setInterval(() => {

            setActive(prev => {

                const nextIndex =
                    prev === banners.length - 1 ? 0 : prev + 1

                flatListRef.current?.scrollToIndex({
                    index: nextIndex,
                    animated: true
                })

                return nextIndex
            })

        }, 3000)

        return () => clearInterval(interval)

    }, [banners])

    return (
        <View>

            <FlatList
                ref={flatListRef}
                horizontal
                data={banners}
                showsHorizontalScrollIndicator={false}
                snapToInterval={ITEM_WIDTH + s(12)}
                decelerationRate="fast"
                contentContainerStyle={styles.listContent}
                keyExtractor={(_, index) => index.toString()}

                getItemLayout={(_, index) => ({
                    length: ITEM_WIDTH + s(12),
                    offset: (ITEM_WIDTH + s(12)) * index,
                    index
                })}

                ItemSeparatorComponent={() => (
                    <View style={styles.separator} />
                )}

                onMomentumScrollEnd={e => {
                    const index = Math.round(
                        e.nativeEvent.contentOffset.x /
                        (ITEM_WIDTH + s(12))
                    )
                    setActive(index)
                }}

                renderItem={({ item }) => (
                    <Image
                        source={item}
                        style={styles.banner}
                        resizeMode="cover"
                    />
                )}
            />

            {/* DOTS */}
            <View style={styles.dotsContainer}>
                {banners.map((_, index) => (
                    <View
                        key={index}
                        style={[
                            styles.dot,
                            active === index && styles.activeDot
                        ]}
                    />
                ))}
            </View>

        </View>
    )
}

export default React.memo(BannerCarousel)
const getStyles = (colors) => StyleSheet.create({

    listContent: {
        paddingHorizontal: SPACING
    },

    separator: {
        width: s(12)
    },

    banner: {
        width: ITEM_WIDTH,
        height: vs(200),
        borderRadius: s(16),
        marginTop: vs(15)
    },

    dotsContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: vs(10)
    },

    dot: {
        width: s(8),
        height: s(8),
        borderRadius: s(4),
        backgroundColor: colors.border || '#D1D5DB',
        marginHorizontal: s(4)
    },

    activeDot: {
        width: s(18),
        backgroundColor: colors.primary || '#FF6B00'
    }

})
