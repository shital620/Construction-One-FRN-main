import React from 'react'
import {
    View,
    StyleSheet,
    Image,
    TouchableOpacity,
} from 'react-native'
import { ArrowLeft } from 'lucide-react-native'
import AppText from '../../../shared/components/ui/AppText'
import { s, vs, fs, FONTS } from '../../../shared/constant'
import { dummyImage } from '../../../shared/constant/images'

const ProductPreviewSection = ({ onBack }) => {

    return (
        <View style={styles.container}>

            {/* 🔙 Back Arrow */}
            <TouchableOpacity
                style={styles.backBtn}
                onPress={onBack}
                activeOpacity={0.7}
            >
                <ArrowLeft size={22} color="#1F2937" />
            </TouchableOpacity>

            {/* TITLE */}
            <AppText style={styles.title}>
                Trending
            </AppText>

            {/* PRODUCT IMAGE */}
            <Image
                source={dummyImage.cementDelivery}
                style={styles.image}
            />

            {/* PRODUCT NAME */}
            <AppText style={styles.productName}>
                UltraTech PPC Cement (50 kg)
            </AppText>

            {/* PRICE */}
            <AppText style={styles.price}>
                ₹395
            </AppText>

            {/* BUTTON */}
            <TouchableOpacity style={styles.button}>
                <AppText style={styles.buttonText}>
                    Save to wishlist
                </AppText>
            </TouchableOpacity>

            {/* DOTS */}
            <View style={styles.dotRow}>
                <View style={styles.dot} />
                <View style={styles.dotActive} />
                <View style={styles.dot} />
                <View style={styles.dot} />
            </View>

        </View>
    )
}

export default ProductPreviewSection

const styles = StyleSheet.create({

    container: {
        backgroundColor: '#F8E5D4',
        alignItems: 'center',
        paddingTop: vs(55),
        paddingBottom: vs(35),
    },

    backBtn: {
        position: 'absolute',
        top: vs(50),
        left: s(16),
        zIndex: 10,
    },

    title: {
        fontSize: fs(18),
        fontFamily: FONTS.MontserratBold,
        marginBottom: vs(18),
        color: '#1F2937',
    },

    image: {
        width: s(220),
        height: s(160),
        resizeMode: 'contain',
    },

    productName: {
        marginTop: vs(18),
        fontSize: fs(15),
        fontFamily: FONTS.MontserratSemiBold,
        color: '#1F2937',
        textAlign: 'center',
    },

    price: {
        marginTop: vs(6),
        fontSize: fs(17),
        fontFamily: FONTS.MontserratSemiBold,
        color: '#111827',
    },

    button: {
        marginTop: vs(14),
        backgroundColor: '#F97316',
        paddingHorizontal: s(24),
        paddingVertical: vs(10),
        borderRadius: s(5),
    },

    buttonText: {
        color: '#fff',
        fontFamily: FONTS.MontserratRegular,
        fontSize: fs(13),
    },

    dotRow: {
        flexDirection: 'row',
        marginTop: vs(14),
    },

    dot: {
        width: 7,
        height: 7,
        borderRadius: 3.5,
        backgroundColor: '#C4C4C4',
        marginHorizontal: 4,
    },

    dotActive: {
        width: 7,
        height: 7,
        borderRadius: 3.5,
        backgroundColor: '#111827',
        marginHorizontal: 4,
    },

})