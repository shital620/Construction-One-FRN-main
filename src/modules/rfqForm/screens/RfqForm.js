import React, { useState, useMemo } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image,
    ScrollView,
    Pressable,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Check, MapPin, Edit2, Plus } from 'lucide-react-native';

import MainView from '../../../shared/components/layout/MainView';
import CustomHeader from '../../../shared/components/layout/CustomHeader';
import AppInput from '../../../shared/components/common/AppInput';
import { useTheme } from '../../../shared/context/ThemeContext';
import { s, vs, fs, Fonts } from '../../../shared/constant';
import { getCurrentLocation, getAddressFromCoords } from '../../../shared/services/locationService';
// import Config from 'react-native-config'

const STEPS = [
    { id: 1, title: 'Materials' },
    { id: 2, title: 'Delivery' },
    { id: 3, title: 'Terms' },
    { id: 4, title: 'Submission' },
];

const BRAND_OPTIONS = [
    { label: 'JK Super Cement', value: 'JK Super Cement' },
    { label: 'UltraTech', value: 'UltraTech' },
    { label: 'Ambuja', value: 'Ambuja' },
];

const GRADE_OPTIONS = [
    { label: 'OPC 43', value: 'OPC 43' },
    { label: 'OPC 53', value: 'OPC 53' },
    { label: 'PPC', value: 'PPC' },
];

const UNIT_OPTIONS = [
    { label: 'Bags', value: 'Bags' },
    { label: 'Tons', value: 'Tons' },
    { label: 'Kg', value: 'Kg' },
];

const PAYMENT_TERMS = [
    { label: '100% Advance', value: '100% Advance' },
    { label: '50% Advance', value: '50% Advance' },
    { label: 'Credit 30 Days', value: 'Credit 30 Days' },
];

/* ---------------- COMPONENT ---------------- */

