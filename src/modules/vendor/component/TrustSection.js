import React, { useState } from 'react'
import {
    View,
    StyleSheet,
    LayoutAnimation,
    Platform
} from 'react-native'

import AppText from '../../../shared/components/ui/AppText'
import { useTheme } from '../../../shared/context/ThemeContext'
import { s, vs } from '../../../shared/constant'

import { Icon, vendor } from '../../../shared/constant/images'
import DropDownCard from '../card/DropDownCard'



const TRUST_DATA = [
    {
        id: '1',
        title: 'Construction One Verified',
        description:
            'Buy 100+ Ultratech PPC bags\nSave ₹15 per bag on bulk purchase',
        icon: vendor.invoice,
    },
    {
        id: '2',
        title: 'GST Compliant',
        description: 'On order above ₹50,000',
        icon: vendor.gst,
    },
    {
        id: '3',
        title: 'BIS Certified Products',
        description:
            'Get valid GST Invoice on all bulk orders',
        icon: vendor.bisCert,
    },
    {
        id: '4',
        title: 'Secure Payments',
        description:
            'Get valid GST Invoice on all bulk orders',
        icon: vendor.secure,
    },
]

const TrustSection = () => {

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
                Trust & Compliance
            </AppText>

            {TRUST_DATA.map(item => (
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

export default TrustSection
const getStyles = (colors) =>
    StyleSheet.create({

        container: {
            paddingHorizontal: s(16),
            paddingTop: vs(12),
            paddingBottom: vs(40),
        },

        heading: {
            fontSize: 15,
            fontWeight: '700',
            marginBottom: vs(16),
            color: colors.textPrimary,
        },

    })
