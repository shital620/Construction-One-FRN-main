// import React, { useMemo } from 'react'
// import { View, Image, TouchableOpacity, StyleSheet } from 'react-native'
// import AppText from '../../../shared/components/ui/AppText'
// import { useTheme } from '../../../shared/context/ThemeContext'
// import { s, vs, fs } from '../../../shared/constant'
// import { dummyImage, Icon } from '../../../shared/constant/images'
// import { FileText } from 'lucide-react-native'

// const ProductCard = ({ orderType = 'Rental' }) => {

//     const { colors } = useTheme()
//     const styles = useMemo(() => getStyles(colors), [colors])

//     const isBulk = orderType === 'Bulk'

//     return (
//         <View style={styles.card}>

//             {/* IMAGE SECTION */}
//             <View style={styles.imageContainer}>
//                 <Image
//                     source={dummyImage.cement}
//                     style={styles.productImage}
//                 />

//                 {/* Wishlist */}
//                 <TouchableOpacity style={styles.wishlistBtn}>
//                     <Image
//                         source={Icon.redheart}
//                         style={styles.wishlistIcon}
//                     />
//                 </TouchableOpacity>

//                 {/* Add Button */}
//                 <TouchableOpacity style={styles.addBtn}>
//                     <AppText style={styles.addText}>
//                         Add +
//                     </AppText>
//                 </TouchableOpacity>
//             </View>


//             {/* TITLE */}
//             <AppText style={styles.title}>
//                 {isBulk ? 'Ultra Tech Cement' : 'Prime Cement'}
//             </AppText>

//             {isBulk ? (
//                 <>
//                     {/* BULK UI */}
//                     <View style={styles.bulkRow}>
//                         <AppText style={styles.moqText}>
//                             MOQ 50 Bags
//                         </AppText>

//                         <AppText style={styles.bulkPrice}>
//                             ₹390 /bag
//                         </AppText>
//                     </View>

//                     <View style={styles.bulkBottomRow}>
//                         <TouchableOpacity style={styles.rfqBtn}>
//                             <FileText
//                                 size={16}
//                                 color="#FF6A00"
//                                 style={{ marginRight: 6 }}
//                             />
//                             <AppText style={styles.rfqText}>
//                                 RFQ
//                             </AppText>
//                         </TouchableOpacity>


//                         <View style={styles.saveBadge}>
//                             <AppText style={styles.saveText}>
//                                 Save 6%
//                             </AppText>
//                         </View>
//                     </View>
//                     <AppText style={styles.vendor}>
//                         Ramesh Trades
//                     </AppText>
//                 </>
//             ) : (
//                 <>
//                     {/* RENTAL UI */}
//                     {/* RENTAL UI */}
//                     <View style={styles.priceContainer}>

//                         {/* LEFT SIDE */}
//                         <View style={styles.priceLeft}>
//                             <AppText style={styles.price}>
//                                 ₹395
//                             </AppText>

//                             <AppText style={styles.oldPrice}>
//                                 ₹420
//                             </AppText>
//                         </View>

//                         {/* RIGHT SIDE */}
//                         <View style={styles.priceRight}>
//                             <AppText style={styles.rating}>
//                                 (4.8)
//                             </AppText>

//                             <View style={styles.saveBadge}>
//                                 <AppText style={styles.saveText}>
//                                     Save 6%
//                                 </AppText>
//                             </View>
//                         </View>

//                     </View>

//                     <AppText style={styles.vendor}>
//                         Ramesh Trades
//                     </AppText>

//                 </>
//             )}

//         </View>
//     )
// }

// export default ProductCard
// const getStyles = (colors) =>
//     StyleSheet.create({

//         card: {
//             width: '48%',
//             backgroundColor: colors.surface,
//             borderRadius: s(16),
//             padding: s(10),
//             marginBottom: vs(14),

