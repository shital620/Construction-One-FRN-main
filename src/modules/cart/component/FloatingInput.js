import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet } from 'react-native';
import Icon from '@react-native-vector-icons/ionicons';

const FloatingInput = ({
    label,
    value,
    onChangeText,
    keyboardType = 'default',
    maxLength,
    rightIcon,
    colors,
    editable = true,
}) => {
    const [focused, setFocused] = useState(false);
    const isActive = focused || value?.length > 0;

    return (
        <View style={styles.wrapper}>

            {/* Input Box */}
            <View
                style={[
                    styles.inputContainer,
                    {
                        borderColor: focused ? colors.primary : colors.border,
                        backgroundColor: colors.card,
                    },
                ]}
            >
                <TextInput
                    value={value}
                    onChangeText={onChangeText}
                    editable={editable}
                    style={[styles.input, { color: colors.textPrimary }]}
                    keyboardType={keyboardType}
                    maxLength={maxLength}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    selectionColor={colors.primary}
                    cursorColor={colors.primary}
                    placeholder={!isActive ? label : ''}
                    placeholderTextColor={colors.textSecondary}
                />

                {rightIcon && (
                    <Icon
                        name={rightIcon}
                        size={18}
                        color={colors.textSecondary}
                        style={{ marginLeft: 8 }}
                    />
                )}
            </View>

            {/* Floating Label */}
            {isActive && (
                <View
                    pointerEvents="none"
                    style={[
                        styles.labelWrapper,
                        { backgroundColor: colors.card },
                    ]}
                >
                    <Text
                        style={[
                            styles.label,
                            { color: focused ? colors.primary : colors.textSecondary },
                        ]}
                    >
                        {label}
                    </Text>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    wrapper: {
        marginBottom: 24,
        position: 'relative',
    },

    inputContainer: {
        height: 56,
        borderWidth: 1.5,
        borderRadius: 14,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
    },

    input: {
        flex: 1,
        fontSize: 15,
    },

    labelWrapper: {
        position: 'absolute',
        left: 14,
        top: -10,
        paddingHorizontal: 6,
    },

    label: {
        fontSize: 12,
        fontWeight: '600',
    },
});

export default FloatingInput;