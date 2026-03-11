import React, { useMemo } from 'react'
import {
    View,
    FlatList,
    Image,
    StyleSheet,
    TouchableOpacity
} from 'react-native'

import AppText from '../ui/AppText'
import { useTheme } from '../../context/ThemeContext'
import { fs, s, vs } from '../../constant'


const PopularCategories = ({ data = [], onPress }) => {

    const { colors } = useTheme()
    const styles = useMemo(() => createStyles(colors), [colors])

    const renderItem = ({ item }) => (
        <TouchableOpacity
            style={styles.card}
            onPress={() => onPress?.(item)}
            activeOpacity={0.85}
        >

            {/* IMAGE */}
            <View style={styles.imageWrapper}>
                <Image
                    source={item.image}
                    style={styles.image}
                    resizeMode="contain"
                />
            </View>

            <AppText
                variant="caption"
                weight="PoppinsMedium"
                style={styles.title}
                numberOfLines={1}
            >
                {item.title}
            </AppText>

        </TouchableOpacity>
    )

    return (
        <View style={styles.container}>

            <AppText
                variant="h4"
                weight="PoppinsSemiBold"
                style={styles.titletop}
            >
                Popular Categories
            </AppText>

            <View style={styles.gridContainer}>
                {data.map((item) => (
                    <React.Fragment key={item.id}>
                        {renderItem({ item })}
                    </React.Fragment>
                ))}
            </View>

        </View>
    )
}

export default React.memo(PopularCategories)
const createStyles = (colors) => StyleSheet.create({

    container: {
        paddingHorizontal: s(16),
        marginTop: vs(20)
    },

    titletop: {
        fontWeight: '700',
        color: colors.textPrimary
    },

    /* CARD */

    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginTop: vs(16)
    },
    card: {
        width: '31%',
        borderRadius: s(16),
        paddingVertical: vs(10),
        marginBottom: vs(18),
        alignItems: 'center',
    },

    /* IMAGE WRAPPER */

    imageWrapper: {
        width: '100%',
        height: vs(90),
        borderRadius: s(14),
        borderWidth: 1.5,
        justifyContent: 'center',
        alignItems: 'center',
        borderColor: colors.primary,
        backgroundColor: colors.surface
    },

    image: {
        width: s(80),
        height: vs(70)
    },

    /* TITLE */

    title: {
        marginTop: vs(8),
        textAlign: 'center',
        fontSize: fs(11),
        color: colors.textPrimary
    },

    columnWrapper: {
        justifyContent: 'space-between'
    },

    listContent: {
        marginTop: vs(16)
    }

})
