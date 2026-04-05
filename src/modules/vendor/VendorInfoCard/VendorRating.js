import React, { useMemo } from 'react'
import { View, StyleSheet } from 'react-native'
import AppText from '../../../shared/components/ui/AppText'
import { useTheme } from '../../../shared/context/ThemeContext'
import { s, vs, fs } from '../../../shared/constant'
import { Star } from 'lucide-react-native'

const VendorRating = ({
    rating = '4.5',
    reviews = '1k+ reviews'
}) => {

    const theme = useTheme()
    const { colors = {} } = theme || {}
    const styles = useMemo(() => getStyles(colors), [colors])

    return (
        <View style={styles.container}>
            <View style={styles.badge}>

                <View style={styles.iconWrapper}>
                    <Star
                        size={fs(12)}
                        color="#FFC107"
                        fill="#FFC107"
                    />
                </View>

                <AppText style={styles.badgeText}>
                    {rating}
                </AppText>

                <AppText style={styles.reviewText}>
                    ({reviews})
                </AppText>

            </View>
        </View>
    )
}

export default VendorRating

const getStyles = (colors) =>
    StyleSheet.create({

        container: {
            marginTop: vs(10),
            marginBottom: vs(8)
        },

        badge: {
            backgroundColor: colors.primary,
            paddingHorizontal: s(12),
            paddingVertical: vs(12),
            borderRadius: s(30),
            alignSelf: 'flex-start',
            flexDirection: 'row',
            alignItems: 'center',
        },

        iconWrapper: {
            justifyContent: 'center',
            alignItems: 'center',
            marginRight: s(6)
        },

        badgeText: {
            fontSize: fs(14),
            color: '#FFFFFF',
            lineHeight: fs(16)
        },

        reviewText: {
            fontSize: fs(13),
            color: 'rgba(255,255,255,0.85)',
            marginLeft: s(4),
            lineHeight: fs(15)
        }

    })