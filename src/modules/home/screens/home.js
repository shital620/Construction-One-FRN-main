import React, { useMemo, useRef, useState, useEffect } from 'react'
import { ScrollView, View, StatusBar, StyleSheet } from 'react-native'
import Animated, { useSharedValue, useAnimatedStyle, useAnimatedScrollHandler, interpolate } from 'react-native-reanimated'
import AppContainer from '../../../shared/components/ui/AppContainer'
import TopCategories from '../../../shared/components/home/TopCategories'
import HeaderBar from '../../../shared/components/home/HeaderBar'
import SearchBar from '../../../shared/components/home/SearchBar'
import BannerCarousel from '../../../shared/components/home/BannerCarousel'
import FlashSaleSection from '../../../shared/components/home/FlashSaleSection'
import { Images, vs, s } from '../../../shared/constant'
import { categories, dummyImage, Icon } from '../../../shared/constant/images'
import PopularCategories from '../../../shared/components/home/PopularCategories'
import TopSellingProducts from '../../../shared/components/home/TopSellingProducts'
import FeaturedBrands from '../../../shared/components/home/FeaturedBrands'
import FeaturedPackage from '../../../shared/components/home/FeaturedPackage'

import MainView from '../../../shared/components/layout/MainView'
import { useTheme } from '../../../shared/context/ThemeContext'
import VendorShop from '../../../shared/components/home/VendorShop'
import HorizontalScroll from '../../../shared/components/home/HorizontalScroll'
import SearchBarTouchable from '../../../shared/components/home/SearchBarTouchable'
import SelectLocationBottomSheet from '../../../shared/components/location/SelectLocationBottomSheet'
import { useNavigation } from '@react-navigation/native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import FloatingTrackingCard from '../../orderTrack/modal/FloatingTrackingCard'
import { getAddressFromCoords, getCurrentLocation } from '../../../shared/services/locationService'



const categoriesData = [
    { id: '1', title: 'Materials', image: dummyImage.matrial },
    { id: '2', title: 'Service', image: dummyImage.service },
    { id: '3', title: 'Rental Tools', image: dummyImage.rentaltool, comingSoon: true },
    { id: '4', title: 'Planner', image: dummyImage.planner, comingSoon: true },
]

const flashSaleData = [
    {
        id: '1',
        title: 'Prime Cement',
        weight: '50 kg Bag',
        price: 395,
        oldPrice: 420,
        rating: 4.8,
        seller: 'Ramesh Trades',
        image: dummyImage.cement,
        discountValue: '8'
    },
    {
        id: '2',
        title: 'UltraTech Cement',
        weight: '50 kg Bag',
        price: 410,
        oldPrice: 450,
        rating: 4.9,
        seller: 'BuildMat',
        image: dummyImage.cement,
        discountValue: '10'
    },
    {
        id: '3',
        title: 'Ambuja Cement',
        weight: '50 kg Bag',
        price: 400,
        oldPrice: 430,
        rating: 4.7,
        seller: 'Ramesh Trades',
        image: dummyImage.cement,
        discountValue: '15'
    }
];


const popularCategoriesData = [
    {
        id: '1',
        title: 'Building Materials',
        image: dummyImage.material
    },
    {
        id: '2',
        title: 'Plumbing & Sanitary',
        image: categories.pipe
    },
    {
        id: '3',
        title: 'Electrical & Lighting',
        image: categories.electrical
    },
    {
        id: '4',
        title: 'Tools & Equipment',
        image: categories.toolsequipment
    },
    {
        id: '5',
        title: 'Interior & Finishing',
        image: categories.interior
    },
    {
        id: '6',
        title: 'Exterior & Landscape',
        image: categories.exterior
    }
]

const topSellingData = [
    {
        id: '1',
        title: 'Royale Luxury Emulsion',
        brand: 'Asian Paint',
        image: dummyImage.bucket,
        price: '₹400',
        oldPrice: '₹460',
        rating: '4.5',
        save: 'Save 6%',
        desc: '5L Matte Washable'
    },
    {
        id: '2',
        title: 'Royale Luxury Emulsion',
        brand: 'Asian Paint',
        image: dummyImage.bucket,
        price: '₹400',
        oldPrice: '₹460',
        rating: '4.5',
        save: 'Save 6%',
        desc: '5L Matte Washable'
    },
    {
        id: '3',
        title: 'Royale Luxury Emulsion',
        brand: 'Asian Paint',
        image: dummyImage.bucket,
        price: '₹400',
        oldPrice: '₹460',
        rating: '4.5',
        save: 'Save 6%',
        desc: '5L Matte Washable'
    },
    {
        id: '4',
        title: 'Royale Luxury Emulsion',
        brand: 'Asian Paint',
        image: dummyImage.bucket,
        price: '₹400',
        oldPrice: '₹460',
        rating: '4.5',
        save: 'Save 6%',
        desc: '5L Matte Washable'
    },

]

