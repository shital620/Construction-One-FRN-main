import React, { useRef, useState } from 'react'
import { FlatList, View } from 'react-native'
import MainView from '../../../shared/components/layout/MainView'
import CustomHeader from '../../../shared/components/layout/CustomHeader'
import { Share2 } from 'lucide-react-native'
import { useTheme } from '../../../shared/context/ThemeContext'
import { s, vs } from '../../../shared/constant'

import CartDeliveryCard from '../../../shared/components/customCards/CartDeliveryCard'
import SuggestedProductsList from '../component/SuggestedProductsList'
import BillDetailsCard from '../component/BillDetailsCard'
import SeeMoreCard from '../../../shared/components/common/SeeMoreCard'
import { dummyImage } from '../../../shared/constant/images'
import SelectLocationBottomSheet from '../../../shared/components/location/SelectLocationBottomSheet'
import PaymentBottomWithLocation from '../../../shared/components/common/PaymentBottomWithLocation'


const SUGGESTED_PRODUCTS = [
    { id: '1', image: dummyImage.acc, title: 'Royale Luxury Emulsion', brand: 'Asian Paint', price: '₹400', rating: '4.5', save: 'Save 6%', desc: '5L Matte Washable' },
    { id: '2', image: dummyImage.asianpaints, title: 'Royale Luxury Emulsion', brand: 'Asian Paint', price: '₹400', rating: '4.5', save: 'Save 6%', desc: '5L Matte Washable' },
    { id: '3', image: dummyImage.birla, title: 'Royale Luxury Emulsion', brand: 'Asian Paint', price: '₹400', rating: '4.5', save: 'Save 6%', desc: '5L Matte Washable' }
]

const Checkout = ({ navigation }) => {
    const theme = useTheme()
    const { colors = {} } = theme || {}
    const locationSheetRef = useRef(null)

    const [selectedAddress, setSelectedAddress] = useState(null)
    const [selectedPayment] = useState('PhonePe UPI')

    const totalAmount = 1200
    const hasAddress = !!selectedAddress

    const openLocationSheet = () => {
        locationSheetRef.current?.present()
    }

    const handlePlaceOrder = () => {
        if (!hasAddress) {
            openLocationSheet()
            return
        }

        navigation.navigate('Payment')
    }

    const renderContent = () => (
        <View style={{ paddingHorizontal: s(8) }}>
            <CartDeliveryCard />

            <View style={{ marginTop: vs(20) }}>
                <SuggestedProductsList data={SUGGESTED_PRODUCTS} />
            </View>

            <View style={{ marginTop: vs(16), paddingHorizontal: s(18) }}>
                <SeeMoreCard
                    title="See more products"
                    images={[dummyImage.acc, dummyImage.bundlebucket, dummyImage.acc]}
                />
            </View>

            <View style={{ marginTop: vs(20), marginBottom: vs(20) }}>
                <BillDetailsCard />
            </View>
        </View>
    )

    return (
        <MainView topSafe bottomSafe backgroundColor={colors.background}>
            <CustomHeader
                title="Cart"
                RightIconComponent={<Share2 size={20} color={colors.textPrimary} />}
                noShadow
            />

            <FlatList
                data={[{ id: 'cart' }]}
                keyExtractor={(item) => item.id}
                renderItem={renderContent}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: vs(200) }}
            />

            <PaymentBottomWithLocation
                amount={totalAmount}
                address={selectedAddress}
                paymentMethod={selectedPayment}
                onPressAddress={openLocationSheet}
                onPressPayment={() => navigation.navigate('Payment')}
                onPressCTA={handlePlaceOrder}
            />

            <SelectLocationBottomSheet
                ref={locationSheetRef}
                onUseCurrent={() => {
                    setSelectedAddress({ id: 1, title: 'Home - Huzurganj' })
                    locationSheetRef.current?.dismiss()
                }}
                onAddAddress={() => navigation.navigate('AddAddress')}
            />
        </MainView>
    )
}

export default Checkout