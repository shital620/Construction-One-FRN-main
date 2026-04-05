import React, { useMemo, useCallback, useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    TextInput,
    ActivityIndicator,
} from 'react-native';
import BottomSheet, { BottomSheetFlatList } from '@gorhom/bottom-sheet';
import { useTheme } from '../../../shared/context/ThemeContext';
import { getCitySuggestions } from './getCitySuggestions';
import Icon from '@react-native-vector-icons/ionicons';

const POPULAR_CITIES = [
    'New Delhi',
    'Mumbai',
    'Bengaluru',
    'Kolkata',
    'Hyderabad',
    'Pune',
];

const CitySelectionModal = ({ bottomSheetRef, onSelectCity }) => {
    const theme = useTheme();
    const { colors = {} } = theme || {};
    const snapPoints = useMemo(() => ['90%'], []);
    const styles = useMemo(() => createStyles(colors), [colors]);

    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const timer = setTimeout(async () => {
            if (query.length > 1) {
                setLoading(true);
                const data = await getCitySuggestions(query);
                setResults(data);
                setLoading(false);
            } else {
                setResults([]);
            }
        }, 350);

        return () => clearTimeout(timer);
    }, [query]);

    const renderItem = useCallback(
        ({ item }) => {
            const cityName = typeof item === 'string' ? item : item.title;

            return (
                <TouchableOpacity
                    style={styles.listItem}
                    onPress={() => {
                        onSelectCity(cityName);
                        bottomSheetRef.current?.close();
                    }}
                >
                    <Icon name="location-outline" size={18} color={colors.primary} />
                    <View style={{ marginLeft: 12 }}>
                        <Text style={styles.cityTitle}>{cityName}</Text>
                        {item.subtitle && (
                            <Text style={styles.citySubtitle}>{item.subtitle}</Text>
                        )}
                    </View>
                </TouchableOpacity>
            );
        },
        [onSelectCity]
    );

    const dataToShow = query.length > 1 ? results : POPULAR_CITIES;

    return (
        <BottomSheet
            ref={bottomSheetRef}
            index={-1}
            snapPoints={snapPoints}
            enablePanDownToClose
            backgroundStyle={styles.sheetBg}
        >
            <View style={styles.container}>

                {/* Header */}
                <Text style={styles.heading}>Select your city</Text>

                {/* Search Bar */}
                <View style={styles.searchBox}>
                    <Icon name="search-outline" size={18} color={colors.textSecondary} />
                    <TextInput
                        placeholder="Search for city"
                        placeholderTextColor={colors.textSecondary}
                        value={query}
                        onChangeText={setQuery}
                        style={styles.searchInput}
                    />
                    {loading && (
                        <ActivityIndicator size="small" color={colors.primary} />
                    )}
                </View>

                {/* Current Location */}
                <TouchableOpacity style={styles.currentLocation}>
                    <Icon name="navigate-outline" size={18} color={colors.primary} />
                    <Text style={styles.currentLocationText}>
                        Use current location
                    </Text>
                </TouchableOpacity>

                {/* Section Title */}
                {!query && (
                    <Text style={styles.sectionTitle}>Popular cities</Text>
                )}

                <BottomSheetFlatList
                    data={dataToShow}
                    keyExtractor={(item) =>
                        typeof item === 'string' ? item : item.id
                    }
                    renderItem={renderItem}
                    showsVerticalScrollIndicator={false}
                />
            </View>
        </BottomSheet>
    );
};

export default CitySelectionModal;

const createStyles = (colors) =>
    StyleSheet.create({
        sheetBg: {
            backgroundColor: colors.background,
            borderTopLeftRadius: 28,
            borderTopRightRadius: 28,
        },
        container: {
            paddingHorizontal: 20,
            paddingTop: 20,
            flex: 1,
        },
        heading: {
            fontSize: 20,
            fontWeight: '700',
            color: colors.textPrimary,
            marginBottom: 16,
        },
        searchBox: {
            height: 48,
            borderRadius: 24,
            backgroundColor: colors.surface,
            paddingHorizontal: 16,
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 16,
        },
        searchInput: {
            flex: 1,
            marginLeft: 8,
            fontSize: 15,
            color: colors.textPrimary,
        },
        currentLocation: {
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 20,
        },
        currentLocationText: {
            marginLeft: 8,
            fontSize: 14,
            fontWeight: '600',
            color: colors.primary,
        },
        sectionTitle: {
            fontSize: 13,
            color: colors.textSecondary,
            marginBottom: 10,
        },
        listItem: {
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: 14,
            borderBottomWidth: 0.5,
            borderBottomColor: colors.border,
        },
        cityTitle: {
            fontSize: 15,
            fontWeight: '600',
            color: colors.textPrimary,
        },
        citySubtitle: {
            fontSize: 13,
            color: colors.textSecondary,
            marginTop: 2,
        },
    });