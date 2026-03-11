import React, { forwardRef, useMemo, useState } from 'react'
import {
    View,
    StyleSheet,
    TouchableOpacity,
    TextInput
} from 'react-native'
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet'
import { useTheme } from '../../context/ThemeContext'
import AppText from '../ui/AppText'
import { s, vs, fs } from '../../constant'
import { X, Star } from 'lucide-react-native'
const SearchFilterSheet = forwardRef(({ onApply }, ref) => {

    const { colors, isDark } = useTheme()
    const styles = useMemo(() => createStyles(colors, isDark), [colors, isDark])

    const snapPoints = useMemo(() => ['60%'], [])

    const [nearest, setNearest] = useState('')
    const [farthest, setFarthest] = useState('')
    const [rating, setRating] = useState(0)
    const [deliveryTime, setDeliveryTime] = useState(null)

    const handleReset = () => {
        setNearest('')
        setFarthest('')
        setRating(0)
        setDeliveryTime(null)
    }

    const handleApply = () => {
        onApply?.({ nearest, farthest, rating, deliveryTime })
        ref?.current?.close()
    }

    return (
        <BottomSheet
            ref={ref}
            index={-1}
            snapPoints={snapPoints}
            enablePanDownToClose
            enableContentPanningGesture={false}
            handleComponent={() => null}
            backgroundStyle={{
                backgroundColor: colors.card,
                borderTopLeftRadius: 22,
                borderTopRightRadius: 22,
            }}
        // handleIndicatorStyle={{
        //     backgroundColor: colors.border,
        //     width: 60,
        // }}
        >

            <BottomSheetView style={styles.container}>

                {/* HEADER */}
                <View style={styles.header}>
                    <AppText style={styles.headerTitle}>
                        Filter
                    </AppText>

                    <TouchableOpacity onPress={() => ref?.current?.close()} style={{ backgroundColor: colors.background, borderRadius: 10, padding: 5 }}>
                        <X size={18} color={colors.text} />
                    </TouchableOpacity>
                </View>

                {/* ================= DISTANCE ================= */}

                <AppText style={styles.sectionTitle}>Distance</AppText>

                <View style={styles.distanceHeaderRow}>
                    <View>
                        <AppText style={styles.smallLabel}>Nearest</AppText>
                        <View style={styles.kmValueBox}>
                            <TextInput
                                value={nearest}
                                onChangeText={setNearest}
                                keyboardType="numeric"
                                style={styles.kmInput}
                                placeholder="0"
                                placeholderTextColor={colors.textMuted}
                            />
                            <AppText style={styles.kmOutside}>km</AppText>
                        </View>
                    </View>

                    <AppText style={styles.dash}>—</AppText>

                    <View>
                        <AppText style={styles.smallLabel}>Farthest</AppText>
                        <View style={styles.kmValueBox}>
                            <TextInput
                                value={farthest}
                                onChangeText={setFarthest}
                                keyboardType="numeric"
                                style={styles.kmInput}
                                placeholder="10"
                                placeholderTextColor={colors.textMuted}
                            />
                            <AppText style={styles.kmOutside}>km</AppText>
                        </View>
                    </View>
                </View>

                {/* RATING */}
                <AppText style={styles.sectionTitle}>Rating</AppText>

                <View style={styles.ratingRow}>
                    {[1, 2, 3, 4, 5].map((star) => (
                        <TouchableOpacity key={star} onPress={() => setRating(star)}>
                            <Star
                                size={22}
                                color={star <= rating ? '#F59E0B' : colors.border}
                                fill={star <= rating ? '#F59E0B' : 'transparent'}
                            />
                        </TouchableOpacity>
                    ))}

                    <AppText style={styles.ratingText}>
                        ({rating.toFixed(1)})
                    </AppText>
                </View>

                <View style={styles.progressTrack}>
                    <View style={[styles.progressFill, { width: `${(rating / 5) * 100}%` }]} />
                    <View style={[styles.progressThumb, { left: `${(rating / 5) * 100}%`, transform: [{ translateX: -6 }] }]} />
                </View>

                {/* DELIVERY TIME */}
                <AppText style={styles.sectionTitle}>
                    Delivery Time
                </AppText>

                {['Under 30 min', 'Under 1 hour', 'Under 2 hour'].map((item) => (
                    <TouchableOpacity
                        key={item}
                        style={styles.radioRow}
                        onPress={() => setDeliveryTime(item)}
                    >
                        <View style={[
                            styles.radioOuter,
                            deliveryTime === item && styles.radioActive
                        ]} />
                        <AppText style={styles.radioText}>
                            {item}
                        </AppText>
                    </TouchableOpacity>
                ))}

                {/* BUTTONS */}
                <View style={styles.buttonRow}>
                    <TouchableOpacity
                        style={styles.resetBtn}
                        onPress={handleReset}
                    >
                        <AppText style={styles.resetText}>
                            Reset
                        </AppText>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.applyBtn}
                        onPress={handleApply}
                    >
                        <AppText style={styles.applyText}>
                            Apply Filter
                        </AppText>
                    </TouchableOpacity>
                </View>

            </BottomSheetView>
        </BottomSheet>
    )
})