//             shadowColor: '#000',
//             shadowOpacity: 0.06,
//             shadowRadius: 6,
//             shadowOffset: { width: 0, height: 3 },
//             elevation: 3,
//         },

//         /* IMAGE */

//         imageContainer: {
//             backgroundColor: '#E9DED4',
//             borderRadius: s(14),
//             height: 110,
//             alignItems: 'center',
//             justifyContent: 'center',
//             position: 'relative'
//         },

//         productImage: {
//             width: '65%',
//             height: 90,
//             resizeMode: 'contain'
//         },

//         addBtn: {
//             position: 'absolute',
//             right: 8,
//             bottom: 8,
//             backgroundColor: '#FF7A00',
//             paddingHorizontal: 10,
//             paddingVertical: 4,
//             borderRadius: 8,
//         },

//         addText: {
//             color: '#fff',
//             fontSize: fs(11),
//             fontWeight: '600'
//         },

//         wishlistBtn: {
//             position: 'absolute',
//             top: 8,
//             right: 8,
//             backgroundColor: '#fff',
//             width: 28,
//             height: 28,
//             borderRadius: 14,
//             alignItems: 'center',
//             justifyContent: 'center',

//             shadowColor: '#000',
//             shadowOpacity: 0.15,
//             shadowRadius: 4,
//             shadowOffset: { width: 0, height: 2 },
//             elevation: 4,
//         },

//         wishlistIcon: {
//             width: 14,
//             height: 14,
//             resizeMode: 'contain'
//         },

//         /* TITLE */

//         title: {
//             fontSize: fs(14),
//             fontWeight: '600',
//             color: colors.textPrimary,
//             marginTop: vs(8)
//         },

//         vendor: {
//             marginTop: vs(4),
//             fontSize: fs(11),
//             color: colors.textSecondary
//         },

//         /* RENTAL */

//         priceRow: {
//             flexDirection: 'row',
//             alignItems: 'center',
//             marginTop: vs(4),
//             flexWrap: 'wrap'
//         },
//         priceContainer: {
//             flexDirection: 'row',
//             justifyContent: 'space-between',
//             marginTop: vs(6)
//         },
//         priceLeft: {
//             flexDirection: 'row',
//             alignItems: 'center'
//         },
//         priceRight: {
//             alignItems: 'flex-end'
//         },

//         price: {
//             fontSize: fs(15),
//             fontWeight: '700',
//             color: colors.textPrimary
//         },

//         oldPrice: {
//             marginLeft: 6,
//             fontSize: fs(12),
//             textDecorationLine: 'line-through',
//             color: colors.textSecondary
//         },
//         rating: {
//             fontSize: fs(12),
//             color: colors.textSecondary,
//             marginBottom: 4
//         },

//         /* BULK */

//         bulkRow: {
//             flexDirection: 'row',
//             alignItems: 'center',
//             marginTop: vs(4),
//             flexWrap: 'wrap'
//         },

//         moqText: {
//             fontSize: fs(12),
//             fontWeight: '600',
//             color: '#FF6A00'
//         },

//         bulkPrice: {
//             marginLeft: 6,
//             fontSize: fs(13),
//             fontWeight: '700',
//             color: colors.textPrimary
//         },

//         bulkBottomRow: {
//             flexDirection: 'row',
//             alignItems: 'center',
//             justifyContent: 'space-between',
//             marginTop: vs(6)
//         },

//         rfqBtn: {
//             flexDirection: 'row',
//             alignItems: 'center',
//             borderWidth: 1.5,
//             borderColor: '#FF6A00',
//             paddingVertical: 4,
//             paddingHorizontal: 10,
//             borderRadius: 20,
//             backgroundColor: '#FFF4EB'
//         },

//         rfqText: {
//             color: '#FF6A00',
//             fontSize: fs(11),
//             fontWeight: '600'
//         },

//         /* COMMON BADGE */

//         saveBadge: {
//             backgroundColor: '#FF7A00',
//             paddingHorizontal: 6,
//             paddingVertical: 2,
//             borderRadius: 6
//         },

