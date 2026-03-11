import React, { useMemo } from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import AppText from '../ui/AppText';
import { useTheme } from '../../context/ThemeContext';
import CustomPin from './CustomPin';

const LocationBottomSheet = ({
    address,
    onAddMorePress,
    onManualEntryPress,
    onChangePress
}) => {
    const { colors, isDark } = useTheme();
    const styles = useMemo(() => getStyles(colors, isDark), [colors, isDark]);

    return (
        <View style={styles.container}>
            <AppText style={styles.title}>
                Delivering your order to
            </AppText>

            <View style={styles.card}>

                <View style={styles.leftSection}>
                    <CustomPin size={18} />
                    <View style={styles.textWrapper}>
                        <AppText style={styles.city}>
                            {address?.city || 'Select location'}
                        </AppText>
                        <AppText numberOfLines={1} style={styles.full}>
                            {address?.fullAddress || 'Search or move pin'}
                        </AppText>
                    </View>
                </View>

                <TouchableOpacity style={styles.changeBtn} onPress={onChangePress} >
                    <AppText style={styles.change}>Change</AppText>
                </TouchableOpacity>

            </View>


            <TouchableOpacity
                style={styles.primaryBtn}
                onPress={onAddMorePress}
                activeOpacity={0.8}
            >
                <AppText style={styles.primaryText}>
                    Add more address details
                </AppText>
            </TouchableOpacity>

            <TouchableOpacity onPress={onManualEntryPress}>
                <AppText style={styles.secondaryText}>
                    I don't know the exact location on map
                </AppText>
            </TouchableOpacity>
        </View>
    );
};

export default LocationBottomSheet;

const getStyles = (colors, isDark) =>
    StyleSheet.create({
        container: {
            backgroundColor: colors.card,
            padding: 20,
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            elevation: 12,
        },
        title: {
            fontSize: 14,
            marginBottom: 12,
            color: colors.textSecondary,
        },
        card: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',

            backgroundColor: isDark
                ? colors.surfaceLight
                : '#F3F4F6',

            paddingVertical: 14,
            paddingHorizontal: 16,
            borderRadius: 16,

            borderWidth: 1,
            borderColor: isDark
                ? colors.border
                : '#E5E7EB',

            marginBottom: 20,
        },

        leftSection: {
            flexDirection: 'row',
            alignItems: 'center',
            flex: 1,
        },

        textWrapper: {
            marginLeft: 10,
            flex: 1,
        },

        city: {
            fontSize: 16,
            fontWeight: '700',
            color: '#242731',
        },

        full: {
            fontSize: 13,
            color: '#242731',
            marginTop: 2,
        },

        changeBtn: {
            paddingHorizontal: 10,
            paddingVertical: 6,
        },

        change: {
            color: colors.primary,
            fontWeight: '600',
            fontSize: 14,
        },
        primaryBtn: {
            backgroundColor: colors.primary,
            paddingVertical: 16,
            borderRadius: 14,
            alignItems: 'center',
            marginBottom: 14,
        },
        primaryText: {
            color: '#fff',
            fontWeight: '600',
            fontSize: 15,
        },
        secondaryText: {
            textAlign: 'center',
            color: colors.primary,
            fontSize: 14,
            fontWeight: '500',
        },
    });