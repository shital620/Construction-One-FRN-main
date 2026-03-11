import React from 'react'
import { View, StyleSheet } from 'react-native'
import AppText from '../../../shared/components/ui/AppText'
import { useTheme } from '../../../shared/context/ThemeContext'
import { RF, s, vs } from '../../../shared/constant'
import RatingSummary from '../card/RatingSummary'
import ReviewCard from '../card/ReviewCard'
import { Icon } from '../../../shared/constant/images'


const RATING_BREAKDOWN = [
    { star: 5, value: 0.9 },
    { star: 4, value: 0.7 },
    { star: 3, value: 0.5 },
    { star: 2, value: 0.3 },
    { star: 1, value: 0.1 },
]

const REVIEWS = [
    {
        id: '1',
        name: 'Shreyansh Mishra',
        date: '12 Feb 2025',
        rating: 4,
        review:
            'Great experience working with the architect...',
        verified: true,
        avatar: Icon.avatarprofile,
    },
    {
        id: '2',
        name: 'Shyam Mishra',
        date: '18 Feb 2026',
        rating: 4,
        review:
            'Nice platform for B2B bussiness.',
        verified: true,
        avatar: Icon.avatarprofile,
    },
]

const RatingsSection = () => {

    const { colors } = useTheme()
    const styles = getStyles(colors)

    return (
        <View style={styles.container}>

            <AppText style={styles.heading}>
                Reviews & Ratings
            </AppText>

            <RatingSummary
                rating={4.5}
                totalReviews={273}
                recommendedPercent={88}
                breakdown={RATING_BREAKDOWN}
            />

            {REVIEWS.map(item => (
                <ReviewCard key={item.id} item={item} />
            ))}

        </View>
    )
}

export default RatingsSection

const getStyles = (colors, isDark) =>
    StyleSheet.create({

        container: {
            paddingHorizontal: s(16),
            paddingTop: vs(12),
            paddingBottom: vs(40),
        },

        heading: {
            fontSize: RF(15),
            fontWeight: '700',
            marginBottom: vs(16),
            color: colors.textPrimary,
        },


    })
