import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    FlatList,
    Alert,
    ScrollView,
    Modal,
} from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';

import MainView from '../../../shared/components/layout/MainView';
import CustomHeader from '../../../shared/components/layout/CustomHeader';
import AppInput from '../../../shared/components/common/AppInput';
import EmptyState from '../../../shared/components/common/EmptyState';
import Images from '../../../shared/constant/images';
import { Fonts, fs, s, vs } from '../../../shared/constant';
import { useTheme } from '../../../shared/context/ThemeContext';
import { useToast } from '../../../shared/context/ToastContext';
import { useForm } from '../../../shared/utils/formUtils';
import {
    getNameError,
    getPhoneError,
    getRequiredError,
} from '../../../shared/utils/validationUtils';
import { getCurrentLocation } from '../../../shared/services/locationService';

const EMPTY_FORM = {
    firstName: '', lastName: '', mobile: '',
    address: '', landmark: '', area: '',
    city: '', pinCode: '', state: '', country: '',
    latitude: '', longitude: '',
};

const validationRules = {
    firstName: (v) => getNameError(v, 'First Name'),
    mobile: (v) => getPhoneError(v),
    address: (v) => getRequiredError(v, 'Address'),
    city: (v) => getRequiredError(v, 'City'),
    state: (v) => getRequiredError(v, 'State'),
    pinCode: (v) => getRequiredError(v, 'Pincode'),
};

