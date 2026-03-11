import React from 'react'
import { ScrollView, StyleSheet } from 'react-native'
import MainView from '../../../shared/components/layout/MainView'
import ProductPreviewSection from '../component/ProductPreviewSection'
import ETAStatusCard from '../card/ETAStatusCard'
import DeliveryPartnerCard from '../card/DeliveryPartnerCard'
import TipSection from '../component/TipSection'
import { MAPIMG } from '../../../shared/constant/images'
import { useNavigation } from '@react-navigation/native'


const Delivery = () => {
    const navigation = useNavigation()
    return (
        <MainView>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.container}
            >

                <ProductPreviewSection onBack={() => navigation.goBack()} />
                <ETAStatusCard />
                <DeliveryPartnerCard
                    name="Ashok"
                    avatar={MAPIMG.deliveryPartner}
                    onCallPress={() => console.log("Call pressed")}
                />
                <TipSection />

            </ScrollView>

        </MainView>
    )
}

export default Delivery

const styles = StyleSheet.create({
    container: {
        paddingBottom: 30,
    },
})