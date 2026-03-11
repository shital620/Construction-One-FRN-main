import React from 'react'
import { ScrollView } from 'react-native'

import DeliveryHeader from '../component/DeliveryHeader'
import DeliveryPartnerCard from '../card/DeliveryPartnerCard'
import TipSection from '../component/TipSection'
import SafetyInfoCard from '../card/SafetyInfoCard'
import MainView from '../../../shared/components/layout/MainView'
import DeliveryLiveMap from '../component/DeliveryLiveMap'
import { Icon, MAPIMG } from '../../../shared/constant/images'


const DeliveryTracking = () => {
    return (
        <MainView>
            <DeliveryHeader />

            <ScrollView showsVerticalScrollIndicator={false}>

                <DeliveryLiveMap />
                <DeliveryPartnerCard
                    name="Ashok"
                    avatar={MAPIMG.deliveryPartner}
                    onCallPress={() => console.log("Call pressed")}
                />
                <TipSection />
                <SafetyInfoCard />
            </ScrollView>
        </MainView>
    )
}

export default DeliveryTracking