const professionalServiceData = [
    {
        id: '1',
        title: 'Royale Luxury Emulsion',
        brand: 'Asian Paint',
        image: dummyImage.bundlebucket,
        price: '400',
        oldPrice: '₹460',
        rating: '4.5',
        save: 'Save 6%',
        desc: '5L Matte Washable'
    },
    {
        id: '2',
        title: 'Royale Luxury Emulsion',
        brand: 'Asian Paint',
        image: dummyImage.bundlebucket,
        price: '400',
        oldPrice: '₹460',
        rating: '4.5',
        save: 'Save 6%',
        desc: '5L Matte Washable'
    },


]

const featuredBrandsData = [
    {
        id: '1',
        name: 'JK Super Cement',
        rating: '4.0 (51)',
        offer: 'Flat 14% Off',
        offerColor: '#22C55E',
        images: [
            dummyImage.similarstore2,
            dummyImage.similarstore1,
            dummyImage.similarstore2,
        ],
    },
    {
        id: '2',
        name: 'JK Super Cement',
        rating: '4.0 (51)',
        offer: 'Limited Offer',
        offerColor: '#EF4444',
        images: [
            dummyImage.similarstore1,
            dummyImage.similarstore2,
            dummyImage.similarstore1,
        ],
    },
]

// const featuredBrandsData = [
//     {
//         id: '1',
//         name: 'JK Super Cement',
//         image: dummyImage.similarstore2,
//         rating: '4.0 (51)',
//         offer: 'Flat 14% Off',
//         offerColor: '#22C55E'
//     },
//     {
//         id: '2',
//         name: 'JK Super Cement',
//         image: dummyImage.similarstore1,
//         rating: '4.0 (51)',
//         offer: 'Limited Offer',
//         offerColor: '#EF4444'
//     }
// ]


const featuredPackageData = [
    {
        id: '1',
        heading: 'Jk Super',
        image: dummyImage.similarstore1,
        bgColor: '#F97316'
    },
    {
        id: '2',
        heading: 'OPC Cement',
        image: dummyImage.similarstore2,
        bgColor: '#EF4444'
    },
    {
        id: '3',
        heading: 'OPC Cement',
        image: dummyImage.similarstore1,
        bgColor: '#F97316'
    }
]


export const vendorShopData = [
    {
        id: '1',
        name: 'JK Super Cement',
        image: dummyImage.similarstore2,
        rating: '4.5',
        vendor: 'Ramesh Hardware Store',
        weight: '50 Kg Bag',
        price: '400',
        oldPrice: '600'
    },
    {
        id: '2',
        name: 'JK Super Cement',
        image: dummyImage.similarstore1,
        rating: '4.0',
        vendor: 'Ramesh Hardware Store',
        weight: '50 Kg Bag',
        price: '400',
        oldPrice: '600'
    },
    {
        id: '3',
        name: 'OPC Cement',
        image: dummyImage.similarstore2,
        rating: '4.2',
        vendor: 'Sharma Traders',
        weight: '50 Kg Bag',
        price: '420',
        oldPrice: '650'
    },
    {
        id: '4',
        name: 'ACC Cement',
        image: dummyImage.similarstore1,
        rating: '4.8',
        vendor: 'Mahesh Building Store',
        weight: '50 Kg Bag',
        price: '450',
        oldPrice: '700'
    }
]




