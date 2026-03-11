// import React, { useState } from 'react'
// import {
//     View,
//     TouchableOpacity,
//     StyleSheet,
//     LayoutAnimation,
//     Platform,
//     UIManager,
//     Image
// } from 'react-native'

// import AppText from '../../../shared/components/ui/AppText'
// import { useTheme } from '../../../shared/context/ThemeContext'
// import { s, vs, RF } from '../../../shared/constant'
// import { ChevronDown } from 'lucide-react-native'
// import { Icon } from '../../../shared/constant/images'

// if (Platform.OS === 'android') {
//     UIManager.setLayoutAnimationEnabledExperimental?.(true)
// }

// /* ------------------ DATA ------------------ */

// const OFFERS = [
//     {
//         id: '1',
//         title: 'Bulk Discount',
//         description:
//             'Buy 100+ Ultratech PPC bags\nSave ₹15 per bag on bulk purchase',
//         icon: Icon.billing,
//     },
//     {
//         id: '2',
//         title: 'Free Delivery',
//         description: 'On order above ₹ 50,000',
//         icon: Icon.barcode,
//     },
//     {
//         id: '3',
//         title: 'GST Invoice Guarantee',
//         description: 'Get valid GST Invoice on all bulk orders',
//         icon: Icon.fastDelivery,
//     },
//     {
//         id: '4',
//         title: 'Pick Lock: 7 Days',
//         description: 'Get valid GST Invoice on all bulk orders',
//         icon: Icon.cart,
//     },
// ]

// /* ------------------ COMPONENT ------------------ */

// const OffersList = () => {
//     const { colors, isDark } = useTheme()
//     const styles = getStyles(colors, isDark)

//     const [expandedId, setExpandedId] = useState(null)

//     const handleToggle = (id) => {
//         LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut)
//         setExpandedId(prev => (prev === id ? null : id))
//     }

//     return (
//         <View style={styles.container}>
//             <AppText style={styles.heading}>
//                 Offers & Bulk Benefits
//             </AppText>

//             {OFFERS.map(item => {
//                 const isExpanded = expandedId === item.id

//                 return (
//                     <TouchableOpacity
//                         key={item.id}
//                         activeOpacity={0.9}
//                         style={styles.card}
//                         onPress={() => handleToggle(item.id)}
//                     >
//                         <View style={styles.row}>

//                             {/* Icon */}
//                             <View style={styles.iconWrapper}>
//                                 <Image
//                                     source={item.icon}
//                                     style={styles.icon}
//                                     resizeMode="contain"
//                                 />
//                             </View>

//                             {/* Text */}
//                             <View style={styles.content}>
//                                 <AppText style={styles.title}>
//                                     {item.title}
//                                 </AppText>

//                                 {isExpanded && (
//                                     <AppText style={styles.description}>
//                                         {item.description}
//                                     </AppText>
//                                 )}
//                             </View>

//                             {/* Arrow */}
//                             <ChevronDown
//                                 size={18}
//                                 color={colors.textSecondary}
//                                 style={{
//                                     transform: [
//                                         {
//                                             rotate: isExpanded
//                                                 ? '180deg'
//                                                 : '0deg',
//                                         },
//                                     ],
//                                 }}
//                             />
//                         </View>
//                     </TouchableOpacity>
//                 )
//             })}
//         </View>
//     )
// }




import React, { useState } from 'react'
import {
    View,
    StyleSheet,
    LayoutAnimation,
    Platform
} from 'react-native'

import AppText from '../../../shared/components/ui/AppText'
import { useTheme } from '../../../shared/context/ThemeContext'
import { RF, s, vs } from '../../../shared/constant'
import { Icon, vendor } from '../../../shared/constant/images'

import DropDownCard from '../card/DropDownCard'



/* ---------------- DATA ---------------- */

const OFFERS = [
    {
        id: '1',
        title: 'Bulk Discount',
        description:
            'Buy 100+ Ultratech PPC bags\nSave ₹15 per bag on bulk purchase',
        icon: vendor.discount,
    },
    {
        id: '2',
        title: 'Free Delivery',
        description: 'On order above ₹50,000',
        icon: vendor.truck,
    },
    {
        id: '3',
        title: 'GST Invoice Guarantee',
        description: 'Get valid GST Invoice on all bulk orders',
        icon: vendor.invoice,
    },
    {
        id: '4',
        title: 'Pick Lock: 7 Days',
        description: 'Get valid GST Invoice on all bulk orders',
        icon: vendor.clock,
    },
]

/* ---------------- COMPONENT ---------------- */

const OffersList = () => {

    const { colors } = useTheme()
    const styles = getStyles(colors)

    const [expandedId, setExpandedId] = useState(null)

    const toggle = (id) => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut)
        setExpandedId(prev => (prev === id ? null : id))
    }

    return (
        <View style={styles.container}>

            <AppText style={styles.heading}>
                Offers & Bulk Benefits
            </AppText>

            {OFFERS.map(item => (
                <DropDownCard
                    key={item.id}
                    title={item.title}
                    description={item.description}
                    icon={item.icon}
                    expanded={expandedId === item.id}
                    onPress={() => toggle(item.id)}
                />
            ))}

        </View>
    )
}

export default OffersList



const getStyles = (colors, isDark) =>
    StyleSheet.create({

        container: {
            paddingHorizontal: s(16),
            paddingTop: vs(12),
            paddingBottom: vs(30),
        },

        heading: {
            fontSize: RF(15),
            fontWeight: '700',
            marginBottom: vs(16),
            color: colors.textPrimary,
        },

        card: {
            backgroundColor: isDark
                ? colors.surfaceElevated
                : colors.surface,

            borderRadius: s(16),
            paddingVertical: vs(16),
            paddingHorizontal: s(16),
            marginBottom: vs(14),

            elevation: isDark ? 4 : 2,
        },

        row: {
            flexDirection: 'row',
            alignItems: 'flex-start',
        },

        iconWrapper: {
            width: s(40),
            height: s(40),
            borderRadius: s(20),
            backgroundColor: isDark
                ? colors.surface
                : '#FFF1E6',

            alignItems: 'center',
            justifyContent: 'center',
            marginRight: s(14),
        },

        icon: {
            width: s(22),
            height: s(22),
        },

        content: {
            flex: 1,
        },

        title: {
            fontSize: RF(14),
            fontWeight: '600',
            color: colors.textPrimary,
        },

        description: {
            fontSize: RF(12),
            color: colors.textSecondary,
            marginTop: vs(6),
            lineHeight: RF(18),
        },
    })


