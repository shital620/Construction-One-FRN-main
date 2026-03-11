import React, { useMemo } from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import AppText from '../../../shared/components/ui/AppText';
import { useTheme } from '../../../shared/context/ThemeContext';
import { s, vs, fs } from '../../../shared/constant';

const CheckoutFooterButton = ({ onPress }) => {
    const { colors, isDark } = useTheme();
    const insets = useSafeAreaInsets();

    const styles = useMemo(
        () => createStyles(colors, isDark),
        [colors, isDark]
    );

    return (
        <View
            style={[
                styles.container,
                {
                    paddingBottom:
                        insets.bottom > 0 ? insets.bottom : vs(16),
                },
            ]}
        >
            <TouchableOpacity
                activeOpacity={0.85}
                style={styles.button}
                onPress={onPress}
            >
                <AppText style={styles.buttonText}>
                    Choose address at next step
                </AppText>
            </TouchableOpacity>
        </View>
    );
};

export default CheckoutFooterButton;

const createStyles = (colors, isDark) =>
    StyleSheet.create({
        container: {
            position: 'absolute',
            bottom: 0,
            left: s(16),
            right: s(16),
            paddingTop: vs(12),

            backgroundColor: colors.background,

            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,

            /* iOS Shadow */
            shadowColor: colors.shadow,
            shadowOpacity: isDark ? 0.4 : 0.08,
            shadowOffset: { width: 0, height: -4 },
            shadowRadius: 8,

            /* Android */
            elevation: 12,
        },

        button: {
            backgroundColor: colors.primary,
            paddingVertical: vs(16),
            borderRadius: 18,
            alignItems: 'center',
        },

        buttonText: {
            color: '#FFFFFF',
            fontWeight: '700',
            fontSize: fs(14),
        },
    });