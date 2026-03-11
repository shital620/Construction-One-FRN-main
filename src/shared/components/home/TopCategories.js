import React, { useMemo } from 'react'
import {
    View,
    Image,
    StyleSheet,
    TouchableOpacity,
    Dimensions,
} from 'react-native'
import AppText from '../ui/AppText'
import { useTheme } from '../../context/ThemeContext'
import { RF } from '../../utils/responsiveFont'

const SCREEN_WIDTH = Dimensions.get('window').width
const H_PAD = RF(10)
const GAP = RF(8)
// 4 cards, side padding x2, 3 gaps between cards
const CARD_WIDTH = (SCREEN_WIDTH - H_PAD * 2 - GAP * 3) / 4
// Landscape: wider than tall
const CARD_HEIGHT = CARD_WIDTH * 1

const TopCategories = ({ data = [], selectedId, onSelect }) => {

    const { colors } = useTheme()
    const styles = useMemo(() => getStyles(colors), [colors])

    return (
        <View style={styles.wrapper}>
            {data.map((item, index) => {

                const isSelected = item.id === selectedId
                const isLast = index === data.length - 1

                return (
                    <TouchableOpacity
                        key={item.id}
                        activeOpacity={item.comingSoon ? 0.95 : 0.8}
                        onPress={() => !item.comingSoon && onSelect?.(item)}
                        style={[
                            styles.card,
                            isSelected && styles.activeCard,
                            !isLast && { marginRight: GAP },
                        ]}
                    >
                        {/* Background image - cover fills the card */}
                        <Image
                            source={item.image}
                            style={styles.image}
                            resizeMode="cover"
                        />

                        {/* Light dark overlay to ensure text is readable */}
                        <View style={styles.overlay} />

                        {/* Disabled overlay for Coming Soon cards */}
                        {item.comingSoon && (
                            <View style={styles.disabledOverlay} />
                        )}

                        {/* ── Coming Soon badge — centered pill at top ── */}
                        {item.comingSoon && (
                            <View style={styles.comingSoonBadge}>
                                <AppText
                                    weight="PoppinsSemiBold"
                                    style={styles.comingSoonText}
                                    numberOfLines={1}
                                >
                                    Coming Soon
                                </AppText>
                            </View>
                        )}

                        {/* ── Title label — full-width white bar at bottom ── */}
                        <View style={[
                            styles.labelContainer,
                            isSelected && styles.activeLabelContainer,
                        ]}>
                            <AppText
                                weight="PoppinsSemiBold"
                                style={[
                                    styles.labelText,
                                    isSelected && styles.activeLabelText,
                                ]}
                                numberOfLines={1}
                                adjustsFontSizeToFit
                                minimumFontScale={0.75}
                            >
                                {item.title}
                            </AppText>
                        </View>
                    </TouchableOpacity>
                )
            })}
        </View>
    )
}

export default React.memo(TopCategories)

const getStyles = (colors) =>
    StyleSheet.create({

        wrapper: {
            flexDirection: 'row',
            paddingHorizontal: H_PAD,
            paddingVertical: RF(4),
            backgroundColor: colors.background,
        },

        card: {
            width: CARD_WIDTH,
            height: CARD_HEIGHT,
            borderRadius: RF(12),
            overflow: 'hidden',
            backgroundColor: colors.card,
            borderWidth: 2,
            borderColor: 'transparent',
            // Subtle shadow
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 2,
        },

        activeCard: {
            borderColor: colors.primary,
            shadowColor: colors.primary,
            shadowOpacity: 0.3,
            elevation: 4,
        },

        image: {
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: '100%',
            height: '100%',
        },

        overlay: {
            ...StyleSheet.absoluteFillObject,
            backgroundColor: 'rgba(0,0,0,0.04)',
        },

        disabledOverlay: {
            ...StyleSheet.absoluteFillObject,
            backgroundColor: 'rgba(181, 178, 178, 0.6)',
        },

        /* ── Coming Soon — centered orange pill at top of card ── */
        comingSoonBadge: {
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            backgroundColor: colors.primary,
            paddingVertical: RF(5),
            // paddingHorizontal: RF(2),
            alignItems: 'center',
            justifyContent: 'center',
            marginHorizontal: RF(4),
            borderBottomLeftRadius: RF(10),
            borderBottomRightRadius: RF(10),
        },

        comingSoonText: {
            fontSize: RF(6),
            color: '#FFFFFF',
            letterSpacing: 0.2,
        },

        labelContainer: {
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: '#FFFFFF',
            paddingVertical: RF(5),
            paddingHorizontal: RF(4),
            alignItems: 'center',
            justifyContent: 'center',
        },

        activeLabelContainer: {
            backgroundColor: '#FFF4EB',
        },

        labelText: {
            fontSize: RF(9.5),
            color: '#1A1A1A',
            textAlign: 'center',
        },

        activeLabelText: {
            color: '#FF6A00',
        },
    })