// import React, { useMemo } from 'react'
// import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
// import { useTheme } from '../../../shared/context/ThemeContext'
// import { ChevronRight } from 'lucide-react-native'

// const FloatingTrackingCard = ({ onPress }) => {

//     const { colors, isDark } = useTheme()
//     const styles = useMemo(() => getStyles(colors, isDark), [colors, isDark])

//     return (
//         <TouchableOpacity
//             activeOpacity={0.92}
//             style={styles.container}
//             onPress={onPress}
//         >
//             <View style={styles.row}>

//                 {/* Left Icon Circle */}
//                 <View style={styles.iconWrapper}>
//                     <Text style={styles.icon}>🛵</Text>
//                 </View>

//                 {/* Text Content */}
//                 <View style={styles.textContainer}>
//                     <Text style={styles.title}>
//                         Arriving in 10 mins
//                     </Text>
//                     <Text style={styles.subtitle}>
//                         Tap to track your order live
//                     </Text>
//                 </View>

//                 {/* Arrow */}
//                 <ChevronRight
//                     size={28}
//                     color={isDark ? colors.textPrimary : '#fff'}
//                 />

//             </View>
//         </TouchableOpacity>
//     )
// }

// export default FloatingTrackingCard

// const getStyles = (colors, isDark) =>
//     StyleSheet.create({

//         container: {
//             position: 'absolute',
//             bottom: 28,
//             alignSelf: 'center',
//             width: '70%',
//             paddingVertical: 10,
//             paddingHorizontal: 12,
//             borderRadius: 24,

//             backgroundColor: isDark
//                 ? colors.card
//                 : colors.primary,

//             elevation: 18,
//             shadowColor: '#000',
//             shadowOpacity: isDark ? 0.7 : 0.3,
//             shadowRadius: 16,
//             shadowOffset: { width: 0, height: 10 },
//         },

//         row: {
//             flexDirection: 'row',
//             alignItems: 'center',
//         },

//         iconWrapper: {
//             width: 44,
//             height: 44,
//             borderRadius: 22,
//             justifyContent: 'center',
//             alignItems: 'center',
//             marginRight: 14,

//             backgroundColor: isDark
//                 ? colors.surfaceLight
//                 : 'rgba(255,255,255,0.2)',
//         },

//         icon: {
//             fontSize: 20,
//         },

//         textContainer: {
//             flex: 1,
//         },

//         title: {
//             fontSize: 16,
//             fontWeight: '700',
//             color: isDark ? colors.textPrimary : '#FFFFFF',
//             letterSpacing: 0.3,
//         },

//         subtitle: {
//             fontSize: 13,
//             marginTop: 4,
//             color: isDark
//                 ? colors.textSecondary
//                 : 'rgba(255,255,255,0.85)',
//         },
//     })





import React, { useMemo } from 'react'
import {
    View,
    Text,
    StyleSheet,
    Dimensions,
} from 'react-native'
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
    runOnJS,
} from 'react-native-reanimated'
import {
    Gesture,
    GestureDetector,
} from 'react-native-gesture-handler'
import { useTheme } from '../../../shared/context/ThemeContext'
import { ChevronRight } from 'lucide-react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { s, vs, fs } from '../../../shared/constant'
const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } =
    Dimensions.get('window')

const CARD_WIDTH_PERCENT = 0.7
const CARD_HEIGHT = 80
const TAB_BAR_HEIGHT = 60

