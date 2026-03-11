// import React, { useMemo } from 'react'
// import { View, StyleSheet, TouchableOpacity } from 'react-native'
// import { useTheme } from '../../shared/context/ThemeContext'
// import AppText from '../../shared/components/ui/AppText'
// import { s, vs, fs } from '../../shared/constant'
// import { Truck, ChevronRight } from 'lucide-react-native'

// const BulkOnlyBanner = ({
//     title = 'Bulk orders only',
//     onPress
// }) => {

//     const { colors } = useTheme()
//     const styles = useMemo(() => getStyles(colors), [colors])

//     return (
//         <TouchableOpacity
//             activeOpacity={0.8}
//             style={styles.container}
//             onPress={onPress}
//         >
//             <View style={styles.leftSection}>
//                 <Truck size={16} color={colors.primary} />

//                 <AppText weight="PoppinsMedium" style={styles.title}>
//                     {title}
//                 </AppText>
//             </View>

//             <ChevronRight size={18} color={colors.textSecondary} />
//         </TouchableOpacity>
//     )
// }

// export default BulkOnlyBanner

// const getStyles = (colors) => StyleSheet.create({

//     container: {
//         marginHorizontal: s(16),
//         marginTop: vs(12),
//         paddingVertical: vs(14),
//         paddingHorizontal: s(16),
//         borderRadius: s(12),
//         backgroundColor: colors.surfaceLight,
//         borderWidth: 1,
//         borderColor: colors.border,
//         flexDirection: 'row',
//         alignItems: 'center',
//         justifyContent: 'space-between'
//     },

//     leftSection: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         gap: s(8)
//     },

//     title: {
//         fontSize: fs(14),
//         color: colors.textPrimary
//     }

// })


import React, { useMemo } from 'react'
import { View, StyleSheet, TouchableOpacity } from 'react-native'
import { useTheme } from '../../shared/context/ThemeContext'
import AppText from '../../shared/components/ui/AppText'
import { s, vs, fs } from '../../shared/constant'
import { Truck, ChevronRight } from 'lucide-react-native'

const BulkOnlyBanner = ({
    header = 'Frequently Ordered Material',
    title = 'Bulk orders only',
    orderType = 'Bulk',
    onPress
}) => {

    const { colors } = useTheme()
    const styles = useMemo(() => getStyles(colors), [colors])

    return (
        <View style={styles.wrapper}>

            {/* Header - Always Visible */}
            <AppText
                weight="PoppinsSemiBold"
                style={styles.header}
            >
                {header}
            </AppText>

            {/* Banner - Only for Bulk */}
            {orderType === 'Bulk' && (
                <TouchableOpacity
                    activeOpacity={0.85}
                    style={styles.container}
                    onPress={onPress}
                >
                    <View style={styles.leftSection}>
                        <Truck size={16} color={colors.primary} />

                        <AppText
                            weight="PoppinsMedium"
                            style={styles.title}
                        >
                            {title}
                        </AppText>
                    </View>

                    <ChevronRight
                        size={18}
                        color={colors.textSecondary}
                    />
                </TouchableOpacity>
            )}

        </View>
    )
}

export default BulkOnlyBanner
const getStyles = (colors) =>
    StyleSheet.create({

        wrapper: {
            marginTop: vs(16),
        },

        header: {
            fontSize: fs(16),
            color: colors.textPrimary,
            paddingHorizontal: s(16),
            marginBottom: vs(8),
        },

        container: {
            marginHorizontal: s(16),
            paddingVertical: vs(12),
            paddingHorizontal: s(14),
            borderRadius: s(10),
            backgroundColor: colors.surfaceLight,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
        },

        leftSection: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: s(8),
        },

        title: {
            fontSize: fs(14),
            color: colors.textPrimary,
        },
    })