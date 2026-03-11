import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { StyleSheet } from 'react-native'
import ProfileScreen from '../modules/profile/screens/ProfileScreen'
import TabNavigator from './TabNavigator'
import Home from '../modules/home/screens/home'

import BillingAddress from '../modules/profile/screens/BillingAddress'
import EditProfile from '../modules/profile/screens/EditProfile'
import Faqs from '../modules/profile/screens/Faqs'
import OrderDetails from '../modules/profile/screens/OrderDetails'
import OrderHistory from '../modules/profile/screens/OrderHistory'
import OrderTracking from '../modules/profile/screens/OrderTracking'
import RatingScreen from '../modules/profile/screens/RatingScreen'
import Reorder from '../modules/profile/screens/Reorder'
import WishlistScreen from '../modules/profile/screens/WishlistScreen'
import YourOrder from '../modules/profile/screens/YourOrder'
import Wallet from '../modules/wallet/Wallet'
import Payment from '../modules/wallet/Payment'
import WalletHome from '../modules/wallet/WalletHome'
import Notification from '../modules/notification/Notification'
import Vendor from '../modules/vendor/vendor'
import SaveAddress from '../modules/profile/screens/SaveAddress'
import UserSearch from '../modules/trending/screens/UserSearch'
import SearchResultScreen from '../modules/vendor/search/SearchResultScreen'
import ProductDetail from '../modules/vendor/screen/ProductDetail'
import TrendingCategories from '../modules/trending/screens/TrendingCategories'
import RfqForm from '../modules/rfqForm/screens/RfqForm'
import FeaturedStore from '../modules/vendor/screen/FeaturedStore'
import Search from '../modules/home/screens/Search'
import NeedHelp from '../modules/profile/screens/NeedHelp'
import FeaturedBrand from '../modules/vendor/screen/FeaturedBrand'
import BrandsResults from '../modules/vendor/screen/BrandsResults'
import BrowseCategories from '../modules/vendor/screen/BrowseCategories'
import Checkout from '../modules/cart/screen/Checkout'
import AddAddress from '../modules/cart/screen/AddAddress'
import DeliveryTracking from '../modules/orderTrack/screen/DeliveryTracking'
import Delivery from '../modules/orderTrack/screen/Delivery'

import VisualSearchCamera from '../modules/camera/VisualSearchCamera'

import ManualAddressScreen from '../modules/cart/screen/ManualAddressScreen'



const MainNavigator = () => {
    const Stack = createNativeStackNavigator()
    return (
        <Stack.Navigator initialRouteName='BottomTab' screenOptions={{
            headerShown: false,
            animation: 'ios_from_right'
        }}>
            <Stack.Screen name="BottomTab" component={TabNavigator} />

            <Stack.Screen name="Home" component={Home} />
            {/* profile screens  */}
            <Stack.Screen name="BillingAddress" component={BillingAddress} />
            <Stack.Screen name="SaveAddress" component={SaveAddress} />
            <Stack.Screen name="UserSearch" component={UserSearch} />
            <Stack.Screen name="EditProfile" component={EditProfile} />
            <Stack.Screen name="Faqs" component={Faqs} />
            <Stack.Screen name="OrderDetails" component={OrderDetails} />
            <Stack.Screen name="OrderHistory" component={OrderHistory} />
            <Stack.Screen name="OrderTracking" component={OrderTracking} />
            <Stack.Screen name="RatingScreen" component={RatingScreen} />
            <Stack.Screen name="Reorder" component={Reorder} />
            <Stack.Screen name="WishlistScreen" component={WishlistScreen} />
            <Stack.Screen name="YourOrder" component={YourOrder} />
            <Stack.Screen name="WalletHome" component={WalletHome} />
            <Stack.Screen name="Wallet" component={Wallet} />
            <Stack.Screen name="Payment" component={Payment} />
            <Stack.Screen name="Notification" component={Notification} />
            <Stack.Screen name="NeedHelp" component={NeedHelp} />
            <Stack.Screen name="FeaturedBrand" component={FeaturedBrand} />
            <Stack.Screen name="BrandsResults" component={BrandsResults} />
            <Stack.Screen name="BrowseCategories" component={BrowseCategories} />
            <Stack.Screen name="VendorShop" component={Vendor} />
            <Stack.Screen name="ProductDetail" component={ProductDetail} />
            <Stack.Screen name="SearchResultScreen" component={SearchResultScreen} />
            <Stack.Screen name="TrendingCategories" component={TrendingCategories} />
            <Stack.Screen name="RfqForm" component={RfqForm} />
            <Stack.Screen name="FeaturedStore" component={FeaturedStore} />
            <Stack.Screen name="Search" component={Search} />
            <Stack.Screen name="Checkout" component={Checkout} />
            <Stack.Screen name="AddAddress" component={AddAddress} />
            <Stack.Screen name="DeliveryTracking" component={DeliveryTracking} />
            <Stack.Screen name="Delivery" component={Delivery} />

            <Stack.Screen name="VisualSearchCamera" component={VisualSearchCamera} />

            <Stack.Screen name="ManualAddressScreen" component={ManualAddressScreen} />

        </Stack.Navigator>
    )
}

export default MainNavigator

const styles = StyleSheet.create({})