import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ArrowLeft, MoreVertical } from 'lucide-react-native';

import { FONTS, TYPOGRAPHY } from '../../constant';
import { RF } from '../../utils/responsiveFont';
import { useTheme } from '../../context/ThemeContext';

const CustomHeader = ({
    title,
    showTitle = true,
    RightIconComponent,
    onRightPress,
    transparent = false,     // Default: false
    bgColor,                 // Optional: Override background color
    noShadow = false,        // Default: false (Shadow is ON by default)
    dimmed = false           // New: Show dark overlay when true
}) => {
    const navigation = useNavigation();
    const { colors } = useTheme();

    // Generate static styles
    const styles = useMemo(() => getStyles(colors), [colors]);

    const noBackButton = ['Home', 'Trending', 'Categories', 'Vendor'];
    const isBackVisible = !noBackButton.includes(title);

    // Dynamic Style Logic
    const containerDynamicStyle = {
        backgroundColor: (transparent || dimmed)
            ? 'transparent'
            : (bgColor || colors.background),

        ...((!transparent && !noShadow && !dimmed) ? {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.15,
            shadowRadius: 5,
            elevation: 8,
            zIndex: 10,
        } : {
            elevation: 0,
            shadowOpacity: 0,
        })
    };

    return (
        <View style={[
            styles.outerContainer,
            { zIndex: dimmed ? 0 : 100 },
            dimmed && { paddingBottom: 0, marginBottom: 0 }
        ]}>
            <View style={[styles.headerInner, containerDynamicStyle]}>
                <View style={styles.leftContainer}>
                    {isBackVisible && (
                        <Pressable
                            onPress={() => navigation.goBack()}
                            style={({ pressed }) => [
                                styles.iconButton,
                                pressed && styles.pressed
                            ]}
                        >
                            <ArrowLeft size={RF(24)} color={colors.textPrimary} />
                        </Pressable>
                    )}

                    {showTitle && (
                        <Text style={styles.title}>
                            {title}
                        </Text>
                    )}
                </View>

                {(RightIconComponent || onRightPress) && (
                    <Pressable
                        onPress={onRightPress}
                        style={({ pressed }) => [
                            styles.iconButton,
                            pressed && styles.pressed
                        ]}
                    >
                        {RightIconComponent ? (
                            RightIconComponent
                        ) : (
                            <MoreVertical size={RF(24)} color={colors.textPrimary} />
                        )}
                    </Pressable>
                )}
            </View>
        </View>
    )
}

export default CustomHeader

const getStyles = (colors) => StyleSheet.create({
    outerContainer: {
        zIndex: 100,
        overflow: 'hidden',
        paddingBottom: 10, // Space for the bottom shadow to show
        marginBottom: -10, // Offset space to prevent gap below header
    },
    headerInner: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: RF(10),
        paddingVertical: RF(8),
        backgroundColor: colors.background,
    },
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: RF(10),
        paddingVertical: RF(8),
    },
    leftContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconButton: {
        width: RF(38),
        height: RF(38),
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: RF(20),
    },
    title: {
        fontFamily: FONTS.InterSemiBold,
        fontSize: TYPOGRAPHY.h3,
        marginLeft: RF(8),
        color: colors.textPrimary,
    },
    pressed: {
        opacity: 0.7,
    },
})