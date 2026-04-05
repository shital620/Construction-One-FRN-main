import React, { useState, useMemo, useCallback, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    TextInput,
    FlatList,
    Image,
    ActivityIndicator,
} from 'react-native';
import BottomSheet, {
    BottomSheetBackdrop,
    BottomSheetFlatList,
} from '@gorhom/bottom-sheet';
import Icon from '@react-native-vector-icons/ionicons';
import { useTheme } from '../../../shared/context/ThemeContext';
import { fs, s, vs, Fonts } from '../../../shared/constant';
import { getCitySuggestions } from '../component/getCitySuggestions';

const TOP_CITIES = [
    { id: '1', name: 'New Delhi', icon: 'business-outline' },
    { id: '2', name: 'Mumbai', icon: 'home-outline' },
    { id: '3', name: 'Bengaluru', icon: 'trail-sign-outline' },
    { id: '4', name: 'Kolkata', icon: 'map-outline' },
    { id: '5', name: 'Hyderabad', icon: 'restaurant-outline' },
    { id: '6', name: 'Ahmedabad', icon: 'planet-outline' },
];

const OTHER_CITIES_DATA = [
    'Agra', 'Ahmedabad', 'Ahmednagar', 'Ajmer', 'Akola', 'Aligarh', 'Alwar', 'Ambala', 'Amritsar', 'Aurangabad',
    'Bareilly', 'Belgaum', 'Bhavnagar', 'Bhiwandi', 'Bhopal', 'Bhubaneswar', 'Bikaner', 'Bilaspur', 'Bokaro', 'Chandigarh',
    'Coimbatore', 'Cuttack', 'Dehradun', 'Dhanbad', 'Dhule', 'Durgapur', 'Erode', 'Faridabad', 'Firozabad', 'Gandhinagar',
    'Ghaziabad', 'Gorakhpur', 'Gulbarga', 'Guntur', 'Gurgaon', 'Guwahati', 'Gwalior', 'Hubli', 'Indore', 'Jabalpur',
    'Jaipur', 'Jalandhar', 'Jalgaon', 'Jamnagar', 'Jamshedpur', 'Jhansi', 'Jodhpur', 'Junagadh', 'Kakinada', 'Kalyan-Dombivli',
    'Kanpur', 'Kochi', 'Kolhapur', 'Kollam', 'Korba', 'Kota', 'Kozhikode', 'Kurnool', 'Latur', 'Lucknow',
    'Ludhiana', 'Madurai', 'Malegaon', 'Mangalore', 'Mathura', 'Meerut', 'Moradabad', 'Mysore', 'Nagpur', 'Nashik',
    'Navasari', 'Nellore', 'Noida', 'Panvel', 'Patiala', 'Patna', 'Pimpri-Chinchwad', 'Pondicherry', 'Pune', 'Raipur',
    'Rajkot', 'Rajahmundry', 'Ranchi', 'Ratlam', 'Rohtak', 'Rourkela', 'Sangli', 'Saharanpur', 'Salem', 'Sangli-Miraj & Kupwad',
    'Satara', 'Shahjahanpur', 'Shimla', 'Siliguri', 'Solapur', 'Sonipat', 'Srinagar', 'Surat', 'Thane', 'Thiruvananthapuram',
    'Thrissur', 'Tiruchirappalli', 'Tirunelveli', 'Tirupati', 'Tirupur', 'Tumkur', 'Udaipur', 'Ujjain', 'Ulhasnagar', 'Vadodara',
    'Varanasi', 'Vasai-Virar', 'Vijayawada', 'Visakhapatnam', 'Warangal'
];

const PAGE_SIZE = 10;