const FloatingTrackingCard = ({ onPress }) => {
    const { colors, isDark } = useTheme()
    const insets = useSafeAreaInsets()

    const styles = useMemo(
        () => getStyles(colors, isDark),
        [colors, isDark]
    )

    const CARD_WIDTH = SCREEN_WIDTH * CARD_WIDTH_PERCENT

    const translateX = useSharedValue(0)
    const translateY = useSharedValue(0)
    const startX = useSharedValue(0)
    const startY = useSharedValue(0)

    const panGesture = Gesture.Pan()
        .onStart(() => {
            startX.value = translateX.value
            startY.value = translateY.value
        })
        .onUpdate((event) => {
            let nextX = startX.value + event.translationX
            let nextY = startY.value + event.translationY

            /* -------- Horizontal Limit -------- */
            const horizontalLimit =
                (SCREEN_WIDTH - CARD_WIDTH) / 2

            nextX = Math.max(
                -horizontalLimit,
                Math.min(horizontalLimit, nextX)
            )

            /* -------- Vertical Limit with Extra Margin -------- */

            /* -------- Vertical Limit with Proper Bottom Margin -------- */

            const BASE_BOTTOM = 78
            const EXTRA_MARGIN = 25  // jitna pehle rukwana hai

            // Max upward movement (top se pehle rukega)
            const maxUp =
                SCREEN_HEIGHT -
                CARD_HEIGHT -
                BASE_BOTTOM -
                insets.top -
                EXTRA_MARGIN

            // Max downward movement (tab ke upar rukega properly)
            const maxDown =
                TAB_BAR_HEIGHT +
                insets.bottom +
                EXTRA_MARGIN -
                BASE_BOTTOM   // 👈 important fix

            nextY = Math.max(
                -maxUp,
                Math.min(maxDown, nextY)
            )

            translateX.value = nextX
            translateY.value = nextY
        })
        .onEnd(() => {
            translateX.value = withSpring(translateX.value)
            translateY.value = withSpring(translateY.value)
        })

    const tapGesture = Gesture.Tap()
        .maxDuration(250)
        .onEnd((_event, success) => {
            if (success && onPress) {
                runOnJS(onPress)()
            }
        })

    const gesture = Gesture.Simultaneous(
        panGesture,
        tapGesture
    )

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [
            { translateX: translateX.value },
            { translateY: translateY.value },
        ],
    }))

    return (
        <GestureDetector gesture={gesture}>
            <Animated.View style={[styles.container, animatedStyle]}>
                <View style={styles.row}>
                    <View style={styles.iconWrapper}>
                        <Text style={styles.icon}>🛵</Text>
                    </View>

                    <View style={styles.textContainer}>
                        <Text style={styles.title}>
                            Arriving in 10 mins
                        </Text>
                        <Text style={styles.subtitle}>
                            Tap to track your order live
                        </Text>
                    </View>

                    <ChevronRight
                        size={28}
                        color={isDark ? colors.textPrimary : '#fff'}
                    />
                </View>
            </Animated.View>
        </GestureDetector>
    )
}

export default React.memo(FloatingTrackingCard)


const getStyles = (colors, isDark) =>
    StyleSheet.create({
        container: {
            position: 'absolute',
            bottom: vs(28),
            alignSelf: 'center',
            width: '70%',
            paddingVertical: vs(10),
            paddingHorizontal: s(12),
            borderRadius: s(24),
            backgroundColor: isDark
                ? colors.card
                : colors.primary,
            zIndex: 9999,
            elevation: 999,
            shadowColor: '#000',
            shadowOpacity: isDark ? 0.7 : 0.3,
            shadowRadius: s(16),
            shadowOffset: { width: 0, height: vs(10) },
        },

        row: {
            flexDirection: 'row',
            alignItems: 'center',
        },

        iconWrapper: {
            width: s(44),
            height: s(44),
            borderRadius: s(22),
            justifyContent: 'center',
            alignItems: 'center',
            marginRight: s(14),
            backgroundColor: isDark
                ? colors.surfaceLight
                : 'rgba(255,255,255,0.2)',
        },

        icon: {
            fontSize: fs(20),
        },

        textContainer: {
            flex: 1,
        },

        title: {
            fontSize: fs(16),
            fontWeight: '700',
            color: isDark
                ? colors.textPrimary
                : '#FFFFFF',
        },

        subtitle: {
            fontSize: fs(13),
            marginTop: vs(4),
            color: isDark
                ? colors.textSecondary
                : 'rgba(255,255,255,0.85)',
        },
    })