import React from 'react'
import {
    View,
    TouchableOpacity,
    StyleSheet,
    Image,
} from 'react-native'
import Ionicons from '@react-native-vector-icons/ionicons'
import AppText from '../ui/AppText'
import { s, vs, fs, Fonts } from '../../constant'
import { dummyImage } from '../../constant/images'

const ViewCartBar = ({ totalItems = 0, onPress, bottomInset = 16 }) => {
    if (totalItems === 0) return null

    return (
        <TouchableOpacity
            style={[styles.bar, { bottom: vs(bottomInset) }]}
            onPress={onPress}
            activeOpacity={0.9}
        >
            {/* Left: white-bg product thumbnail */}
            <View style={styles.thumbContainer}>
                {dummyImage?.cement ? (
                    <Image
                        source={dummyImage.cement}
                        style={styles.thumb}
                        resizeMode="contain"
                    />
                ) : (
                    <Ionicons name="cart-outline" size={s(22)} color="#1B5E20" />
                )}
            </View>

            {/* Center: label */}
            <View style={styles.labelBlock}>
                <AppText style={styles.label}>View cart</AppText>
                <AppText style={styles.subLabel}>
                    {totalItems} {totalItems === 1 ? 'item' : 'items'}
                </AppText>
            </View>

            {/* Right: chevron */}
            <Ionicons name="chevron-forward" size={s(20)} color="#FFFFFF" />
        </TouchableOpacity>
    )
}

export default ViewCartBar

const styles = StyleSheet.create({
    bar: {
        position: 'absolute',
        left: s(16),
        right: s(16),
        borderRadius: s(50),          // full pill shape
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: vs(8),
        paddingLeft: s(6),
        paddingRight: s(14),
        backgroundColor: '#1B5E20',  // dark green — matches design
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 8,
        zIndex: 100,
    },

    // White box so the product image is clearly visible
    thumbContainer: {
        width: s(46),
        height: s(46),
        borderRadius: s(10),
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: s(12),
        overflow: 'hidden',
    },
    thumb: {
        width: '100%',
        height: '100%',
    },

    labelBlock: {
        flex: 1,
    },
    label: {
        color: '#FFFFFF',
        fontSize: fs(14),
        fontFamily: Fonts.InterBold,
    },
    subLabel: {
        color: 'rgba(255,255,255,0.85)',
        fontSize: fs(11),
        fontFamily: Fonts.InterRegular,
    },
})