export default SearchFilterSheet
const createStyles = (colors, isDark) =>
    StyleSheet.create({

        container: {
            flex: 1,
            paddingHorizontal: s(20),
            paddingTop: vs(10),
        },

        /* ================= HEADER ================= */

        header: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingVertical: vs(16),
            paddingHorizontal: s(16),
            marginBottom: vs(20),

            backgroundColor: colors.textPrimary,

            borderTopLeftRadius: 22,
            borderTopRightRadius: 22,

            marginHorizontal: -20,
            marginTop: -10,
        },

        headerTitle: {
            fontSize: fs(16),
            fontWeight: '700',
            color: colors.card
        },

        /* ================= SECTION TITLE ================= */

        sectionTitle: {
            fontSize: fs(15),
            fontWeight: '600',
            marginTop: vs(14),
            marginBottom: vs(10),
            color: colors.textPrimary
        },

        /* ================= DISTANCE ================= */

        distanceRow: {
            flexDirection: 'row',
            justifyContent: 'space-between'
        },

        kmInputBox: {
            width: '30%'

        },

        smallLabel: {
            fontSize: fs(12),
            marginBottom: vs(4),
            color: colors.textSecondary
        },

        input: {
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: 12,
            paddingHorizontal: 14,
            paddingVertical: 10,
            backgroundColor: isDark
                ? colors.surfaceLight
                : colors.surface,
            color: colors.textPrimary,
            fontSize: fs(14)
        },

        kmLabel: {
            position: 'absolute',
            right: 18,
            top: 37,
            fontSize: fs(12),
            color: colors.textSecondary
        },

        /* ================= RATING ================= */

        ratingRow: {
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: vs(6)
        },

        ratingText: {
            marginLeft: 8,
            fontSize: fs(13),
            color: colors.textSecondary
        },

        /* ================= DELIVERY TIME ================= */
        radioRow: {
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: vs(16),
            paddingHorizontal: s(12),
            borderRadius: 12,
            marginBottom: vs(6),
        },

        radioOuter: {
            width: 20,
            height: 20,
            borderRadius: 10,
            borderWidth: 2,
            borderColor: colors.textSecondary,
            marginRight: 12,
            alignItems: 'center',
            justifyContent: 'center'
        },

        radioActive: {
            borderColor: colors.primary,
            backgroundColor: colors.primary
        },

        radioText: {
            fontSize: fs(14),
            color: colors.textPrimary
        },

        /* ================= BUTTONS ================= */

        buttonRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: vs(26),
            marginBottom: vs(10)
        },

        resetBtn: {
            flex: 1,
            paddingVertical: vs(14),
            borderRadius: 16,
            backgroundColor: '#F8FAFC',
            alignItems: 'center',
            marginRight: 12
        },

        resetText: {
            color: '#000000',
            fontWeight: '600'
        },

        applyBtn: {
            flex: 1,
            paddingVertical: vs(14),
            borderRadius: 16,
            backgroundColor: colors.primary,
            alignItems: 'center',
        },

        applyText: {
            color: '#FFFFFF',
            fontWeight: '600'
        }
        ,
        distanceHeaderRow: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
        },

        kmValueBox: {
            flexDirection: 'row',
            alignItems: 'center',
        },

        kmInput: {
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: 8,
            paddingHorizontal: 12,
            paddingVertical: 6,
            backgroundColor: colors.surface,
            color: colors.textPrimary,
            fontSize: fs(14),
            minWidth: 50,
            maxWidth: 100,
            textAlign: 'center'
        },

        kmOutside: {
            marginLeft: 6,
            fontSize: fs(13),
            color: colors.textSecondary
        },

        dash: {
            marginHorizontal: 8,
            fontSize: fs(16),
            color: colors.textSecondary
        },

        progressTrack: {
            height: 4,
            backgroundColor: colors.gray100,
            borderRadius: 4,
            marginTop: vs(12),
            position: 'relative'
        },

        progressFill: {
            height: 4,
            width: '40%',
            backgroundColor: colors.primary,
            borderRadius: 4,
        },

        progressThumb: {
            position: 'absolute',
            top: -4,
            left: '40%',
            width: 12,
            height: 12,
            borderRadius: 6,
            backgroundColor: colors.primary,
        },
    })