//         saveText: {
//             color: '#fff',
//             fontSize: fs(10),
//             fontWeight: '600'
//         },

//     })











import React, { useMemo } from 'react'
import {
    View,
    Image,
    TouchableOpacity,
    StyleSheet,
    Pressable,
    Platform,
} from 'react-native'
import AppText from '../../../shared/components/ui/AppText'
import { useTheme } from '../../../shared/context/ThemeContext'
import { s, vs, fs, FONTS } from '../../../shared/constant'
import { dummyImage, Icon } from '../../../shared/constant/images'
import { FileText, Star } from 'lucide-react-native'

const ProductCard = ({
    orderType = 'Rental',
    onPress,
    handleRFQ,
    index,
}) => {
    const { colors, isDark } = useTheme()
    const styles = useMemo(
        () => getStyles(colors, isDark),
        [colors, isDark]
    )

    const isBulk = orderType === 'Bulk'

    return (
        <Pressable
            style={styles.card}
            onPress={onPress}
        >
            {/* IMAGE SECTION */}
            <View style={styles.imageContainer}>
                <Image
                    source={index % 2 == 0 ? dummyImage.white_cement : dummyImage.cement}
                    style={styles.productImage}
                />

                {/* Wishlist */}
                <TouchableOpacity style={styles.wishlistBtn}>
                    <Image
                        source={Icon.redheart}
                        style={styles.wishlistIcon}
                    />
                </TouchableOpacity>

                {/* Add Button */}
                <TouchableOpacity style={styles.addBtn}>
                    <AppText style={styles.addText}>
                        Add +
                    </AppText>
                </TouchableOpacity>
            </View>

            <AppText style={styles.title}>
                {isBulk
                    ? 'Ultra Tech Cement'
                    : 'Prime Cement'}
            </AppText>

            {/* Weight for Retail */}
            {!isBulk && (
                <AppText style={styles.weight}>
                    50 kg Bag
                </AppText>
            )}

            {isBulk ? (
                <>
                    {/* BULK UI */}
                    <View style={styles.bulkRow}>
                        <AppText style={styles.moqText}>
                            MOQ 50 Bags
                        </AppText>

                        <AppText style={styles.bulkPrice}>
                            ₹390 /bag
                        </AppText>
                    </View>

                    <View style={styles.bulkBottomRow}>
                        <TouchableOpacity style={styles.rfqBtn}>
                            <FileText
                                size={14}
                                color={colors.primary}
                                style={{ marginRight: 4 }}
                            />
                            <AppText style={styles.rfqText} onPress={handleRFQ}>
                                RFQ
                            </AppText>
                        </TouchableOpacity>

                        <View style={styles.saveBadge}>
                            <AppText style={styles.saveText}>
                                Save 6%
                            </AppText>
                        </View>
                    </View>

                    <AppText style={styles.vendor}>
                        Ramesh Traders
                    </AppText>
                </>
            ) : (
                <>
                    {/* RENTAL UI */}
                    <View style={styles.priceContainer}>
                        <View style={styles.priceLeft}>
                            <AppText style={styles.price}>
                                ₹395
                            </AppText>
                            <AppText style={styles.oldPrice}>
                                ₹420
                            </AppText>
                        </View>

                        <View style={styles.priceRight}>
                            <View style={styles.ratingRow}>
                                <Star
                                    size={12}
                                    color="#FFA500"
                                    fill="#FFA500"
                                />
                                <AppText style={styles.rating}>
                                    4.8
                                </AppText>
                            </View>

                            <View style={styles.saveBadge}>
                                <AppText style={styles.saveText}>
                                    Save 6%
                                </AppText>
                            </View>
                        </View>
                    </View>

                    <AppText style={styles.vendor}>
                        Ramesh Traders
                    </AppText>
                </>
            )}
        </Pressable>
    )
}

export default ProductCard

