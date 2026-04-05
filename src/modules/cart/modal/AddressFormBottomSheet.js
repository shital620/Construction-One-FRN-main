import React, { forwardRef, useMemo, useState } from 'react';
import {
    View,
    StyleSheet,
    TextInput,
    TouchableOpacity,
} from 'react-native';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import { X, Home, Briefcase, MapPin } from 'lucide-react-native';
import { useTheme } from '../../../shared/context/ThemeContext';
import AppText from '../../../shared/components/ui/AppText';

const ADDRESS_TYPES = [
    { label: 'Home', icon: Home },
    { label: 'Work', icon: Briefcase },
    { label: 'Other', icon: MapPin },
];

const AddressFormBottomSheet = forwardRef(({ address, onChangeLocationPress }, ref) => {
    const theme = useTheme();
    const { colors = {}, isDark } = theme || {};
    const styles = useMemo(() => createStyles(colors, isDark), [colors, isDark]);

    const snapPoints = useMemo(() => ['70%'], []);
    const [selectedType, setSelectedType] = useState('Home');

    return (
        <BottomSheet
            ref={ref}
            index={-1}
            snapPoints={snapPoints}
            enablePanDownToClose
            backgroundStyle={styles.sheetBackground}
        >
            <BottomSheetView style={styles.container}>

                {/* HEADER */}
                <View style={styles.header}>
                    <AppText style={styles.title}>
                        Enter complete address
                    </AppText>

                    <TouchableOpacity onPress={() => ref?.current?.close()}>
                        <X size={20} color={colors.textPrimary} />
                    </TouchableOpacity>
                </View>

                <AppText style={styles.subtitle}>
                    Save address as*
                </AppText>

                {/* ADDRESS TYPE */}
                <View style={styles.typeRow}>
                    {ADDRESS_TYPES.map(({ label, icon: Icon }) => {
                        const active = selectedType === label;

                        return (
                            <TouchableOpacity
                                key={label}
                                style={[
                                    styles.chip,
                                    active && styles.activeChip
                                ]}
                                onPress={() => setSelectedType(label)}
                                activeOpacity={0.8}
                            >
                                <Icon
                                    size={16}
                                    color={active ? colors.primary : colors.textSecondary}
                                />
                                <AppText
                                    style={[
                                        styles.chipText,
                                        active && styles.activeChipText
                                    ]}
                                >
                                    {label}
                                </AppText>
                            </TouchableOpacity>
                        );
                    })}
                </View>

                {/* NAME INPUTS */}
                <View style={styles.row}>
                    <TextInput
                        placeholder="First Name"
                        placeholderTextColor={colors.textSecondary}
                        style={styles.input}
                        selectionColor={colors.primary}
                        cursorColor={colors.primary}
                    />
                    <TextInput
                        placeholder="Last Name"
                        placeholderTextColor={colors.textSecondary}
                        style={styles.input}
                        selectionColor={colors.primary}
                        cursorColor={colors.primary}
                    />
                </View>

                {/* ADDRESS FIELDS */}
                <TextInput
                    placeholder="Flat/House No."
                    placeholderTextColor={colors.textSecondary}
                    style={styles.fullInput}
                    selectionColor={colors.primary}
                    cursorColor={colors.primary}
                />

                <TextInput
                    placeholder="Floor Number (optional)"
                    placeholderTextColor={colors.textSecondary}
                    style={styles.fullInput}
                    selectionColor={colors.primary}
                    cursorColor={colors.primary}
                />

                {/* LOCATION */}
                <View style={styles.locationBox}>
                    <AppText style={styles.locationText}>
                        {address?.fullAddress || 'Selected location'}
                    </AppText>

                    <TouchableOpacity onPress={() => {
                        ref?.current?.close()
                        onChangeLocationPress?.()
                    }}>
                        <AppText style={styles.changeText}>
                            Change
                        </AppText>
                    </TouchableOpacity>
                </View>

                {/* SAVE BUTTON */}
                <TouchableOpacity style={styles.saveBtn}>
                    <AppText style={styles.saveText}>
                        Save Address
                    </AppText>
                </TouchableOpacity>

            </BottomSheetView>
        </BottomSheet>
    );
});

export default AddressFormBottomSheet;

const createStyles = (colors, isDark) =>
    StyleSheet.create({

        sheetBackground: {
            backgroundColor: colors.card,
            borderTopLeftRadius: 28,
            borderTopRightRadius: 28,
        },

        container: {
            paddingHorizontal: 20,
            paddingBottom: 30,
        },

        /* HEADER */

        header: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 8,
        },

        title: {
            fontSize: 18,
            fontWeight: '700',
            color: colors.textPrimary,
        },

        subtitle: {
            fontSize: 13,
            color: colors.textSecondary,
            marginBottom: 14,
        },

        /* CHIPS */

        typeRow: {
            flexDirection: 'row',
            marginBottom: 18,
        },

        chip: {
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: 8,
            paddingHorizontal: 14,
            borderRadius: 16,
            marginRight: 10,
            backgroundColor: isDark
                ? colors.surface
                : colors.gray50,
            borderWidth: 1,
            borderColor: 'transparent',
        },

        activeChip: {
            borderColor: colors.primary,
            backgroundColor: isDark
                ? colors.primaryLight
                : colors.primaryLight,
        },

        chipText: {
            marginLeft: 6,
            fontSize: 13,
            fontWeight: '500',
            color: colors.textPrimary,
        },

        activeChipText: {
            color: colors.primary,
        },

        /* INPUTS */

        row: {
            flexDirection: 'row',
            justifyContent: 'space-between',
        },

        input: {
            flex: 1,
            backgroundColor: isDark
                ? colors.surface
                : colors.gray50,
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: 14,
            padding: 14,
            marginRight: 10,
            marginBottom: 14,
            color: colors.textPrimary,
            fontSize: 14,
        },

        fullInput: {
            backgroundColor: isDark
                ? colors.surface
                : colors.gray50,
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: 14,
            padding: 14,
            marginBottom: 14,
            color: colors.textPrimary,
            fontSize: 14,
        },

        /* LOCATION */

        locationBox: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            backgroundColor: isDark
                ? colors.surface
                : colors.gray50,
            borderWidth: 1,
            borderColor: colors.border,
            padding: 14,
            borderRadius: 14,
            marginBottom: 20,
        },

        locationText: {
            flex: 1,
            fontSize: 13,
            color: colors.textPrimary,
        },

        changeText: {
            fontWeight: '600',
            color: colors.primary,
        },

        /* BUTTON */

        saveBtn: {
            backgroundColor: colors.primary,
            paddingVertical: 16,
            borderRadius: 18,
            alignItems: 'center',
        },

        saveText: {
            color: '#fff',
            fontWeight: '700',
            fontSize: 15,
        },
    });