const SaveAddress = ({ navigation }) => {
    const { colors } = useTheme();
    const styles = getStyles(colors);
    const { showToast } = useToast();

    const [addresses, setAddresses] = useState([]);
    const [showBottomSheet, setShowBottomSheet] = useState(false);
    const [isLoadingLocation, setIsLoadingLocation] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [editAddressId, setEditAddressId] = useState(null);
    const [isSaving, setIsSaving] = useState(false);

    const { form: formData, errors, handleChange, handleChangeMultiple, validateForm, resetForm } =
        useForm(EMPTY_FORM, validationRules);

    // ── Location ──────────────────────────────────────────────────────────────
    const fetchLocation = async () => {
        try {
            setIsLoadingLocation(true);
            const coords = await getCurrentLocation();

            // Reverse geocode with Nominatim
            const response = await fetch(
                `https://nominatim.openstreetmap.org/reverse?format=json&lat=${coords.latitude}&lon=${coords.longitude}`,
                { headers: { 'User-Agent': 'ConstructionOneApp/1.0' } }
            );
            const data = await response.json();
            const addr = data?.address || {};

            // Full human-readable address from display_name
            const fullAddress = data?.display_name || '';
            const road = addr.road || addr.pedestrian || addr.footway || '';
            const area = addr.suburb || addr.neighbourhood || addr.quarter || '';
            const city = addr.city || addr.town || addr.village || addr.county || '';
            const state = addr.state || '';
            const country = addr.country || '';
            const pinCode = addr.postcode || '';

            handleChange('latitude', coords.latitude.toString());
            handleChange('longitude', coords.longitude.toString());
            handleChange('address', fullAddress || road);
            handleChange('area', area);
            handleChange('city', city);
            handleChange('state', state);
            handleChange('country', country);
            handleChange('pinCode', pinCode);

        } catch (e) {
            showToast('error', 'Could not get current location.');
        } finally {
            setIsLoadingLocation(false);
        }
    };

    const openAddSheet = () => {
        setEditMode(false);
        setEditAddressId(null);
        resetForm();
        setShowBottomSheet(true);
    };

    const handleEditAddress = (item) => {
        setEditMode(true);
        setEditAddressId(item.id);
        handleChangeMultiple(item);
        setShowBottomSheet(true);
    };

    const handleDeleteAddress = (id) => {
        Alert.alert('Delete Address', 'Are you sure you want to delete this address?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete', style: 'destructive',
                onPress: () => {
                    setAddresses(prev => prev.filter(a => a.id !== id));
                    showToast('success', 'Address deleted.');
                },
            },
        ]);
    };

    const handleSaveAddress = () => {
        if (!validateForm()) return;
        setIsSaving(true);
        setTimeout(() => {
            if (editMode && editAddressId) {
                setAddresses(prev =>
                    prev.map(a => a.id === editAddressId ? { ...formData, id: editAddressId } : a)
                );
                showToast('success', 'Address updated.');
            } else {
                setAddresses(prev => [...prev, { ...formData, id: Date.now().toString() }]);
                showToast('success', 'Address saved.');
            }
            setIsSaving(false);
            setShowBottomSheet(false);
            setEditMode(false);
            setEditAddressId(null);
            resetForm();
        }, 300);
    };

    // ── Render card ───────────────────────────────────────────────────────────
    const renderAddressItem = ({ item }) => (
        <View style={styles.card}>
            <View style={styles.addressRow}>
                <View style={styles.iconContainer}>
                    <Ionicons name="home" size={s(16)} color={colors.textPrimary} />
                </View>
                <View style={styles.textContainer}>
                    <Text style={styles.cardTitle}>{item.firstName} {item.lastName}</Text>
                    <Text style={styles.cardSubtitle} numberOfLines={2}>
                        {item.address}{item.area ? `, ${item.area}` : ''}
                    </Text>
                    <Text style={styles.cardExtra}>{item.city} - {item.pinCode}</Text>
                    {!!item.mobile && (
                        <View style={styles.phoneRow}>
                            <Ionicons name="call" size={s(12)} color={colors.textSecondary} />
                            <Text style={styles.cardExtra}> {item.mobile}</Text>
                        </View>
                    )}
                </View>
                <View style={styles.actionContainer}>
                    <TouchableOpacity
                        onPress={() => handleDeleteAddress(item.id)}
                        style={styles.deleteButton}
                    >
                        <Ionicons name="trash-outline" size={s(18)} color={colors.danger} />
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => handleEditAddress(item)}
                        style={styles.editButton}
                    >
                        <Ionicons name="create-outline" size={s(18)} color={colors.primary} />
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );

    const isFormFilled = formData.firstName && formData.mobile && formData.address && formData.city && formData.pinCode && formData.state;

    return (
        <MainView topSafe bottomSafe>
            <CustomHeader title="Primary Service Location" />

            <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
                <FlatList
                    data={addresses}
                    renderItem={renderAddressItem}
                    keyExtractor={(item) => item.id}
                    showsVerticalScrollIndicator={false}
                    scrollEnabled={false}
                    ListEmptyComponent={
                        <EmptyState
                            image={Images.emptyOrder}
                            title="No Address Found"
                            subtitle="You haven't added any address yet."
                        />
                    }
                />
            </ScrollView>

            <TouchableOpacity style={styles.floatingButton} onPress={openAddSheet} activeOpacity={0.8}>
                <Ionicons name="add" size={s(22)} color="#fff" />
                <Text style={styles.floatingBtnText}>Add Address</Text>
            </TouchableOpacity>

            {/* Bottom Sheet Modal */}
            <Modal
                visible={showBottomSheet}
                animationType="slide"
                onRequestClose={() => setShowBottomSheet(false)}
                transparent
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.bottomSheet}>

                        {/* Sheet Header */}
                        <View style={styles.sheetHeader}>
                            <Text style={styles.sheetTitle}>{editMode ? 'Edit Address' : 'Add New Address'}</Text>
                            <TouchableOpacity onPress={() => setShowBottomSheet(false)} style={styles.closeButton}>
                                <Ionicons name="close" size={s(24)} color={colors.textSecondary} />
                            </TouchableOpacity>
                        </View>

                        {/* Form */}
                        <ScrollView
                            style={styles.formScroll}
                            showsVerticalScrollIndicator={false}
                            keyboardShouldPersistTaps="handled"
                        >
                            {/* Use Location Button */}
                            <TouchableOpacity style={styles.locationButton} onPress={fetchLocation} disabled={isLoadingLocation}>
                                <Ionicons name="location" size={s(18)} color={colors.primary} />
                                <Text style={styles.locationButtonText}>
                                    {isLoadingLocation ? 'Fetching Location...' : 'Use Current Location'}
                                </Text>
                            </TouchableOpacity>

                            <View style={styles.row}>
                                <View style={styles.halfInput}>
                                    <AppInput
                                        label="First Name *"
                                        placeholder="First name"
                                        value={formData.firstName}
                                        onChangeText={(t) => handleChange('firstName', t)}
                                        error={errors.firstName}
                                    />
                                </View>
                                <View style={styles.halfInput}>
                                    <AppInput
                                        label="Last Name"
                                        placeholder="Last name"
                                        value={formData.lastName}
                                        onChangeText={(t) => handleChange('lastName', t)}
                                        error={errors.lastName}
                                    />
                                </View>
                            </View>

                            <AppInput
                                label="Mobile Number *"
                                placeholder="Enter 10-digit mobile number"
                                value={formData.mobile}
                                onChangeText={(t) => { if (/^\d*$/.test(t)) handleChange('mobile', t); }}
                                type="phone"
                                maxLength={10}
                                error={errors.mobile}
                            />

                            <AppInput
                                label="Address *"
                                placeholder="Enter full address"
                                value={formData.address}
                                onChangeText={(t) => handleChange('address', t)}
                                error={errors.address}
                                multiline
                            />

                            <AppInput
                                label="Landmark"
                                placeholder="Enter nearby landmark"
                                value={formData.landmark}
                                onChangeText={(t) => handleChange('landmark', t)}
                                error={errors.landmark}
                            />

                            <AppInput
                                label="Area / Locality"
                                placeholder="Enter area"
                                value={formData.area}
                                onChangeText={(t) => handleChange('area', t)}
                                error={errors.area}
                            />

                            <View style={styles.row}>
                                <View style={styles.halfInput}>
                                    <AppInput
                                        label="City *"
                                        placeholder="Enter city"
                                        value={formData.city}
                                        onChangeText={(t) => handleChange('city', t)}
                                        error={errors.city}
                                    />
                                </View>
                                <View style={styles.halfInput}>
                                    <AppInput
                                        label="Pincode *"
                                        placeholder="6 digits"
                                        value={formData.pinCode}
                                        onChangeText={(t) => { if (/^\d*$/.test(t)) handleChange('pinCode', t); }}
                                        type="phone"
                                        maxLength={7}
                                        error={errors.pinCode}
                                    />
                                </View>
                            </View>

                            <View style={styles.row}>
                                <View style={styles.halfInput}>
                                    <AppInput
                                        label="State *"
                                        placeholder="Enter state"
                                        value={formData.state}
                                        onChangeText={(t) => handleChange('state', t)}
                                        error={errors.state}
                                    />
                                </View>
                                <View style={styles.halfInput}>
                                    <AppInput
                                        label="Country"
                                        placeholder="Enter country"
                                        value={formData.country}
                                        onChangeText={(t) => handleChange('country', t)}
                                        error={errors.country}
                                    />
                                </View>
                            </View>
                        </ScrollView>

                        {/* Actions */}
                        <View style={styles.sheetActions}>
                            <TouchableOpacity style={styles.cancelButton} onPress={() => setShowBottomSheet(false)}>
                                <Text style={styles.cancelButtonText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.saveButton, (!isFormFilled || isSaving) && styles.saveButtonDisabled]}
                                onPress={handleSaveAddress}
                                disabled={!isFormFilled || isSaving}
                            >
                                <Text style={styles.saveButtonText}>
                                    {isSaving ? 'Saving...' : editMode ? 'Update Address' : 'Save Address'}
                                </Text>
                            </TouchableOpacity>
                        </View>

                    </View>
                </View>
            </Modal>
        </MainView>
    );
};

