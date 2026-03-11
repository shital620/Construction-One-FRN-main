import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList, Keyboard } from 'react-native';
import MainView from '../../../shared/components/layout/MainView';
import CustomHeader from '../../../shared/components/layout/CustomHeader';
import SearchBar from '../../../shared/components/home/SearchBar';
import { useTheme } from '../../../shared/context/ThemeContext';
import { s, vs, fs, Fonts, Images } from '../../../shared/constant';
import { ArrowUpRight } from 'lucide-react-native';
import TrendingCards from '../../../shared/components/customCards/TrendingCards';
import { dummyImage } from '../../../shared/constant/images';
import FilterSheet from '../../../shared/components/bottomsheetmodal/FilterSheet';
import { useRef, useCallback, useEffect } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';

// Dummy Data
const trendingSearches = [
    "Cement OPC 53",
    "Red bricks price",
    "AAC blocks",
    "TMT steel bars",
    "River sand",
    "Foundation material"
];

const popularSearches = [
    {
        id: '1',
        title: 'Prime Cement',
        weight: '50 kg Bag',
        price: '395',
        oldPrice: '420',
        rating: '4.8',
        isTrending: true,
        seller: 'Ramesh Trades',
        image: dummyImage.cement,
    },
    {
        id: '2',
        title: 'Prime Cement',
        weight: '50 kg Bag',
        price: '395',
        oldPrice: '420',
        rating: '4.8',
        discount: 6,
        isTrending: false,
        seller: 'Ramesh Trades',
        image: dummyImage.cement2,
    },
    {
        id: '3',
        title: 'Prime Cement',
        weight: '50 kg Bag',
        price: '395',
        oldPrice: '420',
        rating: '4.8',
        discount: 6,
        isTrending: false,
        seller: 'Ramesh Trades',
        image: dummyImage.cement2,
    },
    {
        id: '4',
        title: 'Prime Cement',
        weight: '50 kg Bag',
        price: '395',
        oldPrice: '420',
        rating: '4.8',
        discount: 6,
        isTrending: false,
        seller: 'Ramesh Trades',
        image: dummyImage.matrial,
    }
];

const UserSearch = () => {
    const { colors } = useTheme();
    const styles = useMemo(() => getStyles(colors), [colors]);
    const navigation = useNavigation();
    const route = useRoute();
    const [query, setQuery] = useState(route.params?.voiceQuery || '');

    useEffect(() => {
        if (route.params?.voiceQuery) {
            setQuery(route.params.voiceQuery);
            navigation.setParams({ voiceQuery: undefined });
        }
    }, [route.params?.voiceQuery]);

    const [activeTrending, setActiveTrending] = useState(trendingSearches[0]);

    const bottomSheetModalRef = useRef(null);
    const handlePresentModalPress = useCallback(() => {
        Keyboard.dismiss()
        bottomSheetModalRef.current?.present();

    }, []);


    const renderTrendingChip = (text) => {
        const isActive = activeTrending === text;
        return (
            <TouchableOpacity
                key={text}
                style={[
                    styles.chip,
                    isActive && { backgroundColor: colors.primary, borderColor: colors.primary }
                ]}
                onPress={() => setActiveTrending(text)}
            >
                <Text style={[
                    styles.chipText,
                    isActive && { color: '#FFFFFF' }
                ]}>{text}</Text>
                <ArrowUpRight
                    size={fs(14)}
                    color={isActive ? '#FFFFFF' : colors.textSecondary}
                />
            </TouchableOpacity>
        );
    };

    return (
        <MainView topSafe={true} bottomSafe={true} backgroundColor={colors.background}>
            <CustomHeader title="Search" />

            <SearchBar
                showQrCode={false}
                value={query}
                onChangeText={setQuery}
                onPressFilter={handlePresentModalPress}
                onPressMic={async () => {
                    const { startVoiceSearch } = require('../../../shared/services/voiceSearchService');
                    const text = await startVoiceSearch();
                    if (text) {
                        setQuery(text);
                    }
                }}
            />

            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

                {/* Trending Searches */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Trending Searches</Text>
                    <View style={styles.chipContainer}>
                        {trendingSearches.map(renderTrendingChip)}
                    </View>
                </View>

                {/* Popular Searches */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Popular Searches</Text>
                    <FlatList
                        data={popularSearches}
                        keyExtractor={item => item.id}
                        renderItem={({ item }) => (
                            <View style={styles.cardWrapper}>
                                <TrendingCards item={item} />
                            </View>
                        )}
                        scrollEnabled={false} // Since it's inside ScrollView
                        numColumns={2}
                        columnWrapperStyle={styles.columnWrapper}
                    />
                </View>

            </ScrollView>

            <FilterSheet bottomSheetModalRef={bottomSheetModalRef} />

        </MainView>
    );
};

const getStyles = (colors) => StyleSheet.create({
    content: {
        paddingHorizontal: s(16),
        paddingBottom: vs(40),
    },
    section: {
        marginTop: vs(20),
    },
    sectionTitle: {
        fontSize: fs(16),
        fontFamily: Fonts.InterSemiBold,
        color: colors.textPrimary,
        marginBottom: vs(12),
    },
    chipContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: s(8),
    },
    chip: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: s(12),
        paddingVertical: vs(8),
        borderRadius: s(20),
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
        gap: s(4),
    },
    chipText: {
        fontSize: fs(12),
        fontFamily: Fonts.InterMedium,
        color: colors.textSecondary,
    },
    columnWrapper: {
        justifyContent: 'space-between',
    },
    cardWrapper: {
        marginBottom: vs(12),
        // flex: 0.5, // Ensure cards take up equal half width
        // alignItems: 'center'
    }
});

export default UserSearch;
