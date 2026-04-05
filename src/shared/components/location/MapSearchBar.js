import React, { useMemo } from 'react';
import {
    View,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
} from 'react-native';
import { Search, X } from 'lucide-react-native';
import { useTheme } from '../../../shared/context/ThemeContext';
import { FONTS, fs, s, vs } from "../../../shared/constant";


const MapSearchBar = ({
    value,
    onChangeText,
    onClear,
    loading,
}) => {
    const { colors, isDark } = useTheme();
    const styles = useMemo(() => getStyles(colors, isDark), [colors, isDark]);

    return (
        <View style={styles.container}>
            <Search size={16} color={colors.textSecondary} />

            <TextInput
                placeholder="Search location, ZIP code..."
                placeholderTextColor={colors.textSecondary}
                value={value}
                onChangeText={onChangeText}
                style={styles.input}
            />

            {loading ? (
                <ActivityIndicator size="small" color={colors.primary} />
            ) : value?.length > 0 ? (
                <TouchableOpacity onPress={onClear}>
                    <X size={16} color={colors.textSecondary} />
                </TouchableOpacity>
            ) : null}
        </View>
    );
};

export default MapSearchBar;

const getStyles = (colors, isDark) =>
    StyleSheet.create({
        container: {
            position: 'absolute',
            top: 16,
            left: 16,
            right: 16,
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: 14,
            paddingVertical: 12,
            borderRadius: 16,
            backgroundColor: colors.card,
            elevation: 6,
            shadowColor: '#000',
            shadowOpacity: 0.08,
            shadowOffset: { width: 0, height: 3 },
            shadowRadius: 6,
        },
        input: {
            flex: 1,
            marginHorizontal: 10,
            fontSize: 14,
            color: colors.textPrimary,
                  fontFamily: FONTS.InterRegular,
            
            
        },
    });