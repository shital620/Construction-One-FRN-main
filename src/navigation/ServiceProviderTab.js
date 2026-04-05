import React, { useMemo, useEffect, useRef } from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Platform, StyleSheet, View, Text, Image, Animated } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { FONTS, RF, vs, s, fs } from '../shared/constant'
import { useTheme } from '../shared/context/ThemeContext'
import { Icon } from '../shared/constant/images'

// Screens

import BookingsScreen from '../secondmodules/BookingRequests/BookingsScreen'
import ServiceProviderHome from '../secondmodules/home/ServiceProviderHome'
import ServicesScreen from '../secondmodules/Services/ServicesScreen'
import Chat from '../secondmodules/Chat/Chat'
import ProfileScreen from '../modules/profile/screens/ProfileScreen'

import MainView from '../shared/components/layout/MainView'

const Categories = () => <MainView><Text>Categories</Text></MainView>


const TabIcon = ({ focused, icon, label, colors = {}, styles }) => {
    const safe = {
        primary: colors.primary || '#FF6A00',
        textMuted: colors.textMuted || '#72767C',
    };
    const animation = useRef(new Animated.Value(focused ? 1 : 0)).current

    useEffect(() => {
        Animated.spring(animation, {
            toValue: focused ? 1 : 0,
            useNativeDriver: true,
            tension: 60,
            friction: 7,
        }).start()
    }, [focused])

    return (
        <View style={styles.tabItem}>
            <Image
                source={icon}
                resizeMode="contain"
                style={[
                    styles.icon,
                    { tintColor: focused ? safe.primary : safe.textMuted }
                ]}
            />
            <View style={{ alignItems: 'center' }}>
                <View>
                    <Text style={[
                        styles.label,
                        { color: focused ? safe.primary : safe.textMuted }
                    ]}>
                        {label}
                    </Text>
                    <Animated.View style={[
                        styles.activeLine,
                        {
                            backgroundColor: safe.primary,
                            opacity: animation,
                            transform: [{ scaleX: animation }],
                            position: 'absolute',
                            bottom: 0,
                            left: 0,
                            right: 0
                        }
                    ]} />
                </View>
            </View>
        </View>
    )
}

const ServiceProviderTab = () => {
    const Tab = createBottomTabNavigator()
    const insets = useSafeAreaInsets()
    const theme = useTheme()
    const { colors = {} } = theme || {}
    const styles = useMemo(() => getStyles(colors, insets), [colors, insets])

    return (
        <Tab.Navigator
            initialRouteName='ServiceProviderHome'
            screenOptions={{
                headerShown: false,
                tabBarStyle: styles.tabBar,
                tabBarShowLabel: false,
                tabBarHideOnKeyboard: true,
            }}
        >
            <Tab.Screen
                name="ServiceProviderHome"
                component={ServiceProviderHome}
                options={{
                    tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={Icon.home} label="Home" colors={colors} styles={styles} />,
                }}
            />
            <Tab.Screen
                name="ServicesScreen"
                component={ServicesScreen}
                options={{
                    tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={Icon.categories} label="Services" colors={colors} styles={styles} />,
                }}
            />
            <Tab.Screen
                name="BookingsScreen"
                component={BookingsScreen}
                options={{
                    tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={Icon.Booking} label="Booking" colors={colors} styles={styles} />,
                }}
            />
            <Tab.Screen
                name="Chat"
                component={Chat}
                options={{
                    tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={Icon.Chat} label="Chat" colors={colors} styles={styles} />,
                }}
            /> 
            <Tab.Screen
                name="Profile"
                component={ProfileScreen}
                options={{
                    tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={Icon.profile} label="Profile" colors={colors} styles={styles} />,
                }}
            /> 
        </Tab.Navigator>
    )
}

export default ServiceProviderTab

const getStyles = (colors = {}, insets) => {
    const safeColors = { background: colors.background || '#fff' };

    return StyleSheet.create({
        tabBar: {
            backgroundColor: safeColors.background,
            borderTopWidth: 0,
            height: Platform.OS === 'ios' ? vs(65) + insets.bottom : vs(70),
            paddingTop: vs(10),
            elevation: 10,
            shadowColor: "#000",
            shadowOffset: {
                width: 0,
                height: 4,
            },
            shadowOpacity: 0.30,
            shadowRadius: 4.65,
            paddingHorizontal: s(4),
        },
        tabItem: {
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
            width: s(80),
        },
        icon: {
            width: s(22),
            height: s(22),
            marginBottom: vs(2)
        },
        label: {
            fontSize: fs(10),
            fontFamily: FONTS.InterMedium,
            marginBottom: vs(4)
        },
        activeLine: {
            height: vs(2),
            borderRadius: s(2),
        }
    })
}
