import React, { useState, useMemo, useRef, useCallback } from 'react';
import {
    ScrollView,
    View,
    Text,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    TouchableOpacity,
    Keyboard,
} from 'react-native';
import { useTheme } from '../../../shared/context/ThemeContext';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FloatingInput from '../component/FloatingInput';
import MainView from '../../../shared/components/layout/MainView';
import CustomHeader from '../../../shared/components/layout/CustomHeader';
import CitySelectionModal from '../component/CitySelectionModal';

const ManualAddressScreen = ({ navigation }) => {
    const theme = useTheme();
    const { colors = {} } = theme || {};
    const insets = useSafeAreaInsets();
    const bottomSheetRef = useRef(null);

    const [form, setForm] = useState({
        fullAddress: '',
        landmark: '',
        city: '',
        pinCode: '',
        receiverName: '',
        receiverPhone: '',
    });

    const styles = useMemo(() => createStyles(colors, insets), [colors]);

    const updateField = useCallback((key, value) => {
        setForm(prev => ({ ...prev, [key]: value }));
    }, []);

    const openCitySheet = () => {
        Keyboard.dismiss();
        bottomSheetRef.current?.expand();
    };

    return (
        <MainView topSafe backgroundColor={colors.background}>
            <CustomHeader
                title="Address details"
                onLeftPress={() => navigation.goBack()}
                noShadow
            />

            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    {/* Delivery Section */}
                    <View style={styles.card}>
                        <Text style={styles.sectionTitle}>
                            Enter delivery address details
                        </Text>

                        <FloatingInput
                            label="Full Address"
                            value={form.fullAddress}
                            onChangeText={(t) => updateField('fullAddress', t)}
                            colors={colors}
                        />

                        <FloatingInput
                            label="Landmark (Optional)"
                            value={form.landmark}
                            onChangeText={(t) => updateField('landmark', t)}
                            colors={colors}
                        />

                        {/* City Selector */}
                        <TouchableOpacity onPress={openCitySheet} activeOpacity={0.8}>
                            <FloatingInput
                                label="City"
                                value={form.city}
                                editable={false}
                                pointerEvents="none"
                                rightIcon="chevron-down-outline"
                                colors={colors}
                            />
                        </TouchableOpacity>

                        <FloatingInput
                            label="Pin Code"
                            value={form.pinCode}
                            onChangeText={(t) => updateField('pinCode', t)}
                            keyboardType="numeric"
                            maxLength={6}
                            colors={colors}
                        />
                    </View>

                    {/* Receiver Section */}
                    <View style={styles.card}>
                        <Text style={styles.sectionTitle}>
                            Enter receiver details
                        </Text>

                        <FloatingInput
                            label="Receiver Name"
                            value={form.receiverName}
                            onChangeText={(t) => updateField('receiverName', t)}
                            colors={colors}
                        />

                        <FloatingInput
                            label="Receiver Phone"
                            value={form.receiverPhone}
                            onChangeText={(t) => updateField('receiverPhone', t)}
                            keyboardType="phone-pad"
                            maxLength={10}
                            rightIcon="call-outline"
                            colors={colors}
                        />
                    </View>
                </ScrollView>

                {/* Footer */}
                <View style={styles.footer}>
                    <TouchableOpacity
                        style={styles.button}
                        onPress={() => {
                            Keyboard.dismiss();
                            console.log('Saved Data:', form);
                        }}
                    >
                        <Text style={styles.buttonText}>
                            Confirm details & Save
                        </Text>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>

            {/* City BottomSheet */}
            <CitySelectionModal
                bottomSheetRef={bottomSheetRef}
                onSelectCity={(city) => updateField('city', city)}
            />
        </MainView>
    );
};

export default ManualAddressScreen;

const createStyles = (colors, insets) =>
    StyleSheet.create({
        scrollContent: {
            padding: 16,
            paddingBottom: 40,
        },
        card: {
            backgroundColor: colors.card,
            borderRadius: 12,
            padding: 16,
            marginBottom: 16,
            elevation: 2,
        },
        sectionTitle: {
            fontSize: 15,
            fontWeight: '700',
            marginBottom: 16,
            color: colors.textPrimary,
        },
        footer: {
            padding: 16,
            paddingBottom: insets.bottom || 12,
            borderTopWidth: 1,
            borderTopColor: colors.border,
            backgroundColor: colors.card,
        },
        button: {
            backgroundColor: colors.primary,
            height: 52,
            borderRadius: 12,
            justifyContent: 'center',
            alignItems: 'center',
        },
        buttonText: {
            color: '#fff',
            fontSize: 16,
            fontWeight: '700',
        },
    });