const RfqForm = () => {
    const navigation = useNavigation();
    const { colors } = useTheme();
    const styles = useMemo(() => getStyles(colors), [colors]);

    const [currentStep, setCurrentStep] = useState(1);

    const [formData, setFormData] = useState({
        itemName: '',
        brandName: '',
        grade: '',
        size: '',
        quantity: '',
        unit: '',
        deliveryType: 'Single', // Single | Phased
        deliveryDate: '',
        targetPrice: '',
        gstIncluded: true,
        transportIncluded: true,
        paymentTerms: '',
        notes: '',
        agreedToTerms: false,
        deliveryLocation: '', // Store address here
        locationLoading: false,
    });

    const updateForm = (key, value) => {
        setFormData(prev => ({ ...prev, [key]: value }));
    };

    const fetchUserLocation = async () => {
        updateForm('locationLoading', true);
        try {
            const coords = await getCurrentLocation();
            if (coords) {
                const addressData = await getAddressFromCoords(coords.latitude, coords.longitude);
                if (addressData?.fullAddress) {
                    updateForm('deliveryLocation', addressData.fullAddress);
                }
            }
        } catch (error) {
            console.log('Error fetching location:', error);
        } finally {
            updateForm('locationLoading', false);
        }
    };



    const handleNext = () => {
        if (currentStep < 4) {
            if (currentStep === 1) {
                // Trigger location fetch when moving to Step 2 if not already set
                if (!formData.deliveryLocation) fetchUserLocation();
            }
            setCurrentStep(prev => prev + 1);
        } else {
            console.log('Submitting RFQ:', formData);
            // Handle submission logic here
            navigation.goBack();
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep(prev => prev - 1);
        } else {
            navigation.goBack();
        }
    };

    const renderMapPreview = (showEdit = true) => {
        // Use the key found in locationService.js or Config
        const API_KEY = 'AIzaSyCtM1jo8qzhEn2XZ8SVCoboULcondCjZio';
        // const API_KEY = Config.GOOGLE_MAP_API_KEYENV
        // fallback to a generic map image if needed, but trying static map first with key
        const mapUrl = `https://maps.googleapis.com/maps/api/staticmap?center=23.2599,77.4126&zoom=14&size=600x300&maptype=roadmap&markers=color:red%7C23.2599,77.4126&key=${API_KEY}`;

        return (
            <View style={styles.deliveryLocationCard}>
                <View style={styles.locationHeaderRow}>
                    <Text style={styles.fieldLabel}>Delivery Location</Text>
                    {showEdit && (
                        <TouchableOpacity onPress={fetchUserLocation} style={styles.editLocationBtn}>
                            <Edit2 size={12} color={colors.textPrimary} />
                            <Text style={styles.editLocText}>Edit</Text>
                        </TouchableOpacity>
                    )}
                </View>
                <View style={styles.mapPlaceholder}>
                    <Image
                        source={{ uri: mapUrl }}
                        style={styles.mapImage}
                        resizeMode="cover"
                    />
                    {/* Overlay with just address card, pin is now part of static map or can remain as overlay if preferred */}
                    <View style={[styles.mapOverlay, { backgroundColor: 'rgba(0,0,0,0.05)' }]}>
                        {/* Keep pin overlay if static map fails or to have consistent UI element */}
                        <View style={styles.pinContainer}>
                            <MapPin size={32} color="#D32F2F" fill="#D32F2F" />
                            <View style={styles.pinShadow} />
                        </View>
                    </View>

                    <View style={styles.addressCard}>
                        <View style={styles.redDot} />
                        <Text style={styles.addressText} numberOfLines={2}>
                            {formData.locationLoading ? 'Fetching location...' : (formData.deliveryLocation || 'Detecting location...')}
                        </Text>
                    </View>
                </View>

            </View>
        );
    };

    /* ---------------- RENDER STEPS ---------------- */

    const renderStepper = () => {
        return (
            <View style={styles.stepperContainer}>
                {STEPS.map((step, index) => {
                    const isActive = step.id <= currentStep;
                    const isLast = index === STEPS.length - 1;

                    return (
                        <React.Fragment key={step.id}>
                            <View style={styles.stepItem}>
                                <View style={[styles.stepCircle, isActive && styles.activeStepCircle]}>
                                    <Text style={[styles.stepNumber, isActive && styles.activeStepNumber]}>
                                        {step.id}
                                    </Text>
                                </View>
                                <Text style={[styles.stepLabel, isActive && styles.activeStepLabel]}>
                                    {step.title}
                                </Text>
                            </View>
                            {!isLast && (
                                <View style={styles.stepLineContainer}>
                                    <View style={[styles.stepLine, isActive && step.id < currentStep && styles.activeStepLine]} />
                                </View>
                            )}
                        </React.Fragment>
                    );
                })}
            </View>
        );
    };

    const renderStep1 = () => (
        <View>
            <Text style={styles.sectionTitle}>Material Details</Text>
            <Text style={styles.sectionSubtitle}>Enter the specifications of the material you need</Text>

            <AppInput
                label="Item Name*"
                placeholder="Type Item Name"
                value={formData.itemName}
                onChangeText={(t) => updateForm('itemName', t)}
            />

            <View style={styles.row}>
                <View style={{ flex: 1, marginRight: s(6) }}>
                    <AppInput
                        label="Brand Name"
                        placeholder="Choose Brand"
                        type="select"
                        options={BRAND_OPTIONS}
                        value={formData.brandName}
                        inputStyle={{ fontSize: s(12) }}
                        onChangeText={(t) => updateForm('brandName', t)}
                    />
                </View>
                <View style={{ flex: 1 }}>
                    <AppInput
                        label="Grade / Spec"
                        placeholder="Select Grade/Spec"
                        type="select"
                        options={GRADE_OPTIONS}
                        value={formData.grade}
                        inputStyle={{ fontSize: s(12) }}
                        onChangeText={(t) => updateForm('grade', t)}
                    />
                </View>
            </View>

            <AppInput
                label="Size / Variant"
                placeholder="Type Size"
                value={formData.size}
                onChangeText={(t) => updateForm('size', t)}
            />

            <TouchableOpacity style={styles.addMoreBtn}>
                <Plus size={18} color={colors.textPrimary} />
                <Text style={styles.addMoreText}>Add Another Item</Text>
            </TouchableOpacity>
        </View>
    );

    const renderStep2 = () => (
        <View>
            <Text style={styles.sectionTitle}>Quantity & Delivery Details</Text>
            <Text style={styles.sectionSubtitle}>Specify required quantity and delivery preferences</Text>

            {/* Item Card Preview */}
            <View style={styles.itemPreviewCard}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: vs(12) }}>
                    <View style={styles.itemBadge}>
                        <Text style={styles.itemBadgeText}>1</Text>
                    </View>
                    <Text style={styles.previewItemName}>{formData.itemName || 'Item Name'}</Text>

                </View>
                <View style={styles.row}>
                    <View style={{ flex: 1, marginRight: s(10) }}>
                        <AppInput
                            label="Quantity"
                            placeholder="Enter Quantity"
                            keyboardType="numeric"
                            value={formData.quantity}
                            onChangeText={(t) => updateForm('quantity', t)}
                        />
                    </View>
                    <View style={{ flex: 1 }}>
                        <AppInput
                            label="Unit"
                            placeholder="Select Unit"
                            type="select"
                            options={UNIT_OPTIONS}
                            value={formData.unit}
                            onChangeText={(t) => updateForm('unit', t)}
                        />
                    </View>
                </View>

            </View>


            {renderMapPreview(true)}


            <Text style={[styles.fieldLabel, { marginTop: vs(18) }]}>Delivery Type</Text>
            <View style={styles.radioRow}>
                <Pressable
                    style={[styles.radioBox, formData.deliveryType === 'Single' && styles.radioBoxActive]}
                    onPress={() => updateForm('deliveryType', 'Single')}
                >
                    <View style={styles.radioContent}>
                        <View style={styles.boxIcon}>
                            {/* Icon placeholder */}
                            <Text>📦</Text>
                        </View>
                        <View>
                            <Text style={styles.radioTitle}>Single Delivery</Text>
                            <Text style={styles.radioSub}>All item at once</Text>
                        </View>
                    </View>
                    {formData.deliveryType === 'Single' ? (
                        <View style={styles.activeCheck}><Check size={12} color="white" /></View>
                    ) : (
                        <View style={styles.inactiveCircle} />
                    )}
                </Pressable>

                <Pressable
                    style={[styles.radioBox, formData.deliveryType === 'Phased' && styles.radioBoxActive, { marginLeft: s(10) }]}
                    onPress={() => updateForm('deliveryType', 'Phased')}
                >
                    <View style={styles.radioContent}>
                        <View style={styles.boxIcon}>
                            {/* Icon placeholder */}
                            <Text>🚚</Text>
                        </View>
                        <View>
                            <Text style={styles.radioTitle}>Phased Delivery</Text>
                            <Text style={styles.radioSub}>Multiple Deliveries</Text>
                        </View>
                    </View>
                    {formData.deliveryType === 'Phased' ? (
                        <View style={styles.activeCheck}><Check size={12} color="white" /></View>
                    ) : (
                        <View style={styles.inactiveCircle} />
                    )}
                </Pressable>
            </View>

            <View style={{ marginTop: vs(16) }}>
                <AppInput
                    label="Preferred Delivery Date"
                    placeholder="29/01/2026"
                    type="date"
                    value={formData.deliveryDate}
                    onChangeText={(t) => updateForm('deliveryDate', t)}
                    rightIcon="calendar-outline"
                />
            </View>

        </View>
    );

    const renderStep3 = () => (
        <View>
            <Text style={styles.sectionTitle}>Commercial Terms</Text>
            <Text style={styles.sectionSubtitle}>Define your payment and commercial conditions</Text>

            <AppInput
                label="Target Price"
                placeholder="₹  Enter Your budget"
                value={formData.targetPrice}
                onChangeText={(t) => updateForm('targetPrice', t)}
                helperText="Supplier will see as a reference"
            />

            <Text style={styles.fieldLabel}>GST Preference</Text>
            <View style={styles.simpleRadioRow}>
                <Pressable
                    style={[styles.simpleRadio, formData.gstIncluded && styles.simpleRadioActive]}
                    onPress={() => updateForm('gstIncluded', true)}
                >
                    <Text style={styles.simpleRadioText}>GST Inclusive</Text>
                    {formData.gstIncluded ? (
                        <View style={styles.orangeCheck}><Check size={12} color="white" /></View>
                    ) : <View style={styles.inactiveCircle} />}
                </Pressable>

                <Pressable
                    style={[styles.simpleRadio, !formData.gstIncluded && styles.simpleRadioActive, { marginLeft: s(12) }]}
                    onPress={() => updateForm('gstIncluded', false)}
                >
                    <Text style={styles.simpleRadioText}>GST Exclusive</Text>
                    {!formData.gstIncluded ? (
                        <View style={styles.orangeCheck}><Check size={12} color="white" /></View>
                    ) : <View style={styles.inactiveCircle} />}
                </Pressable>
            </View>

            <Text style={[styles.fieldLabel, { marginTop: vs(16) }]}>Transport</Text>
            <View style={styles.simpleRadioRow}>
                <Pressable
                    style={[styles.simpleRadio, formData.transportIncluded && styles.simpleRadioActive]}
                    onPress={() => updateForm('transportIncluded', true)}
                >
                    <View>
                        <Text style={styles.simpleRadioText}>Inclusive</Text>
                        <Text style={styles.simpleRadioSub}>Free delivery</Text>
                    </View>
                    {formData.transportIncluded ? (
                        <View style={styles.orangeCheck}><Check size={12} color="white" /></View>
                    ) : <View style={styles.inactiveCircle} />}
                </Pressable>

                <Pressable
                    style={[styles.simpleRadio, !formData.transportIncluded && styles.simpleRadioActive, { marginLeft: s(12) }]}
                    onPress={() => updateForm('transportIncluded', false)}
                >
                    <View>
                        <Text style={styles.simpleRadioText}>Extra</Text>
                        <Text style={styles.simpleRadioSub}>Separate Charge</Text>
                    </View>
                    {!formData.transportIncluded ? (
                        <View style={styles.orangeCheck}><Check size={12} color="white" /></View>
                    ) : <View style={styles.inactiveCircle} />}
                </Pressable>
            </View>

            <View style={{ marginTop: vs(16) }}>
                <AppInput
                    label="Payment Terms"
                    placeholder="Select Payment Terms"
                    type="select"
                    options={PAYMENT_TERMS}
                    value={formData.paymentTerms}
                    onChangeText={(t) => updateForm('paymentTerms', t)}
                />
            </View>
        </View>
    );

    const renderStep4 = () => (
        <View>
            <Text style={styles.sectionTitle}>Review & Submit</Text>
            <Text style={styles.sectionSubtitle}>Review Your RFQ before Submitting</Text>

            <View style={styles.summaryCard}>
                <View style={styles.summaryHeader}>
                    <Text style={styles.summaryTitle}>RFQ Summary</Text>
                    <View style={styles.itemCountBadge}>
                        <Text style={styles.itemCountText}>1 Item</Text>
                    </View>
                </View>

                <View style={styles.summaryItemRow}>
                    <View style={styles.itemBadge}>
                        <Text style={styles.itemBadgeText}>1</Text>
                    </View>
                    <View>
                        <Text style={styles.previewItemName}>{formData.itemName}</Text>
                        <Text style={styles.previewItemSub}>{formData.quantity} {formData.unit}</Text>
                    </View>
                </View>

                <View style={styles.divider} />

                <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Delivery Location</Text>
                    <Text style={styles.detailValue} numberOfLines={2}>
                        {formData.deliveryLocation || 'Location not detected'}
                    </Text>
                </View>
                <View style={styles.divider} />

                <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Delivery Type</Text>
                    <Text style={styles.detailValue}>{formData.deliveryType} Delivery</Text>
                </View>
                <View style={styles.divider} />

                <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Preferred Date</Text>
                    <Text style={styles.detailValue}>{formData.deliveryDate || '-'}</Text>
                </View>
                <View style={styles.divider} />

                <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>GST</Text>
                    <Text style={styles.detailValue}>{formData.gstIncluded ? 'Inclusive' : 'Exclusive'}</Text>
                </View>
                <View style={styles.divider} />

                <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Transport</Text>
                    <Text style={styles.detailValue}>{formData.transportIncluded ? 'Inclusive' : 'Extra'}</Text>
                </View>
                <View style={styles.divider} />

                <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Payment Terms</Text>
                    <Text style={styles.detailValue}>{formData.paymentTerms || '-'}</Text>
                </View>

            </View>

            <View style={styles.shadow}>
                <Text style={styles.sectionTitle}>Notes</Text>
                <AppInput
                    // label={'Notes'}
                    placeholder="Share any important notes related to this request..."
                    multiline
                    value={formData.notes}
                    onChangeText={(t) => updateForm('notes', t)}
                    inputStyle={{ height: vs(40), fontSize: s(10) }}
                />
            </View>

            <Pressable
                style={styles.termsRow}
                onPress={() => updateForm('agreedToTerms', !formData.agreedToTerms)}
            >
                <View style={[styles.checkbox, formData.agreedToTerms && styles.checkboxActive]}>
                    {formData.agreedToTerms && <Check size={12} color="white" />}
                </View>
                <Text style={styles.termsText}>
                    I agree to platform terms including no off-platform deals with quoted suppliers for 180 days after receiving quotes.
                </Text>
            </Pressable>

        </View>
    );

    return (
        <MainView topSafe bottomSafe backgroundColor={colors.background}>
            <CustomHeader title="Request For Quotation" />

            {renderStepper()}

            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <ScrollView
                    contentContainerStyle={styles.contentContainer}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    {currentStep === 1 && renderStep1()}
                    {currentStep === 2 && renderStep2()}
                    {currentStep === 3 && renderStep3()}
                    {currentStep === 4 && renderStep4()}

                    <View style={{ height: vs(100) }} />
                </ScrollView>
            </KeyboardAvoidingView>

            <View style={styles.bottomBar}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={handleBack}
                >
                    <Text style={styles.backButtonText}>Back</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.nextButton}
                    onPress={handleNext}
                >
                    <Text style={styles.nextButtonText}>
                        {currentStep === 4 ? 'Submit RFQ' : 'Next'}
                    </Text>
                </TouchableOpacity>
            </View>

        </MainView>
    );
};

