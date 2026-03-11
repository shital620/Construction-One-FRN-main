import React, { useMemo } from 'react'
import { View, StyleSheet, TouchableOpacity } from 'react-native'
import { ArrowLeft } from 'lucide-react-native'
import { useNavigation } from '@react-navigation/native'
import AppText from '../../../shared/components/ui/AppText'
import { s, vs, fs, FONTS } from '../../../shared/constant'

const DeliveryHeader = () => {
    const navigation = useNavigation()

    return (
        <View style={styles.container}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
                <ArrowLeft size={22} color="#fff" />
            </TouchableOpacity>

            <View style={styles.center}>
                <AppText style={styles.small}>
                    Order is on the way
                </AppText>
                <AppText style={styles.title}>
                    Arriving Soon
                </AppText>
            </View>

            <View style={{ width: 22 }} />
        </View>
    )
}

export default DeliveryHeader

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#1F7A1F',
        paddingTop: vs(50),
        paddingBottom: vs(18),
        paddingHorizontal: s(16),
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    center: { alignItems: 'center' },
    small: { fontSize: fs(14), color: '#E5E7EB', fontFamily: FONTS.MontserratMedium, },
    title: { fontSize: fs(18), color: '#fff', fontFamily: FONTS.MontserratSemiBold, },
})