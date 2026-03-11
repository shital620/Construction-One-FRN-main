import React, { useMemo } from 'react'
import {
    View,
    StyleSheet,
    TouchableOpacity,
    Image
} from 'react-native'

import AppText from '../ui/AppText'
import { useTheme } from '../../context/ThemeContext'
import { s, vs, fs } from '../../constant'
import { ChevronRight } from 'lucide-react-native'

const SeeMoreCard = ({
    title = 'See more',
    images = [],
    onPress
}) => {

    const { colors } = useTheme()
    const styles = useMemo(() => createStyles(colors), [colors])

    return (
        <TouchableOpacity
            activeOpacity={0.85}
            style={styles.container}
            onPress={onPress}
        >

            {/* Avatars */}
            <View style={styles.avatarGroup}>
                {images.slice(0, 3).map((img, index) => (
                    <Image
                        key={index}
                        source={img}
                        style={[
                            styles.avatar,
                            index !== 0 && styles.avatarOverlap,
                            { zIndex: 3 - index }
                        ]}
                    />
                ))}
            </View>

            {/* Text */}
            <AppText style={styles.title}>
                {title}
            </AppText>

            {/* Arrow */}
            <ChevronRight size={18} color={colors.textSecondary} />

        </TouchableOpacity>
    )
}

export default React.memo(SeeMoreCard)

const createStyles = (colors) =>
    StyleSheet.create({

        container: {
            marginTop: vs(18),
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: vs(12),
            paddingHorizontal: s(18),
            borderRadius: 10,
            borderWidth: 1,
            borderColor: colors.border,
            backgroundColor: colors.card,
            shadowColor: '#000',
            shadowOpacity: 0.06,
            shadowRadius: 8,
            shadowOffset: { width: 0, height: 4 },
            elevation: 2
        },

        avatarGroup: {
            flexDirection: 'row',
            alignItems: 'center'
        },

        avatar: {
            width: s(38),
            height: s(38),
            borderRadius: s(19),
            borderWidth: 2,
            borderColor: colors.card
        },

        avatarOverlap: {
            marginLeft: -s(14)
        },

        title: {
            flex: 1,
            marginLeft: s(14),
            fontSize: fs(15),
            fontWeight: '600',
            color: colors.textPrimary
        }

    })