import React, { useMemo } from 'react';
import {
    View,
    ScrollView,
    TouchableOpacity,
    Image,
    StyleSheet,
    FlatList,
} from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';

import MainView from '../../../shared/components/layout/MainView';
import CustomHeader from '../../../shared/components/layout/CustomHeader';
import AppText from '../../../shared/components/ui/AppText';
import SearchBar from '../../../shared/components/home/SearchBar';
import { useTheme } from '../../../shared/context/ThemeContext';
import { s, vs, fs, FONTS } from '../../../shared/constant';
import { vendor, categories } from '../../../shared/constant/images';

const CATEGORY_GROUPS = [
    {
        group: 'Building Material',
        items: [
            { label: 'Cement &\nConcrete', icon: 'cube-outline', image: vendor.cementIcon },
            { label: 'Bricks, Blocks &\nMasonry', icon: 'grid-outline', image: vendor.bricks },
            { label: 'Steel & Metals', icon: 'construct-outline', image: vendor.steel },
            { label: 'Wood, Plywood\n& Boards', icon: 'layers-outline', image: null },
            { label: 'Roofing\nWaterproofing\n& Insulation', icon: 'home-outline', image: null },
            { label: 'Sand, Stone &\nAggregates', icon: 'triangle-outline', image: vendor.sand },
            { label: 'Soil, Base &\nDrainage', icon: 'water-outline', image: null },
            { label: 'Finishing &\nDecorative', icon: 'color-palette-outline', image: vendor.paints },
        ],
    },
    {
        group: 'Plumbing & Sanitary',
        items: [
            { label: 'Pipes and\nFittings', icon: 'git-branch-outline', image: vendor.plumbing },
            { label: 'Sanitaryware', icon: 'water-outline', image: null },
            { label: 'Bath Fittings', icon: 'water-outline', image: null },
            { label: 'Water Storage\nSystems', icon: 'cube-outline', image: null },
            { label: 'Drainage\nSolution', icon: 'chevron-down-outline', image: null },
            { label: 'Kitchen Sink &\nAccessories', icon: 'restaurant-outline', image: null },
            { label: 'Plumbing Tools', icon: 'hammer-outline', image: null },
            { label: 'Bath\nAccessories', icon: 'rose-outline', image: null },
        ],
    },
    {
        group: 'Electrical & Lightning',
        items: [
            { label: 'Wires and\nCables', icon: 'flash-outline', image: vendor.electricity },
            { label: 'Switches &\nSockets', icon: 'toggle-outline', image: null },
            { label: 'Distribution\nBoards', icon: 'server-outline', image: null },
            { label: 'Indoor Lights', icon: 'bulb-outline', image: null },
            { label: 'Outdoor Lights', icon: 'sunny-outline', image: null },
            { label: 'Fans &\nAppliances', icon: 'radio-outline', image: null },
            { label: 'Tools &\nAccessories', icon: 'build-outline', image: null },
            { label: 'Safety Devices', icon: 'shield-outline', image: null },
        ],
    },
    {
        group: 'Hardware, Tools & Equipments',
        items: [
            { label: 'Hand Tools', icon: 'hammer-outline', image: null },
            { label: 'Power Tools', icon: 'flash-outline', image: null },
            { label: 'Fastners', icon: 'settings-outline', image: null },
            { label: 'Ladders &\nScaffoldings', icon: 'git-merge-outline', image: null },
            { label: 'Construction\nTools', icon: 'construct-outline', image: vendor.tiles },
            { label: 'Safety\nEquipment', icon: 'shield-checkmark-outline', image: vendor.toolSafety },
            { label: 'Storage &\nMaterial', icon: 'archive-outline', image: null },
            { label: 'Site Equipment', icon: 'car-outline', image: null },
        ],
    },
    {
        group: 'Interior & Finishing',
        items: [
            { label: 'Flooring', icon: 'grid-outline', image: categories.interior },
            { label: 'Wall Finishing', icon: 'color-fill-outline', image: null },
            { label: 'Ceiling', icon: 'layers-outline', image: null },
            { label: 'Doors &\nWindows', icon: 'enter-outline', image: null },
            { label: 'Paints &\nCoatings', icon: 'color-palette-outline', image: vendor.paints },
            { label: 'Adhesives &\nSealants', icon: 'flask-outline', image: null },
            { label: 'Furniture &\nFixtures', icon: 'bed-outline', image: null },
            { label: 'Decorative\nItems', icon: 'diamond-outline', image: null },
        ],
    },
];

const CategoryCard = ({ item, colors, styles, onPress }) => (
    <TouchableOpacity style={styles.card} activeOpacity={0.75} onPress={onPress}>
        <View style={styles.iconBox}>
            {item.image ? (
                <Image source={item.image} style={styles.cardImage} resizeMode="contain" />
            ) : (
                <Ionicons name={item.icon} size={s(20)} color="#fff" />
            )}
        </View>
        <AppText style={styles.cardLabel} numberOfLines={3}>{item.label}</AppText>
    </TouchableOpacity>
);

const BrowseCategories = ({ navigation }) => {
    const { colors } = useTheme();
    const styles = useMemo(() => getStyles(colors), [colors]);

    return (
        <MainView topSafe bottomSafe>
            <CustomHeader title="Popular Categories" />

            {/* Search */}
            <SearchBar
                showQrCode
                onPressCamera={() => navigation.navigate('VisualSearchCamera')}
            />

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                {CATEGORY_GROUPS.map((group) => (
                    <View key={group.group} style={styles.groupWrapper}>
                        <AppText style={styles.groupTitle}>{group.group}</AppText>
                        <FlatList
                            data={group.items}
                            numColumns={4}
                            scrollEnabled={false}
                            keyExtractor={(item) => item.label}
                            columnWrapperStyle={styles.row}
                            renderItem={({ item }) => (
                                <CategoryCard
                                    item={item}
                                    colors={colors}
                                    styles={styles}
                                    onPress={() => navigation.navigate('TrendingCategories', { brandName: item.label.replace('\n', ' ') })}
                                />
                            )}
                        />
                    </View>
                ))}
            </ScrollView>
        </MainView>
    );
};

export default BrowseCategories;

const getStyles = (colors) =>
    StyleSheet.create({
        scrollContent: {
            paddingBottom: vs(30),
        },
        groupWrapper: {
            paddingHorizontal: s(10),
            paddingTop: vs(18),
        },
        groupTitle: {
            fontSize: fs(18),
            fontFamily: FONTS.InterSemiBold,
            color: colors.textPrimary,
            marginBottom: vs(12),
        },
        row: {
            justifyContent: 'space-between',
            marginBottom: vs(10),
        },
        card: {
            width: '22%',
            alignItems: 'center',
        },
        iconBox: {
            width: s(70),
            height: s(55),
            borderRadius: s(4),
            backgroundColor: '#FF8833',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: vs(4),
        },
        cardImage: {
            width: s(24),
            height: s(24),
            tintColor: '#fff',
        },
        cardLabel: {
            fontSize: fs(10),
            fontFamily: FONTS.PoppinsSemiBold,
            color: colors.textPrimary,
            textAlign: 'left',
            lineHeight: fs(14),
        },
    });
