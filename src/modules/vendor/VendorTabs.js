import React from 'react'
import { View, TouchableOpacity, ScrollView, StyleSheet } from 'react-native'
import AppText from '../../shared/components/ui/AppText'
import { useTheme } from '../../shared/context/ThemeContext'
import { s, vs, fs } from '../../shared/constant'

const VendorTabs = ({
    tabs = ['Products', 'Categories', 'Brands', 'Offers', 'Ratings', 'About'],
    activeTab,
    onTabChange
}) => {

    const theme = useTheme()
    const { colors = {} } = theme || {}

    return (
        <View style={[
            styles.container,
            { borderBottomColor: colors.border }
        ]}>

            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {tabs.map((tab) => {

                    const isActive = activeTab === tab

                    return (
                        <TouchableOpacity
                            key={tab}
                            onPress={() => onTabChange(tab)}
                            style={[
                                styles.tabItem,
                                isActive && {
                                    borderBottomColor: colors.primary
                                }
                            ]}
                        >
                            <AppText
                                weight={isActive ? 'PoppinsSemiBold' : 'PoppinsMedium'}
                                style={{
                                    fontSize: fs(13),
                                    color: isActive
                                        ? colors.primary
                                        : colors.textSecondary
                                }}
                            >
                                {tab}
                            </AppText>
                        </TouchableOpacity>
                    )
                })}
            </ScrollView>

        </View>
    )
}

export default VendorTabs
const styles = StyleSheet.create({

    container: {
        borderBottomWidth: 1,
        marginTop: vs(12)
    },

    scrollContent: {
        paddingHorizontal: s(16)
    },

    tabItem: {
        paddingVertical: vs(12),
        marginRight: s(20),
        borderBottomWidth: 2,
        borderBottomColor: 'transparent'
    }

})
