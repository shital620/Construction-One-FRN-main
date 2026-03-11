import React, { useCallback, useMemo, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, LayoutChangeEvent } from 'react-native';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import CustomBackdrop from './CustomBackdrop';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../../shared/context/ThemeContext';
import { s, vs, fs, Fonts } from '../../../shared/constant';
import { Star, X } from 'lucide-react-native';
import CustomRangeSlider from '../ui/CustomRangeSlider';


const FilterSheet = ({ bottomSheetModalRef }) => {
    const { colors } = useTheme();
    const styles = useMemo(() => getStyles(colors), [colors]);
    const safeAreaInsets = useSafeAreaInsets();
    const snapPoints = useMemo(() => ['65%'], ['70%']);

    const [priceRange, setPriceRange] = useState([0, 10000]);
    const [selectedRating, setSelectedRating] = useState(4);
    const [deliveryTime, setDeliveryTime] = useState('Under 30 min');

    const handleSheetChanges = useCallback((index) => {
        // console.log('handleSheetChanges', index);
    }, []);

    const handleClose = useCallback(() => {
        bottomSheetModalRef.current?.dismiss();
    }, [bottomSheetModalRef]);

    const renderRating = () => (
        <View style={styles.ratingContainer}>
            {[1, 2, 3, 4, 5].map((star) => (
                <TouchableOpacity
                    key={star}
                    activeOpacity={0.7}
                    onPress={() => setSelectedRating(star)}
                >
                    <Star
                        size={fs(24)}
                        color={star <= selectedRating ? '#FFC107' : colors.border} 
                        fill={star <= selectedRating ? '#FFC107' : 'none'}
                        style={{ marginRight: s(8) }}
                    />
                </TouchableOpacity>
            ))}
            <Text style={[styles.ratingText, { color: colors.textSecondary }]}>({selectedRating}.0)</Text>
        </View>
    );

    const renderDeliveryOption = (option) => (
        <TouchableOpacity
            key={option}
            style={styles.radioRow}
            activeOpacity={0.7}
            onPress={() => setDeliveryTime(option)}
        >
            <View style={[styles.radioOuter, { borderColor: colors.textPrimary }]}>
                {deliveryTime === option && <View style={[styles.radioInner, { backgroundColor: colors.primary }]} />}
            </View>
            <Text style={[styles.radioText, { color: colors.textPrimary }]}>{option}</Text>
        </TouchableOpacity>
    );

    return (
        <BottomSheetModal
            ref={bottomSheetModalRef}
            index={0}
            snapPoints={snapPoints}
            backdropComponent={(props) => <CustomBackdrop {...props} />}
            backgroundStyle={{ backgroundColor: colors.background }} // Background of the sheet itself
            handleComponent={null}  //hide the indicater 
            enablePanDownToClose={true}
            statusBarTranslucent={true}
        >
            <BottomSheetView style={styles.container}>
                {/* Custom Dark Header - Fixed at Top */}
                <View style={[styles.header, { backgroundColor: colors.darkBlue }]}>
                    <Text style={[styles.title, { color: '#FFFFFF' }]}>Filter</Text>
                    <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
                        <X size={fs(15)} color={colors.textPrimary} />
                    </TouchableOpacity>
                </View>

                {/* Content */}
                <View style={[styles.contentContainer, { paddingBottom: safeAreaInsets.bottom + 20 }]}>
                    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                        {/* Price Range */}
                        <View style={styles.section}>
                            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Price Range</Text>
                            <Text style={[styles.priceValue, { color: colors.textPrimary }]}>
                                ₹{priceRange[0]} - ₹{priceRange[1]}
                            </Text>
                            <CustomRangeSlider
                                min={0}
                                max={10000}
                                onValueChange={setPriceRange}
                                colors={colors}
                            />
                        </View>

                        {/* Rating */}
                        <View style={styles.section}>
                            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Rating</Text>
                            {renderRating()}
                        </View>

                        {/* Delivery Time */}
                        <View style={styles.section}>
                            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Delivery Time</Text>
                            {['Under 30 min', 'Under 1 hour', 'Under 2 hour'].map(renderDeliveryOption)}
                        </View>
                    </ScrollView>

                    {/* Footer Buttons */}
                    <View style={styles.footer}>
                        <TouchableOpacity
                            style={[styles.btn, styles.btnOutline, { borderColor: colors.border }]}
                            onPress={() => {
                                setPriceRange([0, 10000]);
                                setSelectedRating(0);
                                setDeliveryTime('');
                            }}
                        >
                            <Text style={[styles.btnText, { color: colors.textPrimary }]}>Reset</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.btn, styles.btnFilled, { backgroundColor: colors.primary }]}
                            onPress={handleClose}
                        >
                            <Text style={[styles.btnText, { color: '#fff' }]}>Apply Filter</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </BottomSheetView>
        </BottomSheetModal>
    );
};

export default React.memo(FilterSheet);

const getStyles = (colors) => StyleSheet.create({
    container: {
        flex: 1,
        borderTopLeftRadius: s(15),
        borderTopRightRadius: s(15),
        overflow: 'hidden',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: s(20),
        paddingVertical: vs(16),
    },
    title: {
        fontSize: fs(18),
        fontFamily: Fonts.InterBold,
    },
    closeButton: {
        padding: s(3),
        backgroundColor: colors.card,
        borderRadius: s(4),
    },
    contentContainer: {
        flex: 1,
        backgroundColor: colors.background,
    },
    scrollContent: {
        paddingHorizontal: s(20),
        paddingTop: vs(20),
    },
    section: {
        marginBottom: vs(20),
    },
    sectionTitle: {
        fontSize: fs(16),
        fontFamily: Fonts.InterSemiBold,
        marginBottom: vs(12),
    },
    priceValue: {
        fontSize: fs(14),
        fontFamily: Fonts.InterMedium,
        marginBottom: vs(12),
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    ratingText: {
        fontSize: fs(14),
        fontFamily: Fonts.InterMedium,
        marginLeft: s(8),
    },
    radioRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: vs(16),
    },
    radioOuter: {
        width: s(20),
        height: s(20),
        borderRadius: s(10),
        borderWidth: 2,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: s(12),
    },
    radioInner: {
        width: s(10),
        height: s(10),
        borderRadius: s(5),
    },
    radioText: {
        fontSize: fs(14),
        fontFamily: Fonts.InterMedium,
    },
    footer: {
        flexDirection: 'row',
        gap: s(16),
        paddingHorizontal: s(20),
        marginTop: 'auto',
    },
    btn: {
        flex: 1,
        height: vs(48),
        borderRadius: s(12),
        justifyContent: 'center',
        alignItems: 'center',
    },
    btnOutline: {
        borderWidth: 1,
    },
    btnFilled: {},
    btnText: {
        fontSize: fs(14),
        fontFamily: Fonts.InterSemiBold,
    },
});
