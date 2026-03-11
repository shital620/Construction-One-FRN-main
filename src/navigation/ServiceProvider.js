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













    </Stack.Navigator>
  )
}

export default ServiceNavigator