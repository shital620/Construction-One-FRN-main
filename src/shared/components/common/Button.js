import React, { useMemo } from 'react';
import {
    TouchableOpacity,
    Text,
    StyleSheet,
    ActivityIndicator,
    Image,
} from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useTheme } from '../../context/ThemeContext';
import { Fonts, vs, s, fs } from '../../constant';

const Button = ({
    title,
    onPress,
    disabled = false,
    loading = false,
    variant = 'primary',
    style,
    textStyle,
    Icon1 = null,
    Icon = null,
}) => {
    const { colors } = useTheme();

    const styles = useMemo(
        () => getStyles(colors, variant, disabled),
        [colors, variant, disabled]
    );

    return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={onPress}
            disabled={disabled || loading}
            style={[styles.button, style]}
        >
            {loading ? (
                <ActivityIndicator
                    color={variant === 'outline' ? colors.primary : '#fff'}
                />
            ) : (
                <>
                    {Icon && <Image source={Icon} style={styles.icon} />}

                    <Text style={[styles.text, textStyle]}>
                        {title}
                    </Text>

                    {Icon1 && (
                        <Ionicons
                            name={Icon1}
                            size={18}
                            color={variant === 'outline' ? colors.primary : '#fff'}
                            style={styles.iconRight}
                        />
                    )}
                </>
            )}
        </TouchableOpacity>
    );
};

export default Button;

const getStyles = (colors, variant, disabled) => StyleSheet.create({
        button: {
            height: vs(44),
            // width: '100%',
            paddingHorizontal: s(10),
            backgroundColor:
                variant === 'outline'
                    ? 'transparent'
                    : disabled
                        ? '#FFC399'
                        : colors.primary,

            borderWidth: variant === 'outline' ? 1 : 0,
            borderColor: colors.primary,

            borderRadius: s(10),

            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
        },
        text: {
            fontSize: fs(20),
            fontFamily: Fonts.InterMedium,
            color: variant === 'outline' ? colors.primary : '#FFFFFF',
        },
        icon: {
            width: s(18),
            height: s(18),
            marginRight: s(6),
            resizeMode: 'contain',
        },
        iconRight: {
            marginLeft: s(6),
        },
    });
