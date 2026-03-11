import React, { useMemo, useState, useRef, useCallback } from 'react';
import {
    View,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    Platform,
} from 'react-native';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import Ionicons from '@react-native-vector-icons/ionicons';

import MainView from '../../../shared/components/layout/MainView';
import CustomHeader from '../../../shared/components/layout/CustomHeader';
import AppText from '../../../shared/components/ui/AppText';
import ProductGrid from '../ProductGrid/ProductGrid';
import { useTheme } from '../../../shared/context/ThemeContext';
import { s, vs, fs, FONTS } from '../../../shared/constant';
import SortFilter from '../../../shared/components/common/SortFilter';

const ORDER_TYPES = ['Retail', 'Bulk'];

const BrandsResults = ({ route, navigation }) => {
    const { colors } = useTheme();
    const styles = useMemo(() => getStyles(colors), [colors]);

    const brandName = route?.params?.brandName || 'Brand';
    const [activeType, setActiveType] = useState('Bulk');

    const sortFilterRef = useRef(null);

    const openSortFilter = useCallback(() => {
        sortFilterRef.current?.present();
    }, []);

    const handleFilterApply = useCallback((filters) => {
        // TODO: apply filters to product grid
        console.log('Applied filters:', filters);
    }, []);

    return (
        <BottomSheetModalProvider>
            <MainView topSafe bottomSafe>
                <CustomHeader title={brandName} />

                {/* ── Retail / Bulk Toggle ── */}
                <View style={styles.toggleSection}>
                    <View style={styles.togglePill}>
                        {ORDER_TYPES.map((type) => (
                            <TouchableOpacity
                                key={type}
                                style={[
                                    styles.toggleBtn,
                                    activeType === type && styles.toggleBtnActive,
                                ]}
                                onPress={() => setActiveType(type)}
                                activeOpacity={0.85}
                            >
                                <AppText
                                    style={[
                                        styles.toggleText,
                                        activeType === type && styles.toggleTextActive,
                                    ]}
                                >
                                    {type}
                                </AppText>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* ── Sort Bar ── */}
                <View style={styles.sortRow}>
                    <TouchableOpacity style={styles.sortChip} activeOpacity={0.7} onPress={openSortFilter}>
                        <Ionicons name="options-outline" size={s(15)} color={colors.primary} />
                        <AppText style={styles.sortText}>Sort By</AppText>
                        <Ionicons name="chevron-down-outline" size={s(13)} color={colors.textSecondary} />
                    </TouchableOpacity>
                </View>

                {/* ── Product Grid ── */}
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.gridContainer}
                >
                    <ProductGrid orderType={activeType} />
                </ScrollView>
                <SortFilter ref={sortFilterRef} onApply={handleFilterApply} />
            </MainView>
        </BottomSheetModalProvider>
    );
};

export default BrandsResults;

const getStyles = (colors) =>
    StyleSheet.create({
        toggleSection: {
            marginTop: vs(16),
            backgroundColor: colors.primaryLight,
            paddingHorizontal: s(20),
            paddingVertical: vs(16),
        },
        togglePill: {
            flexDirection: 'row',
            backgroundColor: '#FFFFFF',
            borderRadius: s(100),
            padding: s(4),
            ...Platform.select({
                ios: {
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 3 },
                    shadowOpacity: 0.1,
                    shadowRadius: 8,
                },
                android: { elevation: 4 },
            }),
        },
        toggleBtn: {
            flex: 1,
            paddingVertical: vs(10),
            borderRadius: s(100),
            alignItems: 'center',
            justifyContent: 'center',
        },
        toggleBtnActive: {
            backgroundColor: colors.primary,
            ...Platform.select({
                ios: {
                    shadowColor: colors.primary,
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.45,
                    shadowRadius: 8,
                },
                android: { elevation: 6 },
            }),
        },
        toggleText: {
            fontSize: fs(14),
            fontFamily: FONTS.PoppinsMedium,
            color: colors.textSecondary,
        },
        toggleTextActive: {
            fontFamily: FONTS.PoppinsSemiBold,
            color: '#FFFFFF',
        },
        sortRow: {
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: s(16),
            paddingVertical: vs(10),
        },
        sortChip: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: s(5),
            borderWidth: 1.2,
            borderColor: colors.border,
            borderRadius: s(8),
            paddingHorizontal: s(12),
            paddingVertical: vs(7),
            backgroundColor: colors.surface,
        },
        sortText: {
            fontSize: fs(13),
            fontFamily: FONTS.PoppinsMedium,
            color: colors.textPrimary,
        },

        /* ── Grid ── */
        gridContainer: {
            paddingBottom: vs(30),
        },
    });
