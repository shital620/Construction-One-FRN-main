import React, { useCallback, useMemo, forwardRef, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
} from 'react-native';
import {
    BottomSheetModal,
    BottomSheetBackdrop,
    BottomSheetView,
} from '@gorhom/bottom-sheet';
import Icon from '@react-native-vector-icons/ionicons';
import { useTheme } from '../../../shared/context/ThemeContext';
import { fs, s, vs, Fonts } from '../../../shared/constant';

const UnknownLocationModal = forwardRef(({
    onClose,
    onAddDetails,
    onChange,
}, ref) => {
    const theme = useTheme();
    const { colors = {} } = theme || {};

    useEffect(() => {
        console.log(' Rendered and mounted');
    }, []);

    // Standard high-compatibility snap point
    const snapPoints = useMemo(() => ['55%'], []);

    const renderBackdrop = useCallback(
        (props) => (
            <BottomSheetBackdrop
                {...props}
                disappearsOnIndex={-1}
                appearsOnIndex={0}
                opacity={0.5}

            />
        ),
        []
    );

    const handleSheetChanges = useCallback((index) => {
        onChange?.(index);
        console.log('ANTIGRAVITY [Modal]: index changed to', index);
        if (index === -1) {
            onClose?.();
        }
    }, [onClose, onChange]);

    const styles = useMemo(() => StyleSheet.create({
        sheetBg: {
            backgroundColor: colors.card || '#FFFFFF',
            borderTopLeftRadius: s(24),
            borderTopRightRadius: s(24),
            // High elevation to ensure visibility
            elevation: 20,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: -3 },
            shadowOpacity: 0.1,
            shadowRadius: 10,
        },
        sheetHandle: {
            backgroundColor: colors.gray100 || '#E5E7EB',
            width: s(40),
            borderRadius: s(2),
        },
        container: {
            paddingHorizontal: s(24),
            alignItems: 'center',
            paddingTop: vs(20),
            paddingBottom: vs(40),
        },
        closeRow: {
            width: '100%',
            flexDirection: 'row',
            justifyContent: 'flex-end',
            marginBottom: vs(10),
        },
        closeBtn: {
            padding: s(4),
        },
        iconCircle: {
            width: s(90),
            height: s(90),
            borderRadius: s(45),
            backgroundColor: colors.isDark ? '#3D3610' : '#FDE047',
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: vs(20),
            borderWidth: 4,
            borderColor: '#A16207',
        },
        title: {
            fontSize: fs(22),
            fontFamily: Fonts.InterBold,
            color: colors.textPrimary || '#1C1C1C',
            textAlign: 'center',
            marginBottom: vs(10),
            lineHeight: fs(28),
        },
        subtitle: {
            fontSize: fs(14),
            fontFamily: Fonts.InterRegular,
            color: colors.textSecondary || '#666666',
            textAlign: 'center',
            lineHeight: fs(20),
            marginBottom: vs(30),
            paddingHorizontal: s(10),
        },
        ctaBtn: {
            backgroundColor: colors.primary || '#0C831F',
            width: '100%',
            height: vs(54),
            borderRadius: s(12),
            justifyContent: 'center',
            alignItems: 'center',
            elevation: 2,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
        },
        ctaBtnText: {
            fontSize: fs(18),
            fontFamily: Fonts.InterBold,
            color: '#FFFFFF',
        },
    }), [colors]);

    return (
        <BottomSheetModal
            ref={ref}
            snapPoints={snapPoints}
            backdropComponent={renderBackdrop}
            backgroundStyle={styles.sheetBg}
            handleIndicatorStyle={styles.sheetHandle}
            onChange={handleSheetChanges}
        >
            <BottomSheetView style={styles.container}>
                <View style={styles.closeRow}>
                    <TouchableOpacity
                        onPress={() => ref.current?.close()}
                        activeOpacity={0.7}
                        style={styles.closeBtn}
                    >
                        <Icon name="close" size={fs(24)} color={colors.textSecondary} />
                    </TouchableOpacity>
                </View>

                <View style={styles.iconCircle}>
                    <Icon name="location" size={fs(44)} color="#A16207" />
                </View>

                <Text style={styles.title}>No worries, we have got you covered</Text>

                <Text style={styles.subtitle}>
                    Please share the address details and we'll help you out with the exact delivery location
                </Text>

                <TouchableOpacity
                    style={styles.ctaBtn}
                    activeOpacity={0.8}
                    onPress={onAddDetails}
                >
                    <Text style={styles.ctaBtnText}>Add address details</Text>
                </TouchableOpacity>
            </BottomSheetView>
        </BottomSheetModal>
    );
});

export default UnknownLocationModal;