const createStyles = (colors, insets) =>
    StyleSheet.create({
        statusBarCover: {
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: insets.top,
            backgroundColor: colors.background,
            zIndex: 1100,
        },
        headerContainer: {
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 1000,
            backgroundColor: colors.background,
        },
        safeAreaPadding: {
            paddingTop: insets.top,
        },
        searchBarShadowWrapper: {
            overflow: 'hidden',
            paddingBottom: 10,
            marginBottom: -10,
        },
        searchBarInnerContainer: {
            backgroundColor: colors.background,
            marginTop: -2,
            paddingTop: 2,
            paddingBottom: vs(2),
            borderBottomWidth: 1,
            borderBottomColor: colors.border + '15',
            elevation: 3,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 3 },
            shadowOpacity: 0.1,
            shadowRadius: 3,
        }
    })

const Home = ({ navigation }) => {
    const [activeOrder, setActiveOrder] = useState(null)
    const [userLocation, setUserLocation] = useState(null)
    const { colors } = useTheme()
    const insets = useSafeAreaInsets()
    const locationSheetRef = useRef(null)

    // --- REANIMATED DYNAMIC MEASUREMENTS ---
    const upperContentHeight = useSharedValue(170) // Initial estimate
    const totalMeasuredHeight = useSharedValue(230) // Initial estimate

    const scrollY = useSharedValue(0)
    const lastScrollY = useSharedValue(0)
    const headerOffset = useSharedValue(0)

    const handleUseCurrentLocation = async () => {
        try {
            const coords = await getCurrentLocation()
            if (!coords) return

            const addressData = await getAddressFromCoords(
                coords.latitude,
                coords.longitude
            )

            if (addressData) {
                setUserLocation(addressData)
            }

        } catch (error) {
            console.log('Location error:', error)
        }
    }

    const scrollHandler = useAnimatedScrollHandler({
        onScroll: (event) => {
            const currentScrollY = event.contentOffset.y
            const diff = currentScrollY - lastScrollY.value

            let newOffset = headerOffset.value - diff

            // Dynamic clamp: Only hide exactly what's above the search bar
            if (newOffset < -upperContentHeight.value) {
                newOffset = -upperContentHeight.value
            } else if (newOffset > 0) {
                newOffset = 0
            }

            if (currentScrollY <= 0) {
                newOffset = 0
            }

            headerOffset.value = newOffset
            lastScrollY.value = currentScrollY
            scrollY.value = currentScrollY
        },
    })

    const headerAnimatedStyle = useAnimatedStyle(() => ({
        transform: [{ translateY: headerOffset.value }],
    }))

    const spacerAnimatedStyle = useAnimatedStyle(() => ({
        height: totalMeasuredHeight.value + insets.top,
    }))
    // ----------------------------

    const [selectedCategory, setSelectedCategory] = useState(categoriesData[0].id)

    const styles = useMemo(() => createStyles(colors, insets), [colors, insets])

    const openLocationSheet = () => {
        locationSheetRef.current?.present()
    }

    const handleCameraPress = () => {
        navigation.navigate('VisualSearchCamera')
    }

    const onImageSelected = (image) => {
        if (image) {
            console.log('Image Selected, navigating to Search:', image.uri);
            navigation.navigate('Search', { visualSearchImage: image.uri });
        }
    }

    return (
        <MainView topSafe={false} >
            <StatusBar
                barStyle={colors.BAR_STYLE}
                backgroundColor={colors.background}
                translucent={true}
            />

            <View style={styles.statusBarCover} />

            <Animated.View style={[styles.headerContainer, headerAnimatedStyle]}>

                <View style={styles.safeAreaPadding}>
                    <View onLayout={(e) => {
                        totalMeasuredHeight.value = e.nativeEvent.layout.height
                    }}>
                        {/* 1 & 2. UPPER HEADER (These will hide) */}
                        <View onLayout={(e) => {
                            upperContentHeight.value = e.nativeEvent.layout.height
                        }}>
                            <TopCategories
                                data={categoriesData}
                                selectedId={selectedCategory}
                                onSelect={(item) => setSelectedCategory(item.id)}
                            />

                            <HeaderBar
                                logo={Images.homelogo}
                                navigation={navigation}
                                onPressLocation={openLocationSheet}
                                icons={[
                                    { icon: Icon.wallet, screen: 'WalletHome', type: 'wallet', size: 24, },
                                    { icon: Icon.cart, screen: 'Checkout', badgeCount: 2 },
                                    { icon: Icon.notification, screen: 'Notification', type: 'bell', badgeCount: 1 },
                                ]}
                                location={userLocation?.fullAddress || 'Select Location'}
                            />
                        </View>

                        {/* 3. STICKY-LIKE SEARCH BAR (With bottom-only shadow) */}
                        <View style={styles.searchBarShadowWrapper}>
                            <View style={styles.searchBarInnerContainer}>
                                <SearchBarTouchable
                                    editable={false}
                                    onPressSearch={() => navigation.navigate('Search')}
                                    onPressCamera={handleCameraPress}
                                    onPressMic={async () => {
                                        const { startVoiceSearch } = require('../../../shared/services/voiceSearchService');
                                        const text = await startVoiceSearch();
                                        if (text) {
                                            navigation.navigate('Search', { voiceQuery: text });
                                        }
                                    }}
                                />
                            </View>
                        </View>
                    </View>
                </View>
            </Animated.View>

            <Animated.ScrollView
                showsVerticalScrollIndicator={false}
                scrollEventThrottle={16}
                onScroll={scrollHandler}
            >
                {/* SPACER for the fixed header (Dynamically calculated) */}
                <Animated.View style={spacerAnimatedStyle} />

                {/* SCROLL CONTENT */}
                <BannerCarousel
                    banners={[
                        dummyImage.slide1,
                        dummyImage.slide2,
                        dummyImage.slide1
                    ]}
                />

                {/* <FlashSaleSection data={flashSaleData} /> */}
                <FlashSaleSection
                    data={flashSaleData}
                    onAdd={(item) => console.log("Add to cart", item)}
                    onPress={(item) =>
                        navigation.navigate("ProductDetail", { product: item })
                    }
                />
                <PopularCategories
                    data={popularCategoriesData}
                    onPress={(item) =>
                        navigation.navigate("BrowseCategories", {
                            category: item
                        })
                    }
                />
                <TopSellingProducts
                    data={topSellingData}
                    title={'Top Selling Product'}
                    onPressProduct={(item) =>
                        navigation.navigate("ProductDetail", { product: item })
                    }
                    onPressSeeMore={() =>
                        navigation.navigate("BrowseCategories", {
                            type: "top-selling"
                        })
                    }
                />
                <TopSellingProducts
                    data={professionalServiceData}
                    title={'Professional Services Bundles'}
                    onPressProduct={(item) =>
                        navigation.navigate("ProductDetail", { product: item })
                    }
                    onPressSeeMore={() =>
                        navigation.navigate("BrowseCategories", {
                            type: "top-selling"
                        })
                    } />
                <FeaturedBrands
                    data={featuredBrandsData}
                    title={'Features brands storefront'}
                    onPress={(item) =>
                        navigation.navigate("BrandsResults", { brand: item })
                    }
                />

                <BannerCarousel
                    banners={[
                        dummyImage.slide2,
                        dummyImage.slide1,
                        dummyImage.slide2
                    ]}
                />

                <FeaturedPackage
                    title="Featured Package"
                    data={featuredPackageData}
                    onPress={(item) =>
                        navigation.navigate("BrandsResults", { package: item })
                    }
                />

                {/* <HorizontalScroll
                    data={vendorShopData}
                    renderItem={({ item }) => (
                        <VendorShop item={item} />
                    )}
                    title="Vendor Shop"
                    showSeeAll={true}
                    onSeeAllPress={() => { }}
                /> */}

                <HorizontalScroll
                    data={vendorShopData}
                    renderItem={({ item }) => (
                        <VendorShop
                            item={item}
                            onPress={() =>
                                navigation.navigate('VendorShop', { product: item })
                            }
                        />
                    )}
                    title="Vendor Shop"
                    showSeeAll={true}
                //  onSeeAllPress={() => navigation.navigate('FeaturedStore')}
                />

                {/* <VendorShop
                    title="Vendor Shop"
                    data={vendorShopData}
                /> */}

            </Animated.ScrollView>
            <SelectLocationBottomSheet
                ref={locationSheetRef}
                onUseCurrent={handleUseCurrentLocation}
                onAddAddress={() => navigation.navigate('AddAddress')}
                onLocationSelect={(location) => {
                    setUserLocation({
                        city: location.address,
                        fullAddress: location.address,
                    })

                    locationSheetRef.current?.dismiss()
                }}
            />
            {!activeOrder && (
                <FloatingTrackingCard
                    onPress={() => navigation.navigate('Delivery')}
                />
            )}
        </MainView>
    )
}

export default Home
