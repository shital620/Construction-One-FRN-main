import React, { useMemo } from 'react'
import {
    View,
    FlatList,
    StyleSheet,
    Image,
    TouchableOpacity
} from 'react-native'

import MainView from '../../shared/components/layout/MainView'
import CustomHeader from '../../shared/components/layout/CustomHeader'
import AppText from '../../shared/components/ui/AppText'
import { useTheme } from '../../shared/context/ThemeContext'
import { s, vs, fs } from '../../shared/constant'
import { dummyImage } from '../../shared/constant/images'

const notificationsData = [
    {
        id: '1',
        date: 'Today',
        data: [
            {
                id: '1',
                title: '30% Special Discount!',
                subtitle: 'Special promotion only valid today',
                image: dummyImage.material
            }
        ]
    },
    {
        id: '2',
        date: 'Yesterday',
        data: [
            {
                id: '2',
                title: 'Top Up E-Wallet Successful!',
                subtitle: 'You have top up your e-wallet',
                image: dummyImage.planner
            },
            {
                id: '3',
                title: 'New Services Available!',
                subtitle: 'Now you can track orders in real time',
                image: dummyImage.service
            }
        ]
    },
    {
        id: '3',
        date: 'December 22, 2025',
        data: [
            {
                id: '4',
                title: 'Credit Card Connected!',
                subtitle: 'Credit Card has been linked!',
                image: dummyImage.rentaltool
            },
            {
                id: '5',
                title: 'Account Setup Successful!',
                subtitle: 'Your account has been created!',
                image: dummyImage.bucket
            }
        ]
    }
]

const Notification = () => {

    const { colors } = useTheme()
    const styles = useMemo(() => createStyles(colors), [colors])

    const renderNotification = ({ item }) => (
        <TouchableOpacity style={styles.card}>

            <Image source={item.image} style={styles.image} />

            <View style={styles.textContainer}>
                <AppText weight="PoppinsSemiBold" style={styles.title}>
                    {item.title}
                </AppText>

                <AppText style={styles.subtitle}>
                    {item.subtitle}
                </AppText>
            </View>

        </TouchableOpacity>
    )

    const renderSection = ({ item }) => (
        <View style={styles.section}>
            <AppText weight="PoppinsSemiBold" style={styles.date}>
                {item.date}
            </AppText>

            <FlatList
                data={item.data}
                keyExtractor={(item) => item.id}
                renderItem={renderNotification}
                scrollEnabled={false}
            />
        </View>
    )

    return (
        <MainView topSafe={true}>

            <CustomHeader
                title="Notification"
                noShadow
            />

            <FlatList
                data={notificationsData}
                keyExtractor={(item) => item.id}
                renderItem={renderSection}
                contentContainerStyle={styles.container}
                showsVerticalScrollIndicator={false}
            />

        </MainView>
    )
}

export default Notification
const createStyles = (colors) => StyleSheet.create({

    container: {
        paddingHorizontal: s(16),
        paddingBottom: vs(20),
        backgroundColor: colors.background
    },

    section: {
        marginTop: vs(16)
    },

    date: {
        fontSize: fs(14),
        marginBottom: vs(10),
        color: colors.textPrimary
    },

    card: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: s(14),
        backgroundColor: colors.surface,
        borderRadius: s(16),
        marginBottom: vs(12),
        elevation: 3
    },

    image: {
        width: s(48),
        height: s(48),
        borderRadius: s(12)
    },

    textContainer: {
        marginLeft: s(12),
        flex: 1
    },

    title: {
        fontSize: fs(14),
        marginBottom: vs(4),
        color: colors.textPrimary
    },

    subtitle: {
        fontSize: fs(12),
        color: colors.textSecondary
    }

})
