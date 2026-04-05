import { createNativeStackNavigator } from '@react-navigation/native-stack'
import ServiceProviderTab from './ServiceProviderTab'
import Wallet from '../modules/wallet/Wallet'
import Payment from '../modules/wallet/Payment'
import WalletHome from '../modules/wallet/WalletHome'
import Notification from '../modules/notification/Notification'
import ServicesScreen from '../secondmodules/Services/ServicesScreen'
import ChatDetail from '../secondmodules/Chat/ChatDetail'
import CallScreen from '../secondmodules/Chat/CallScreen'
import CategoryResults from '../secondmodules/Services/CategoryResults'
import SearchScreen from '../secondmodules/Services/SearchScreen'
import Description from '../secondmodules/Services/Description'

import TrackLocation from '../secondmodules/BookingRequests/TrackLocation'
import BookingDetails from '../secondmodules/BookingRequests/BookingDetails'
import RateExperience from '../secondmodules/BookingRequests/RateExperience'
import InvoiceScreen from '../secondmodules/BookingRequests/InvoiceScreen'
import BookingFlow from '../secondmodules/Services/BookingFlow'
import SaveAddress from '../modules/profile/screens/SaveAddress'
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
import UserSearch from '../modules/trending/screens/UserSearch'
import AddAddress from '../modules/cart/screen/AddAddress'
import Search from '../modules/home/screens/Search'
import VisualSearchCamera from '../modules/camera/VisualSearchCamera'














const Stack = createNativeStackNavigator()

const ServiceNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'ios_from_right',
      }}
    >
      <Stack.Screen name="ServiceProviderTab" component={ServiceProviderTab} />
        <Stack.Screen name="WalletHome" component={WalletHome} />
            <Stack.Screen name="Wallet" component={Wallet} />
            <Stack.Screen name="Payment" component={Payment} />
            <Stack.Screen name="Notification" component={Notification} />
            <Stack.Screen name="ServicesScreen" component={ServicesScreen} />
            <Stack.Screen name="ChatDetail" component={ChatDetail} />
            <Stack.Screen name="CallScreen" component={CallScreen} />
            <Stack.Screen name="CategoryResults" component={CategoryResults} />
            <Stack.Screen name="SearchScreen" component={SearchScreen} />
            <Stack.Screen name="Description" component={Description} />
            
            <Stack.Screen name="TrackLocation" component={TrackLocation} />
            <Stack.Screen name="BookingDetails" component={BookingDetails} />
            <Stack.Screen name="RateExperience" component={RateExperience} />
            <Stack.Screen name="InvoiceScreen" component={InvoiceScreen} />
            <Stack.Screen name="BookingFlow" component={BookingFlow} />
            <Stack.Screen name="SaveAddress" component={SaveAddress} />
            
            <Stack.Screen name="BillingAddress" component={BillingAddress} />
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
            <Stack.Screen name="AddAddress" component={AddAddress} />
              <Stack.Screen name="Search" component={Search} />
              <Stack.Screen name="VisualSearchCamera" component={VisualSearchCamera} />
















    </Stack.Navigator>
  )
}

export default ServiceNavigator