export default RfqForm;


const getStyles = (colors) => StyleSheet.create({
    contentContainer: {
        paddingHorizontal: s(16),
        paddingVertical: vs(10),
        paddingBottom: vs(20),
    },
    sectionTitle: {
        fontFamily: Fonts.InterSemiBold,
        fontSize: fs(14),
        color: colors.textPrimary,
        marginBottom: vs(2),
    },
    sectionSubtitle: {
        fontFamily: Fonts.InterRegular,
        fontSize: fs(12),
        color: colors.textSecondary,
        marginBottom: vs(20),
    },
    fieldLabel: {
        fontFamily: Fonts.InterSemiBold,
        fontSize: fs(12),
        color: colors.textPrimary,
        marginBottom: vs(4),
    },
    stepperContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: s(16),
        paddingVertical: vs(16),
        backgroundColor: colors.background,
    },
    stepItem: {
        alignItems: 'center',
        zIndex: 1,
    },
    stepCircle: {
        width: s(24),
        height: s(24),
        borderRadius: s(12),
        backgroundColor: colors.border,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: vs(4),
    },
    activeStepCircle: {
        backgroundColor: colors.primary,
    },
    stepNumber: {
        fontFamily: Fonts.InterBold,
        fontSize: fs(12),
        color: colors.textSecondary,
    },
    activeStepNumber: {
        color: colors.background,
    },
    stepLabel: {
        fontFamily: Fonts.InterRegular,
        fontSize: fs(10),
        color: colors.textSecondary,
    },
    activeStepLabel: {
        color: colors.textPrimary,
        fontFamily: Fonts.InterMedium,
    },
    stepLineContainer: {
        flex: 1,
        height: 2,
        backgroundColor: colors.border,
        marginHorizontal: s(4),
        marginBottom: vs(14),
    },
    stepLine: {
        height: '100%',
        backgroundColor: colors.border,
    },
    activeStepLine: {
        backgroundColor: colors.primary,
    },
    row: {
        flexDirection: 'row',
    },
    addMoreBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: s(8),
        paddingVertical: vs(12),
        marginTop: vs(10),
        borderStyle: 'dashed',
    },
    addMoreText: {
        marginLeft: s(8),
        fontFamily: Fonts.InterMedium,
        fontSize: fs(14),
        color: colors.textPrimary,
    },
    itemPreviewCard: {
        // flexDirection: 'row',
        // alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: s(8),
        padding: s(12),
        marginBottom: vs(16),
        elevation: 2,
        backgroundColor: colors.background,
        shadowColor: colors.textPrimary,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    itemBadge: {
        width: s(24),
        height: s(24),
        backgroundColor: '#FFE0B2',
        borderRadius: s(4),
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: s(12),
    },
    itemBadgeText: {
        color: colors.primary,
        fontFamily: Fonts.InterBold,
        fontSize: fs(12),
    },
    previewItemName: {
        fontFamily: Fonts.InterSemiBold,
        fontSize: fs(14),
        color: colors.textPrimary,
    },

    deliveryLocationCard: {
        marginTop: vs(10),
        marginBottom: vs(12),
        backgroundColor: colors.background,
        borderRadius: s(12),
        // Shadow for elevation effect
        shadowColor: colors.textPrimary,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        borderWidth: 1,
        borderColor: colors.border,
        overflow: 'hidden',
    },
    locationHeaderRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: s(12),
        paddingTop: vs(12),
        paddingBottom: vs(8),
    },
    editLocationBtn: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    editLocText: {
        fontSize: fs(12),
        fontFamily: Fonts.InterSemiBold,
        color: colors.textPrimary,
        marginLeft: s(4),
    },

    mapPlaceholder: {
        height: vs(140),
        backgroundColor: colors.background,
        position: 'relative',
    },
    mapImage: {
        ...StyleSheet.absoluteFillObject,
        opacity: 0.6,
    },
    mapOverlay: {
        ...StyleSheet.absoluteFillObject,
        alignItems: 'center',
        justifyContent: 'center',
    },
    pinContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: vs(20),
    },
    pinShadow: {
        width: s(10),
        height: s(4),
        backgroundColor: 'rgba(0,0,0,0.2)',
        borderRadius: 50,
        marginTop: 2,
    },

    addressCard: {
        position: 'absolute',
        bottom: vs(10),
        left: s(10),
        right: s(10),
        backgroundColor: colors.card,
        borderRadius: s(8),
        paddingHorizontal: s(10),
        paddingVertical: vs(8),
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: colors.textPrimary,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        elevation: 2,
    },
    redDot: {
        width: s(8),
        height: s(8),
        borderRadius: s(4),
        backgroundColor: '#D32F2F',
        marginRight: s(8),
    },
    addressText: {
        fontSize: fs(11),
        fontFamily: Fonts.InterMedium,
        color: colors.textPrimary,
        flex: 1,
    },

    /* -------- RADIO COMPONENTS -------- */
    radioRow: {
        flexDirection: 'row',
        marginTop: vs(4),
    },
    radioBox: {
        flex: 1,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: s(10),
        padding: s(10),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    radioBoxActive: {
        borderColor: colors.primary,
        backgroundColor: colors.orangeLight,
    },
    radioContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    boxIcon: {
        marginRight: s(8),
    },
    radioTitle: {
        fontFamily: Fonts.InterSemiBold,
        fontSize: fs(12),
        color: colors.textPrimary,
    },
    radioSub: {
        fontFamily: Fonts.InterRegular,
        fontSize: fs(10),
        color: colors.textSecondary,
    },
    activeCheck: {
        width: s(20),
        height: s(20),
        borderRadius: s(10),
        backgroundColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    inactiveCircle: {
        width: s(20),
        height: s(20),
        borderRadius: s(10),
        borderWidth: 1.5,
        borderColor: colors.border,
    },

    simpleRadioRow: {
        flexDirection: 'row',
        marginTop: vs(6),
    },
    simpleRadio: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: s(8),
        paddingVertical: vs(12),
        paddingHorizontal: s(12),
    },
    simpleRadioActive: {
        borderColor: colors.primary,
        backgroundColor: colors.orangeLight,
    },
    simpleRadioText: {
        fontFamily: Fonts.InterMedium,
        fontSize: fs(13),
        color: colors.textPrimary,
    },
    simpleRadioSub: {
        fontFamily: Fonts.InterRegular,
        fontSize: fs(10),
        color: colors.textSecondary,
    },
    orangeCheck: {
        width: s(18),
        height: s(18),
        borderRadius: s(9),
        backgroundColor: '#FF6F00',
        alignItems: 'center',
        justifyContent: 'center',
    },

    /* -------- SUMMARY -------- */
    summaryCard: {
        backgroundColor: colors.background,
        shadowColor: colors.textPrimary,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        elevation: 4,
        borderRadius: s(10),
        paddingVertical: vs(12),
        paddingHorizontal: s(12),
    },
    summaryHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: vs(10),
    },
    summaryTitle: {
        fontFamily: Fonts.InterSemiBold,
        fontSize: fs(14),
        color: colors.textPrimary,
    },
    itemCountBadge: {
        backgroundColor: '#FFE0B2',
        paddingHorizontal: s(8),
        paddingVertical: vs(2),
        borderRadius: s(4),
    },
    itemCountText: {
        fontSize: fs(10),
        color: '#E65100',
        fontFamily: Fonts.InterMedium,
    },
    summaryItemRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: vs(18),
    },
    previewItemSub: {
        fontSize: fs(12),
        color: colors.textSecondary,
    },
    divider: {
        height: 1,
        backgroundColor: colors.border,
        marginBottom: vs(10),
        // marginVertical: vs(4),
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: vs(8),
    },
    detailLabel: {
        fontSize: fs(12),
        color: colors.textSecondary,
        fontFamily: Fonts.InterRegular,
    },
    detailValue: {
        fontSize: fs(12),
        color: colors.textPrimary,
        fontFamily: Fonts.InterMedium,
        textAlign: 'right',
        flex: 1,
        marginLeft: s(10),
    },
    shadow: {
        paddingHorizontal: s(10),
        marginTop: vs(16),
        shadowColor: colors.textPrimary,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        elevation: 4,
        backgroundColor: colors.background,
        borderRadius: s(10),
        paddingVertical: vs(8),
    },
    termsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: vs(14),
        backgroundColor: '#FFF3E0',
        padding: s(10),
        borderRadius: s(8),
    },
    checkbox: {
        width: s(20),
        height: s(20),
        borderRadius: s(10),
        borderWidth: 1.5,
        borderColor: '#FF9800',
        marginRight: s(10),
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 2,
    },
    checkboxActive: {
        backgroundColor: '#FF9800',
        borderColor: '#FF9800',
    },
    termsText: {
        flex: 1,
        fontSize: fs(11),
        fontFamily: Fonts.InterRegular,
        color: colors.textSecondary,
        lineHeight: vs(14),
    },

    /* -------- BOTTOM BAR -------- */
    bottomBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        flexDirection: 'row',
        padding: s(16),
        backgroundColor: colors.background,
        borderTopWidth: 1,
        borderColor: colors.border,
    },
    backButton: {
        flex: 1,
        paddingVertical: vs(14),
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: s(8),
        marginRight: s(10),
    },
    backButtonText: {
        fontFamily: Fonts.InterMedium,
        fontSize: fs(14),
        color: colors.textPrimary,
    },
    nextButton: {
        flex: 2,
        paddingVertical: vs(14),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FF6F00',
        borderRadius: s(8),
    },
    nextButtonText: {
        fontFamily: Fonts.InterSemiBold,
        fontSize: fs(14),
        color: 'white',
    },
});
