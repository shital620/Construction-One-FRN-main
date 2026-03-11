import React, { useMemo } from 'react'
import {
    View,
    FlatList,
    StyleSheet,
    TouchableOpacity
} from 'react-native'
import AppText from '../ui/AppText'
import { useTheme } from '../../context/ThemeContext'
import { fs, s, vs, Fonts } from '../../constant'
import { ChevronRight } from 'lucide-react-native'

const HorizontalScroll = ({
    data = [],
    renderItem,
    title,
    showSeeAll = false,
    onSeeAllPress,
    containerStyle,
    contentContainerStyle,
    seeAllLabel = 'See All',
    renderTitleRight
}) => {

    const { colors } = useTheme()
    const styles = useMemo(() => getStyles(colors), [colors])

    if (!data || data.length === 0) return null

    return (
        <View style={[styles.container, containerStyle]}>

            {/* HEADER */}
            <View style={styles.header}>
                <View style={styles.titleContainer}>
                    {title && (
                        <AppText style={styles.title}>
                            {title}
                        </AppText>
                    )}
                    {renderTitleRight && renderTitleRight()}
                </View>

                {showSeeAll && (
                    <TouchableOpacity
                        activeOpacity={0.7}
                        onPress={onSeeAllPress}
                        style={styles.seeAllWrapper}
                    >
                        <AppText style={styles.seeAll}>
                            {seeAllLabel}
                        </AppText>
                        <ChevronRight size={14} color={colors.textMuted} style={{ marginLeft: s(2) }} />
                    </TouchableOpacity>
                )}
            </View>

            {/* LIST */}
            <FlatList
                horizontal
                data={data}
                keyExtractor={(item, index) => item.id ? item.id.toString() : index.toString()}
                renderItem={renderItem}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={[styles.listContent, contentContainerStyle]}
                ItemSeparatorComponent={() => <View style={styles.separator} />}
            />

        </View>
    )
}

export default React.memo(HorizontalScroll)

const getStyles = (colors) => StyleSheet.create({
    container: {
        marginTop: vs(20)
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: s(16),
        marginBottom: vs(12)
    },
    titleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    title: {
        fontSize: fs(18),
        fontFamily: Fonts.InterSemiBold,
        color: colors.textPrimary
    },
    seeAllWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    seeAll: {
        fontSize: fs(12),
        fontFamily: Fonts.InterRegular,
        color: colors.textMuted,
    },
    listContent: {
        paddingHorizontal: s(16)
    },
    separator: {
        width: s(12)
    }
})
