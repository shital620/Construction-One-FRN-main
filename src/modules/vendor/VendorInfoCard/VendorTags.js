import React, { useMemo } from 'react'
import { View, StyleSheet, Image } from 'react-native'
import AppText from '../../../shared/components/ui/AppText'
import { useTheme } from '../../../shared/context/ThemeContext'
import { s, vs, fs } from '../../../shared/constant'

const VendorTags = ({ tags = [] }) => {

    const theme = useTheme()
    const { colors = {} } = theme || {}
    const styles = useMemo(() => getStyles(colors), [colors])

    if (!tags.length) return null

    return (
        <View style={styles.container}>
            {tags.map((tag, index) => (
                <View key={index} style={styles.tag}>

                    {tag.icon && (
                        <Image
                            source={tag.icon}
                            style={styles.icon}
                        />
                    )}

                    <AppText style={styles.tagText}>
                        {tag.label}
                    </AppText>

                </View>
            ))}
        </View>
    )
}

export default VendorTags
const getStyles = (colors) =>
    StyleSheet.create({

        container: {
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: s(8),
            marginBottom: vs(14)
        },

        tag: {
            flexDirection: 'row',
            alignItems: 'center',

            backgroundColor: colors.surface,
            paddingHorizontal: s(6),
            paddingVertical: vs(6),
            borderRadius: 30,

            borderWidth: 1,
            borderColor: colors.border,
        },

        icon: {
            width: s(20),
            height: vs(20),
            resizeMode: 'contain',
            marginRight: s(6),
        },

        tagText: {
            fontSize: fs(12),
            color: colors.textPrimary,
            fontWeight: '500'
        }

    })
