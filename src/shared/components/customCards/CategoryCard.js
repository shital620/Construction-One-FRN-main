import React, { useMemo } from 'react';
import { View, Image, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { s, vs, fs, Fonts } from '../../constant';
import { useTheme } from '../../context/ThemeContext';

const CategoryCard = ({ item, onPress, isBrowse = false }) => {
    const { colors } = useTheme();
    const styles = useMemo(() => getStyles(colors, isBrowse), [colors, isBrowse]);

    return (
        <TouchableOpacity
            style={styles.container}
            activeOpacity={0.8}
            onPress={() => onPress?.(item)}
        >
            <View style={styles.imageContainer}>
                <Image
                    source={item.image}
                    style={styles.image}
                    resizeMode="contain"
                />
            </View>
            <Text style={styles.title} numberOfLines={2}>
                {item.title}
            </Text>
        </TouchableOpacity>
    );
};

const getStyles = (colors, isBrowse) => StyleSheet.create({
    container: {
        alignItems: 'center',
        width: isBrowse ? s(100) : s(60),
    },
    imageContainer: {
        width: isBrowse ? s(100) : s(60),
        height: isBrowse ? s(80) : s(60),
        borderRadius: isBrowse ? s(10) : s(30),
        backgroundColor: colors.background,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: isBrowse ? vs(2) : vs(8),
        borderWidth: isBrowse ? 0 : 1.2,
        borderColor: colors.border || '#E0E0E0',
    },
    image: {
        width: isBrowse ? '90%' : '75%',
        height: isBrowse ? '90%' : '75%',
        resizeMode: 'contain',
    },
    title: {
        fontSize: isBrowse ? fs(13) : fs(10),
        fontFamily: isBrowse ? Fonts.MontserratExtraBold : Fonts.InterMedium,
        color: colors.textPrimary,
        textAlign: 'center',
        lineHeight: isBrowse ? fs(14) : fs(13),
    },
});

export default CategoryCard;
