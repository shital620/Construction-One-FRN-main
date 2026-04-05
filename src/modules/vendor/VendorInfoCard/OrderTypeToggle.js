import React, { useMemo } from 'react'
import { View, TouchableOpacity, StyleSheet } from 'react-native'
import AppText from '../../../shared/components/ui/AppText'
import { useTheme } from '../../../shared/context/ThemeContext'
import { s, vs, fs } from '../../../shared/constant'

const OrderTypeToggle = ({ orderType, setOrderType }) => {

    const theme = useTheme()
    const { colors = {} } = theme || {}
    const styles = useMemo(() => getStyles(colors), [colors])
    return (
        <View style={styles.container}>
            {['Retail', 'Bulk'].map(type => {

                const active = orderType === type

                return (
                    <TouchableOpacity
                        key={type}
                        onPress={() => setOrderType(type)}
                        style={[
                            styles.tab,
                            active && styles.activeTab
                        ]}
                        activeOpacity={0.8}
                    >
                        <AppText
                            style={[
                                styles.text,
                                active && styles.activeText
                            ]}
                        >
                            {type}
                        </AppText>
                    </TouchableOpacity>
                )
            })}
        </View>
    )
}

export default OrderTypeToggle
const getStyles = (colors) =>
    StyleSheet.create({

        container: {
            flexDirection: 'row',
            backgroundColor: colors.background,
            borderRadius: 30,
            padding: s(4),
            marginTop: vs(12),
        },

        tab: {
            flex: 1,
            paddingVertical: vs(8),
            borderRadius: 25,
            alignItems: 'center',
        },

        activeTab: {
            backgroundColor: colors.primary,
            shadowColor: colors.primary,
            shadowOpacity: 0.25,
            shadowRadius: 6,
            shadowOffset: { width: 0, height: 3 },
            elevation: 4,
        },

        text: {
            fontSize: fs(13),
            color: colors.textSecondary,
            fontWeight: '500',
        },

        activeText: {
            color: '#fff',
            fontWeight: '600',
        },

    })
