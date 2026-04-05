import React, { useMemo } from 'react'
import { View, StyleSheet } from 'react-native'
import { useTheme } from '../../../shared/context/ThemeContext'
import { s, vs, fs } from '../../../shared/constant'
import VendorTags from './VendorTags'
import VendorRating from './VendorRating'
import VendorDeliveryInfo from './VendorDeliveryInfo'
import OrderTypeToggle from './OrderTypeToggle'
import AppText from '../../../shared/components/ui/AppText'
import { Icon } from '../../../shared/constant/images'

const VendorInfoCard = ({ orderType, setOrderType }) => {

    const theme = useTheme()
    const { colors = {} } = theme || {}
    const styles = useMemo(() => getStyles(colors), [colors])

    return (
        <View style={styles.card}>

            <AppText
                weight="PoppinsSemiBold"
                style={styles.title}
            >
                Vendor Shop
            </AppText>

            <VendorTags
                tags={[
                    { label: 'Top Vendor', icon: Icon.topVendor },
                    { label: 'Most Sold', icon: Icon.mostSold },
                    { label: 'Fast Delivery', icon: Icon.fastDelivery }
                ]}
            />

            <VendorRating />
            <VendorDeliveryInfo />

        </View>
    )
}


export default VendorInfoCard
const getStyles = (colors) =>
    StyleSheet.create({

        card: {
            //0 marginHorizontal: s(16),
            marginTop: -vs(18),
            padding: s(18),
            borderRadius: s(26),
            backgroundColor: colors.surface,
            elevation: 6,
            shadowColor: colors.shadow,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.2,
            shadowRadius: 6,
            zIndex: 5
        },

        title: {
            fontSize: fs(18),
            marginBottom: vs(12),
            color: colors.textPrimary
        }

    })