/* ---------------- STYLES ---------------- */

const getStyles = (colors, isDark) =>
    StyleSheet.create({
        card: {
            width: '48%',
            backgroundColor: colors.background,
            borderRadius: 18,
            padding: s(8),
            marginBottom: vs(12),

            ...Platform.select({
                ios: {
                    shadowColor: colors.textPrimary,
                    shadowOpacity: isDark ? 0.3 : 0.08,
                    shadowRadius: 8,
                    shadowOffset: { width: 0, height: 4 },
                },
                android: {
                    elevation: isDark ? 4 : 2,
                },
            }),
        },

        imageContainer: {
            backgroundColor: colors.surfaceLight,
            borderRadius: 14,
            height: 110,
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
        },
        weight: {
            fontSize: fs(12),
            color: colors.textSecondary,
            marginTop: vs(2),
            fontFamily: FONTS.MontserratRegular
        },
        productImage: {
            width: '65%',
            height: 90,
            resizeMode: 'contain',
        },

        wishlistBtn: {
            position: 'absolute',
            top: 8,
            right: 8,
            backgroundColor: colors.background,
            width: 28,
            height: 28,
            borderRadius: 14,
            alignItems: 'center',
            justifyContent: 'center',
            elevation: 4,
        },

        wishlistIcon: {
            width: 14,
            height: 14,
            resizeMode: 'contain',
        },

        addBtn: {
            position: 'absolute',
            right: 8,
            bottom: 8,
            backgroundColor: colors.primary,
            paddingHorizontal: 10,
            paddingVertical: 4,
            borderRadius: 8,
        },

        addText: {
            color: '#fff',
            fontSize: fs(11),
            fontWeight: '600',
        },
        title: {
            fontSize: fs(14),
            fontWeight: '600',
            color: colors.textPrimary,
            marginTop: vs(8),
            fontFamily: FONTS.MontserratMedium
        },

        vendor: {
            marginTop: vs(4),
            fontSize: fs(11),
            color: colors.textSecondary,
            fontFamily: FONTS.MontserratRegular
        },
        priceContainer: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: vs(6),
        },

        priceLeft: {
            flexDirection: 'row',
            alignItems: 'center',
        },

        priceRight: {
            alignItems: 'flex-end',
        },

        price: {
            fontSize: fs(15),
            fontWeight: '700',
            color: colors.textPrimary,
            fontFamily: FONTS.MontserratSemiBold
        },

        oldPrice: {
            marginLeft: 6,
            fontSize: fs(12),
            textDecorationLine: 'line-through',
            color: colors.textSecondary,
            fontFamily: FONTS.MontserratSemiBold,
            marginTop: vs(1)
        },

        ratingRow: {
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 4,
        },

        rating: {
            fontSize: fs(12),
            color: colors.textSecondary,
            marginLeft: 4,
        },

        /* BULK */

        bulkRow: {
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: vs(4),
        },

        moqText: {
            fontSize: fs(12),
            fontWeight: '600',
            color: colors.primary,
        },

        bulkPrice: {
            marginLeft: 6,
            fontSize: fs(13),
            fontWeight: '700',
            color: colors.textPrimary,
        },

        bulkBottomRow: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: vs(6),
        },

        rfqBtn: {
            flexDirection: 'row',
            alignItems: 'center',
            borderWidth: 1,
            borderColor: colors.primary,
            paddingVertical: 4,
            paddingHorizontal: 10,
            borderRadius: 20,
            backgroundColor: colors.primaryLight,
        },

        rfqText: {
            color: colors.primary,
            fontSize: fs(11),
            fontWeight: '600',
        },

        /* BADGE */

        saveBadge: {
            backgroundColor: colors.primary,
            paddingHorizontal: 6,
            paddingVertical: 2,
            borderRadius: 6,
        },

        saveText: {
            color: '#fff',
            fontSize: fs(10),
            fontWeight: '600',
        },
    })
