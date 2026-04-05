import React, { useMemo, useEffect, useRef } from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Platform, StyleSheet, View, Text, Image, Animated } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { FONTS, RF, vs, s, fs } from '../shared/constant'
import { useTheme } from '../shared/context/ThemeContext'
import { Icon } from '../shared/constant/images'

// Screens
import Home from '../modules/home/screens/home'
import ProfileScreen from '../modules/profile/screens/ProfileScreen'
import Trending from '../modules/trending/screens/Trending'
import VenderTabBar from '../modules/vendor/screen/VenderTabBar'
import Categories from '../modules/categories/screens/Categories'
import MainView from '../shared/components/layout/MainView'


const TabIcon = ({ focused, icon, label, colors, styles }) => {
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
                    { tintColor: focused ? colors.primary : colors.textMuted }
                ]}
            />
            <View style={{ alignItems: 'center' }}>
                <View>
                    <Text style={[
                        styles.label,
                        { color: focused ? colors.primary : colors.textMuted }
                    ]}>
                        {label}
                    </Text>
                    <Animated.View style={[
                        styles.activeLine,
                        {
                            backgroundColor: colors.primary,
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

const TabNavigator = () => {
    const Tab = createBottomTabNavigator()
    const insets = useSafeAreaInsets()
    const theme = useTheme()
    const { colors = {} } = theme || {}
    const styles = useMemo(() => getStyles(colors, insets), [colors, insets])

    return (
        <MainView bottomSafe>
            <Tab.Navigator
                initialRouteName='Home'
                screenOptions={{
                    headerShown: false,
                    tabBarStyle: styles.tabBar,
                    tabBarShowLabel: false,
                    tabBarHideOnKeyboard: true,
                }}
            >
                <Tab.Screen
                    name="Home"
                    component={Home}
                    options={{
                        tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={Icon.home} label="Home" colors={colors} styles={styles} />,
                    }}
                />
                <Tab.Screen
                    name="Trending"
                    component={Trending}
                    options={{
                        tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={Icon.trending} label="Trending" colors={colors} styles={styles} />,
                    }}
                />
                <Tab.Screen
                    name="Categories"
                    component={Categories}
                    options={{
                        tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={Icon.categories} label="Categories" colors={colors} styles={styles} />,
                    }}
                />
                <Tab.Screen
                    name="Vendor"
                    component={VenderTabBar}
                    options={{
                        tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={Icon.vendor} label="Vendor" colors={colors} styles={styles} />,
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
        </MainView>
    )
}

export default TabNavigator

const getStyles = (colors, insets) => StyleSheet.create({
    tabBar: {
        backgroundColor: colors.background,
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