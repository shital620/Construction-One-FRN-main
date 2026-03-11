import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { StyleSheet } from 'react-native'
import OnboardingScreen from '../modules/demo/OnboardingScreen';
import WelcomeScreen from '../modules/demo/WelcomeScreen';
import Login from '../modules/auth/screens/Login';
import Register from '../modules/auth/screens/Register';
import Otp from '../modules/auth/screens/Otp';
import ForgotPassword from '../modules/auth/screens/ForgotPassword';
import SplashScreen from '../modules/splash/SplashScreen';
import ResetPassword from '../modules/auth/screens/ResetPassword';

// const AuthNavigator = () => {
//     const Stack = createNativeStackNavigator();
//     return (
//         <Stack.Navigator initialRouteName='SplashScreen' screenOptions={{
//             headerShown: false,
//             animation: 'ios_from_right'
//         }}>
//             <Stack.Screen name="SplashScreen" component={SplashScreen} />
//             <Stack.Screen name="Onboarding" component={OnboardingScreen} />
//             <Stack.Screen name="Welcome" component={WelcomeScreen} />
//             <Stack.Screen name="Login" component={Login} />
//             <Stack.Screen name="Register" component={Register} />
//             <Stack.Screen name="Otp" component={Otp} />
//             <Stack.Screen name="ForgotPassword" component={ForgotPassword} />

//         </Stack.Navigator>
//     )
// }
const AuthNavigator = () => {

    const Stack = createNativeStackNavigator()

    return (
        <Stack.Navigator
            initialRouteName="Onboarding"
            screenOptions={{
                headerShown: false,
                animation: 'ios_from_right'
            }}
        >
            <Stack.Screen name="Onboarding" component={OnboardingScreen} />
            <Stack.Screen name="Welcome" component={WelcomeScreen} />
            <Stack.Screen name="Login" component={Login} />
            <Stack.Screen name="Register" component={Register} />
            <Stack.Screen name="Otp" component={Otp} />
            <Stack.Screen name="ForgotPassword" component={ForgotPassword}/>
            <Stack.Screen name="ResetPassword" component={ResetPassword}/>

        </Stack.Navigator>
    )
}

export default AuthNavigator

const styles = StyleSheet.create({})