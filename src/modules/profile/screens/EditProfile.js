import { Camera, Check } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import AppInput from '../../../shared/components/common/AppInput';
import Button from '../../../shared/components/common/Button';
import CustomHeader from '../../../shared/components/layout/CustomHeader';
import MainView from '../../../shared/components/layout/MainView';
import { Fonts, fs, s, vs } from '../../../shared/constant';
import { dummyImage } from '../../../shared/constant/images';
import { useTheme } from '../../../shared/context/ThemeContext';
import { useToast } from '../../../shared/context/ToastContext';
import ImagePickerService from '../../../shared/services/mediapicker/imagePickerService';
import { useForm } from '../../../shared/utils/formUtils';
import {
  getEmailError,
  getNameError,
  getPhoneError,
  getRequiredError
} from '../../../shared/utils/validationUtils';

const EditProfile = ({ navigation }) => {
  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const { showToast } = useToast();

  const [profileImage, setProfileImage] = useState(null);

  // Form Initial State
  const initialState = {
    name: '',
    email: '',
    dob: '',
    phone: '',
    gender: '',
  };

  // Validation Rules
  const validationRules = {
    name: (value) => getNameError(value),
    email: (value) => getEmailError(value),
    phone: (value) => getPhoneError(value ? value.replace(/\D/g, '') : ''),
    dob: (value) => getRequiredError(value, 'Date of Birth'),
    gender: (value) => getRequiredError(value, 'Gender'),
  };

  const {
    form,
    errors,
    handleChange,
    validateForm,
    isValid,
    isDirty: isFormDirty
  } = useForm(initialState, validationRules);

  const isDirty = isFormDirty || profileImage !== null;

  const handleImagePick = async () => {
    const result = await ImagePickerService.pickImageFromGallery();
    if (result) {
      setProfileImage(result);
    }
  };

  const handleUpdate = () => {
    if (validateForm()) {
      // Proceed with update
      console.log('Form Data:', form);
      console.log('Profile Image:', profileImage);
      console.log('Form Data:', form);
      console.log('Profile Image:', profileImage);
      showToast('success', 'Profile Updated Successfully');
      navigation.goBack();
    }
  };

  // Custom Gender Radio Component
  const GenderOption = ({ label, value }) => {
    const isSelected = form.gender === value;
    return (
      <TouchableOpacity
        style={[styles.genderOption, isSelected && styles.genderOptionSelected]}
        onPress={() => handleChange('gender', value)}
        activeOpacity={0.7}
      >
        <View style={[styles.radioCircle, isSelected && styles.radioCircleSelected]}>
          {isSelected && <Check size={s(10)} color="#fff" />}
        </View>
        <Text style={styles.genderText}>{label}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <MainView topSafe bottomSafe style={{ backgroundColor: colors.background }}>
      <CustomHeader title="Profile" showBack />

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>

        {/* Profile Picture Section */}
        <View style={styles.imageSection}>
          <View style={styles.imageContainer}>
            <Image
              source={profileImage ? { uri: profileImage.uri } : dummyImage.slide1} // Using slide1 or any dummy user image
              style={styles.profileImage}
            />
            <TouchableOpacity style={styles.cameraBtn} onPress={handleImagePick}>
              <Camera size={s(14)} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Form Fields */}
        <AppInput
          label="Name"
          placeholder="Enter your name"
          value={form.name}
          onChangeText={(text) => handleChange('name', text)}
          error={errors.name}
        />

        <AppInput
          label="Email"
          placeholder="Enter your email"
          value={form.email}
          onChangeText={(text) => handleChange('email', text)}
          error={errors.email}
          type="email"
        />

        <AppInput
          label="Date of birth"
          placeholder="DD/MM/YYYY"
          value={form.dob}
          onChangeText={(text) => handleChange('dob', text)}
          error={errors.dob}
          type="date"
        />

        <AppInput
          label="Phone Number"
          placeholder="+91 - xxxxx xxxxx"
          value={form.phone}
          onChangeText={(text) => handleChange('phone', text)}
          error={errors.phone}
          maxLength={10}
          type="phone"
        />

        {/* Gender Section */}
        <View style={styles.genderSection}>
          <Text style={styles.label}>Gender</Text>
          <View style={styles.genderRow}>
            <GenderOption label="Male" value="Male" />
            <View style={{ width: s(16) }} />
            <GenderOption label="Female" value="Female" />
          </View>
        </View>

      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Update Profile"
          onPress={handleUpdate}
          disabled={!isDirty}
        />
      </View>

    </MainView>
  );
};

export default EditProfile;

const getStyles = (colors) => StyleSheet.create({
  scrollContainer: {
    paddingHorizontal: s(20),
    paddingBottom: vs(20),
  },
  imageSection: {
    alignItems: 'center',
    marginVertical: vs(24),
  },
  imageContainer: {
    width: s(100),
    height: s(100),
    borderRadius: s(50),
    backgroundColor: colors.gray100,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    borderWidth: 2,
    borderColor: colors.background,
    elevation: 5,
  },
  profileImage: {
    width: s(96),
    height: s(96),
    borderRadius: s(48),
    resizeMode: 'cover',
  },
  cameraBtn: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: colors.primary,
    padding: s(6),
    borderRadius: s(20),
    borderWidth: 2,
    borderColor: colors.background,
  },

  // GENDER STYLES
  genderSection: {
    marginTop: vs(4),
    marginBottom: vs(20),
  },
  label: {
    fontFamily: Fonts.InterMedium,
    fontSize: fs(13),
    marginBottom: vs(8),
    color: colors.textPrimary,
  },
  genderRow: {
    flexDirection: 'row',
  },
  genderOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: vs(12),
    paddingHorizontal: s(12),
    borderRadius: s(10),
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  genderOptionSelected: {
    borderColor: colors.primary, // Highlight border if needed, or just the circle
    backgroundColor: colors.surface, // Keep surface background for consistency
  },
  radioCircle: {
    width: s(20),
    height: s(20),
    borderRadius: s(10),
    borderWidth: 1,
    borderColor: colors.border, // Default border
    marginRight: s(10),
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioCircleSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  genderText: {
    fontSize: fs(14),
    fontFamily: Fonts.InterRegular,
    color: colors.textPrimary,
  },
  footer: {
    paddingHorizontal: s(20),
    paddingBottom: vs(20),
    paddingTop: vs(10),
  }
});