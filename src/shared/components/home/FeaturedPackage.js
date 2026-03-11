import React, { useMemo } from 'react'
import {
    View,
    FlatList,
    Image,
    StyleSheet,
    TouchableOpacity
} from 'react-native'
import AppText from '../ui/AppText'
import { RF } from '../../utils/responsiveFont'
import { fs, s, SIZES, vs } from '../../constant'
import { useTheme } from '../../context/ThemeContext'

const CARD_WIDTH = SIZES.WIDTH * 0.45;

const FeaturedPackage = ({
    title = 'Featured Package',
    data = [],
    onPress,
}) => {
    const { colors } = useTheme();
    const styles = useMemo(() => getStyles(colors), [colors]);

    const renderItem = ({ item }) => (
        <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => onPress?.(item)}
            style={[
                styles.card,
                { backgroundColor: item.bgColor || colors.primary },
            ]}
        >
            {/* Featured Tag */}
            <View style={styles.tag}>
                <AppText style={styles.tagText}>Featured</AppText>
            </View>

            {/* Heading */}
            <AppText style={styles.heading}>
                {item.heading}
            </AppText>

            {/* Image Wrapper */}
            <View style={styles.imageWrapper}>
                <Image
                    source={item.image}
                    style={styles.image}
                    resizeMode="contain"
                />
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <AppText style={styles.titleText}>{title}</AppText>

            <FlatList
                horizontal
                data={data}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.listContainer}
                ItemSeparatorComponent={() => <View style={{ width: s(14) }} />}
            />
        </View>
    );
};

export default React.memo(FeaturedPackage);

const getStyles = (colors) =>
    StyleSheet.create({
        container: {
            paddingHorizontal: s(16),
            marginTop: vs(20),
        },

        titleText: {
            fontSize: fs(18),
            fontWeight: '700',
            color: colors.textPrimary,
        },

        listContainer: {
            marginTop: vs(14),
        },

        /* CARD */

        card: {
            width: CARD_WIDTH,
            height: vs(210),
            borderRadius: s(20),
            overflow: 'hidden',
            elevation: 5,
            justifyContent: 'flex-start',
            alignItems: 'center',
        },

        /* FEATURED TAG */

        tag: {
            position: 'absolute',
            top: 0,
            alignSelf: 'center',
            backgroundColor: colors.surface,
            paddingHorizontal: s(16),
            paddingVertical: vs(6),
            borderBottomLeftRadius: s(12),
            borderBottomRightRadius: s(12),
            zIndex: 10,
        },

        tagText: {
            fontSize: fs(12),
            fontWeight: '600',
            color: colors.textPrimary,
        },

        /* HEADING */

        heading: {
            marginTop: vs(48),
            fontSize: fs(20),
            fontWeight: '700',
            color: '#FFFFFF',
            textAlign: 'center',
        },

        /* IMAGE */

        imageWrapper: {
            position: 'absolute',
            bottom: 0,
            width: '100%',
            height: vs(120),
            justifyContent: 'center',
            alignItems: 'center',
        },

        image: {
            width: '100%',
            height: '100%',
        },
    });