export default SaveAddress;

const getStyles = (colors) => StyleSheet.create({
    container: {
        paddingHorizontal: s(10),
        flexGrow: 1,
    },

    // ── Card ──
    card: {
        backgroundColor: colors.card,
        borderRadius: s(12),
        padding: s(14),
        marginVertical: vs(6),
        marginHorizontal: s(6),
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
        elevation: 3,
        borderWidth: 1,
        borderColor: colors.border,
    },
    addressRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        flex: 1,
    },
    iconContainer: {
        marginRight: s(12),
        marginTop: vs(2),
    },
    textContainer: {
        flex: 1,
        marginRight: s(12),
    },
    cardTitle: {
        fontSize: fs(15),
        fontFamily: Fonts.PoppinsMedium,
        color: colors.textPrimary,
        marginBottom: vs(2),
    },
    cardSubtitle: {
        fontSize: fs(13),
        color: colors.textSecondary,
        fontFamily: Fonts.PoppinsRegular,
        lineHeight: vs(18),
    },
    cardExtra: {
        fontSize: fs(12),
        color: colors.textSecondary,
        fontFamily: Fonts.PoppinsRegular,
        marginTop: vs(2),
    },
    phoneRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: vs(2),
    },
    actionContainer: {
        alignItems: 'flex-end',
        gap: vs(8),
    },
    deleteButton: { padding: s(4) },
    editButton: { padding: s(4) },

    // ── Floating Button ──
    floatingButton: {
        position: 'absolute',
        right: s(20),
        bottom: vs(34),
        flexDirection: 'row',
        alignItems: 'center',
        gap: s(6),
        paddingHorizontal: s(18),
        paddingVertical: vs(12),
        borderRadius: s(30),
        backgroundColor: colors.primary,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    floatingBtnText: {
        color: '#fff',
        fontSize: fs(14),
        fontFamily: Fonts.PoppinsMedium,
    },

    // ── Modal / Bottom Sheet ──
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    bottomSheet: {
        backgroundColor: colors.card,
        borderTopLeftRadius: s(20),
        borderTopRightRadius: s(20),
        maxHeight: '90%',
    },
    sheetHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: s(20),
        paddingVertical: vs(16),
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    sheetTitle: {
        fontSize: fs(17),
        fontFamily: Fonts.PoppinsMedium,
        color: colors.textPrimary,
    },
    closeButton: { padding: s(4) },
    formScroll: {
        paddingHorizontal: s(20),
        paddingTop: vs(4),
    },
    locationButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: vs(12),
        paddingHorizontal: s(16),
        marginBottom: vs(14),
        marginTop: vs(12),
        borderRadius: s(10),
        borderWidth: 1,
        borderColor: colors.primary,
    },
    locationButtonText: {
        fontSize: fs(14),
        fontFamily: Fonts.PoppinsMedium,
        color: colors.primary,
        marginLeft: s(8),
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    halfInput: { width: '49%' },
    sheetActions: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: s(20),
        paddingTop: vs(16),
        paddingBottom: vs(20),
        borderTopWidth: 1,
        borderTopColor: colors.border,
        backgroundColor: colors.background,
    },
    cancelButton: {
        flex: 1,
        paddingVertical: vs(12),
        marginRight: s(10),
        borderRadius: s(10),
        borderWidth: 1,
        borderColor: colors.border,
        justifyContent: 'center',
        alignItems: 'center',
    },
    cancelButtonText: {
        fontSize: fs(15),
        fontFamily: Fonts.PoppinsMedium,
        color: colors.textSecondary,
    },
    saveButton: {
        flex: 1,
        backgroundColor: colors.primary,
        paddingVertical: vs(12),
        marginLeft: s(10),
        borderRadius: s(10),
        justifyContent: 'center',
        alignItems: 'center',
    },
    saveButtonDisabled: {
        backgroundColor: colors.border,
    },
    saveButtonText: {
        fontSize: fs(15),
        fontFamily: Fonts.PoppinsMedium,
        color: '#fff',
    },
});
