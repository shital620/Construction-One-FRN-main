import React, { useMemo, useState } from 'react'
import { ScrollView, View } from 'react-native'
import AppContainer from '../../shared/components/ui/AppContainer'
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






const categoriesData = [
    {
        id: '1',
        title: 'Material',
        image: dummyImage.matrial
    },
    {
        id: '2',
        title: 'Service',
        image: dummyImage.service
    },
    {
        id: '3',
        title: 'Rental Tools',
        image: dummyImage.rentaltool
    },
    {
        id: '4',
        title: 'Planner',
        image: dummyImage.planner
    },
]






const Home = ({ navigation }) => {

    const { colors } = useTheme();

    const [selectedCategory, setSelectedCategory] = useState(categoriesData[0].id)

    return (
        <MainView topSafe={true} bottomSafe={true}>

            <ScrollView
                showsVerticalScrollIndicator={false}
                stickyHeaderIndices={[1]}
            >
                <TopCategories
                    data={categoriesData}
                    selectedId={selectedCategory}
                    onSelect={(item) => setSelectedCategory(item.id)}
                />


                {/*  STICKY HEADER WRAPPER */}
                <View style={{
                    backgroundColor: colors.background,
                    zIndex: 100
                }}>

                    <HeaderBar
                        logo={Images.homelogo}
                        navigation={navigation}
                        icons={[
                            { icon: Icon.wallet, screen: 'WalletHome' },
                            // { icon: Icon.cart, screen: 'Checkout' },
                            { icon: Icon.notification, screen: 'Notification' },
                        ]}
                    />


                    {/* <SearchBar /> */}
                    <SearchBarTouchable
                        editable={false}
                        onPressSearch={() => navigation.navigate('Search')}
                    />


                </View>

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
                

               

               

               

                {/* <VendorShop
                    title="Vendor Shop"
                    data={vendorShopData}
                /> */}

            </ScrollView>

        </MainView>
    )
}

export default Home
