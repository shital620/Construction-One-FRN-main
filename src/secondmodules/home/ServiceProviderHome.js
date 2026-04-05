import React, { useMemo, useState, useRef } from 'react'
import { ScrollView, View, StyleSheet,StatusBar } from 'react-native'

import TopCategories from '../../shared/components/home/TopCategories'
import HeaderBar from '../../shared/components/home/HeaderBar'
import SearchBar from '../../shared/components/home/SearchBar'
import BannerCarousel from '../../shared/components/home/BannerCarousel'
import FlashSaleSection from '../../shared/components/home/FlashSaleSection'
import { Images } from '../../shared/constant'
import { categories, dummyImage, Icon } from '../../shared/constant/images'

import MainView from '../../shared/components/layout/MainView'
import { useTheme } from '../../shared/context/ThemeContext'
import SearchBarTouchable from '../../shared/components/home/SearchBarTouchable'
import ServiceCarts from '../../shared/components/ServiceProvider/Home/ServiceCarts'
import PopularServices from '../../shared/components/ServiceProvider/Home/PopularServices'
import ConsultantsExperts from '../../shared/components/ServiceProvider/Home/ConsultantsExperts'
import SelectLocationBottomSheet from '../../shared/components/location/SelectLocationBottomSheet'
import { getAddressFromCoords, getCurrentLocation } from '../../shared/services/locationService'
import { s, vs } from '../../shared/constant'
import { useSafeAreaInsets } from 'react-native-safe-area-context'; // 👈 IMPORT THIS!
import Animated, { useSharedValue, useAnimatedStyle, useAnimatedScrollHandler, interpolate } from 'react-native-reanimated'




const categoriesData = [
    { id: '1', title: 'Materials', image: dummyImage.matrial },
    { id: '2', title: 'Service', image: dummyImage.service },
    { id: '3', title: 'Rental Tools', image: dummyImage.rentaltool, comingSoon: true },
    { id: '4', title: 'Planner', image: dummyImage.planner, comingSoon: true },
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
                                    // { icon: Icon.cart, screen: 'Checkout', badgeCount: 2 },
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
                                        const { startVoiceSearch } = require('../../shared/services/voiceSearchService');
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
                <PopularServices/>
                <ConsultantsExperts/>
                <ServiceCarts/>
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
           
        </MainView>
    )
}

export default Home
