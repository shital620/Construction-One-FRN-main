import React, { useMemo } from 'react'
import { View, StyleSheet, Image } from 'react-native'
import { Truck, MapPin } from 'lucide-react-native'
import AppText from '../../../shared/components/ui/AppText'
import { useTheme } from '../../../shared/context/ThemeContext'
import { s, vs, fs } from '../../../shared/constant'
import { Icon } from '../../../shared/constant/images'

const VendorDeliveryInfo = ({
    location = 'Near Metro Station, Sector 15',
    deliveryTitle = 'Same Day Delivery',
    deliverySubtitle = 'Avg Delivery in 4–6 Hours',
    serviceArea = 'Near Metro Station(462022)'
}) => {

    const theme = useTheme()
    const { colors = {} } = theme || {}
    const styles = useMemo(() => getStyles(colors), [colors])

    return (
        <View style={styles.container}>

            {/* Location */}
            <View style={styles.row}>
                <MapPin size={16} color={colors.primary} />
                <AppText style={styles.locationText}>
                    {location}
                </AppText>
            </View>

            {/* Delivery Title */}
            <View style={styles.row}>
                <Truck size={18} color={colors.primary} />
                <AppText
                    weight="PoppinsSemiBold"
                    style={styles.deliveryTitle}
                >
                    {deliveryTitle}
                </AppText>
            </View>

            {/* Delivery Subtitle */}
            <AppText style={styles.deliverySubtitle}>
                {deliverySubtitle}
            </AppText>

            {/* Service Area */}
            <View style={styles.serviceRow}>
                <Image
                    source={Icon.fastDelivery}
                    style={styles.serviceIcon}
                    resizeMode="contain"
                />

                <AppText style={styles.serviceText}>
                    <AppText style={styles.serviceTitle}>
                        Service Area:{' '}
                    </AppText>

                    <AppText style={styles.serviceArea}>
                        {serviceArea}
                    </AppText>
                </AppText>
            </View>



        </View>
    )
}

export default VendorDeliveryInfo
const getStyles = (colors) =>
    StyleSheet.create({

        container: {
            marginTop: vs(12)
        },

        row: {
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: vs(6)
        },

        locationText: {
            marginLeft: s(6),
            fontSize: fs(13),
            color: colors.textSecondary
        },

        deliveryTitle: {
            marginLeft: s(6),
            fontSize: fs(15),
            color: colors.textPrimary
        },

        deliverySubtitle: {
            marginLeft: s(24),
            fontSize: fs(12),
            color: colors.textSecondary,
            marginTop: vs(2)
        },

        serviceRow: {
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: vs(6),
            justifyContent: 'center'
        },

        serviceIcon: {
            width: s(22),
            height: s(22),
        },

        serviceText: {
            flex: 1,
            marginLeft: s(6),
            flexWrap: 'wrap',
            marginBottom: -vs(4)
        },

        serviceTitle: {
            fontSize: fs(13),
            color: colors.textPrimary,
            fontWeight: '500',
        },

        serviceArea: {
            fontSize: fs(13),
            color: colors.textSecondary,
        },

    })