const CitySelectionModal = ({
    bottomSheetRef,
    onSelectCity,
    onChange,
}) => {
    const theme = useTheme();
    const { colors = {} } = theme || {};
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [page, setPage] = useState(1);
    const [displayedCities, setDisplayedCities] = useState([]);

    const snapPoints = useMemo(() => ['85%'], []);

    useEffect(() => {
        // Initial load of first 10 cities
        setDisplayedCities(OTHER_CITIES_DATA.slice(0, PAGE_SIZE));
    }, []);

    const loadMoreCities = useCallback(() => {
        if (searchQuery.length > 0) return; // Don't load more during search

        const nextBatch = OTHER_CITIES_DATA.slice(0, (page + 1) * PAGE_SIZE);
        if (nextBatch.length > displayedCities.length) {
            setDisplayedCities(nextBatch);
            setPage(p => p + 1);
        }
    }, [page, displayedCities, searchQuery]);

    const handleSearch = useCallback(async (text) => {
        setSearchQuery(text);
        if (text.length > 1) {
            setIsLoading(true);
            const suggestions = await getCitySuggestions(text);
            setSearchResults(suggestions);
            setIsLoading(false);
        } else {
            setSearchResults([]);
        }
    }, []);

    const renderBackdrop = useCallback(
        (props) => (
            <BottomSheetBackdrop
                {...props}
                disappearsOnIndex={-1}
                appearsOnIndex={0}
                opacity={0.5}
            />
        ),
        []
    );

    const styles = useMemo(() => getStyles(colors), [colors]);

    const renderTopCity = ({ item }) => (
        <TouchableOpacity
            style={styles.topCityItem}
            onPress={() => {
                onSelectCity(item.name);
                bottomSheetRef.current?.close();
            }}
        >
            <View style={styles.topCityIconWrap}>
                <Icon name={item.icon} size={fs(32)} color={colors.textPrimary} />
            </View>
            <Text style={styles.topCityName}>{item.name}</Text>
        </TouchableOpacity>
    );

    const renderOtherCity = ({ item }) => {
        const cityName = typeof item === 'string' ? item : item.title;
        return (
            <TouchableOpacity
                style={styles.otherCityItem}
                onPress={() => {
                    onSelectCity(cityName);
                    bottomSheetRef.current?.close();
                }}
            >
                <Text style={styles.otherCityText}>{cityName}</Text>
            </TouchableOpacity>
        );
    };

    const ListHeader = () => (
        <View style={styles.listHeader}>
            {/* Top Cities Grid */}
            <Text style={styles.sectionTitle}>Top cities</Text>
            <View style={styles.topCitiesGrid}>
                {TOP_CITIES.map(city => (
                    <View key={city.id} style={styles.topCityCell}>
                        {renderTopCity({ item: city })}
                    </View>
                ))}
            </View>

            <Text style={styles.sectionTitle}>Other cities</Text>
        </View>
    );

    return (
        <BottomSheet
            ref={bottomSheetRef}
            index={-1}
            snapPoints={snapPoints}
            enablePanDownToClose
            backdropComponent={renderBackdrop}
            backgroundStyle={styles.sheetBg}
            handleIndicatorStyle={styles.handle}
            onChange={onChange}
        >
            <View style={styles.header}>
                <Text style={styles.title}>Select a city</Text>
                <TouchableOpacity
                    style={styles.closeBtn}
                    onPress={() => bottomSheetRef.current?.close()}
                >
                    <Icon name="close" size={fs(24)} color={colors.background} />
                </TouchableOpacity>
            </View>

            <View style={styles.searchContainer}>
                <View style={styles.searchBox}>
                    <Icon name="search-outline" size={fs(20)} color={colors.primary} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search for a city"
                        placeholderTextColor={colors.textSecondary}
                        value={searchQuery}
                        onChangeText={handleSearch}
                    />
                    {isLoading && <ActivityIndicator size="small" color={colors.primary} />}
                </View>
            </View>

            <BottomSheetFlatList
                data={searchQuery.length > 0 ? searchResults : displayedCities}
                keyExtractor={(item) => typeof item === 'string' ? item : item.id}
                renderItem={renderOtherCity}
                ListHeaderComponent={searchQuery.length === 0 ? ListHeader : null}
                contentContainerStyle={styles.listContent}
                onEndReached={loadMoreCities}
                onEndReachedThreshold={0.5}
                showsVerticalScrollIndicator={false}
            />
        </BottomSheet>
    );
};

export default CitySelectionModal;

const getStyles = (colors) => StyleSheet.create({
    sheetBg: {
        backgroundColor: colors.card,
        borderTopLeftRadius: s(24),
        borderTopRightRadius: s(24),
    },
    handle: {
        backgroundColor: colors.border,
        width: s(40),
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: s(24),
        paddingTop: vs(10),
        paddingBottom: vs(15),
    },
    title: {
        fontSize: fs(20),
        fontFamily: Fonts.InterBold,
        color: colors.textPrimary,
    },
    closeBtn: {
        width: s(36),
        height: s(36),
        borderRadius: s(18),
        backgroundColor: colors.textPrimary,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        top: -vs(50),
        right: s(24),
        elevation: 10,
    },
    searchContainer: {
        paddingHorizontal: s(24),
        marginBottom: vs(20),
    },
    searchBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.background,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: s(12),
        paddingHorizontal: s(16),
        height: vs(50),
    },
    searchInput: {
        flex: 1,
        marginLeft: s(10),
        fontSize: fs(15),
        fontFamily: Fonts.InterRegular,
        color: colors.textPrimary,
    },
    listContent: {
        paddingHorizontal: s(24),
        paddingBottom: vs(40),
    },
    sectionTitle: {
        fontSize: fs(14),
        fontFamily: Fonts.InterSemiBold,
        color: colors.textSecondary,
        marginVertical: vs(16),
    },
    topCitiesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginHorizontal: -s(8),
    },
    topCityCell: {
        width: '33.33%',
        padding: s(8),
    },
    topCityItem: {
        alignItems: 'center',
        backgroundColor: colors.background,
        borderRadius: s(12),
        paddingVertical: vs(16),
        borderWidth: 1,
        borderColor: colors.border,
    },
    topCityIconWrap: {
        marginBottom: vs(8),
    },
    topCityName: {
        fontSize: fs(13),
        fontFamily: Fonts.InterMedium,
        color: colors.textPrimary,
        textAlign: 'center',
    },
    otherCityItem: {
        paddingVertical: vs(16),
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    otherCityText: {
        fontSize: fs(15),
        fontFamily: Fonts.InterMedium,
        color: colors.textPrimary,
    },
});