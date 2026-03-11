import React, { useMemo } from 'react';
import {
    View,
    FlatList,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';
import AppText from '../../../shared/components/ui/AppText';
import { useTheme } from '../../../shared/context/ThemeContext';

const LocationSuggestions = ({ data = [], onSelect }) => {
    const { colors, isDark } = useTheme();
    const styles = useMemo(() => getStyles(colors, isDark), [colors, isDark]);

    if (!data.length) return null;

    const renderItem = ({ item, index }) => (
        <TouchableOpacity
            activeOpacity={0.7}
            style={[
                styles.item,
                index === data.length - 1 && styles.lastItem,
            ]}
            onPress={() => onSelect(item.place_id)}
        >
            <AppText numberOfLines={2} style={styles.text}>
                {item.description}
            </AppText>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={data}
                keyExtractor={(item) => item.place_id}
                renderItem={renderItem}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
};

export default LocationSuggestions;

/* ---------------- STYLES ---------------- */

const getStyles = (colors, isDark) =>
    StyleSheet.create({
        container: {
            position: 'absolute',
            top: 70,
            left: 16,
            right: 16,
            borderRadius: 18,
            backgroundColor: colors.card,
            maxHeight: 260,

            /* Android shadow */
            elevation: 10,

            /* iOS shadow */
            shadowColor: '#000',
            shadowOpacity: 0.12,
            shadowOffset: { width: 0, height: 6 },
            shadowRadius: 12,
            zIndex: 99
        },

        item: {
            paddingVertical: 14,
            paddingHorizontal: 16,
            borderBottomWidth: 1,
            borderBottomColor: isDark
                ? 'rgba(255,255,255,0.05)'
                : 'rgba(0,0,0,0.05)',
        },

        lastItem: {
            borderBottomWidth: 0,
        },

        text: {
            fontSize: 14,
            color: colors.textPrimary,
        },
    });