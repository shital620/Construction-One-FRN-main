import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native'
import React, { useMemo } from 'react'
import Ionicons from '@react-native-vector-icons/ionicons'
import MainView from '../../../shared/components/layout/MainView'
import { useTheme } from '../../../shared/context/ThemeContext'
import { Fonts, s, vs, fs } from '../../../shared/constant'
import AppInput from '../../../shared/components/common/AppInput'
import Button from '../../../shared/components/common/Button'
import { useForm } from '../../../shared/utils/formUtils'
import { getNameError, getRequiredError, getPhoneError, getEmailError, getPasswordError } from '../../../shared/utils/validationUtils'
import CustomHeader from '../../../shared/components/layout/CustomHeader'

const Register = ({ navigation }) => {
  const { colors } = useTheme()
  const styles = useMemo(() => getStyles(colors), [colors]);

  // Form with validation
  const { form, errors, handleChange, validateForm } = useForm(
    {
      firstName: '',
      lastName: '',
      address: '',
      gender: '',
      dob: '',
      phone: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    {
      firstName: (value) => getNameError(value, 'First name'),
      lastName: (value) => getNameError(value, 'Last name'),
      address: (value) => getRequiredError(value, 'Address'),
      gender: (value) => getRequiredError(value, 'Gender'),
      dob: (value) => getRequiredError(value, 'Date of birth'),
      phone: (value) => getPhoneError(value),
      email: (value) => getEmailError(value),
      password: (value) => getPasswordError(value),
      confirmPassword: (value) => {
        if (!value) return 'Please confirm your password'
        if (value !== form.password) return 'Passwords do not match'
        return null
      },
    }
  )

  const handleRegister = () => {
    if (!validateForm()) {
      return
    }
    console.log('Register:', form)
    // TODO: Call API for registration
  }

  return (
    <MainView topSafe={true}>
      <CustomHeader title="Register" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
        keyboardShouldPersistTaps='handled'
      >
        <View style={styles.form}>
          <View>
            <Text style={styles.label}>Your Name*</Text>
            <View style={styles.row}>
              <View style={styles.halfInputWrapper}>
                <AppInput
                  placeholder="Aarav"
                  value={form.firstName}
                  onChangeText={(value) => handleChange('firstName', value)}
                  error={errors.firstName}
                  containerStyle={styles.halfInput}
                />
              </View>
              <View style={styles.halfInputWrapper}>
                <AppInput
                  placeholder="Sharma"
                  value={form.lastName}
                  onChangeText={(value) => handleChange('lastName', value)}
                  error={errors.lastName}
                  containerStyle={styles.halfInput}
                />
              </View>
            </View>
          </View>

          {/* Address */}
          <AppInput
            label="Address*"
            placeholder="House no 57 greater noida"
            value={form.address}
            onChangeText={(value) => handleChange('address', value)}
            error={errors.address}
          />

          {/* Gender and DOB Row */}
          <View style={styles.row}>
            <View style={styles.halfInputWrapper}>
              <AppInput
                label="Gender"
                placeholder="Male"
                value={form.gender}
                onChangeText={(value) => handleChange('gender', value)}
                type="select"
                options={[
                  { label: 'Male', value: 'Male' },
                  { label: 'Female', value: 'Female' },
                  { label: 'Other', value: 'Other' },
                ]}
                error={errors.gender}
              />
            </View>
            <View style={styles.halfInputWrapper}>
              <AppInput
                label="DOB"
                placeholder="DD/MM/YYYY"
                value={form.dob}
                onChangeText={(value) => handleChange('dob', value)}
                type="date"
                error={errors.dob}
              />
            </View>
          </View>

          {/* Phone Number */}
          <AppInput
            label="Phone Number*"
            placeholder="9876543210"
            value={form.phone}
            onChangeText={(value) => handleChange('phone', value)}
            type="phone"
            maxLength={10}
            error={errors.phone}
          />

          {/* Email */}
          <AppInput
            label="Email*"
            placeholder="SK452@gmail.com"
            value={form.email}
            onChangeText={(value) => handleChange('email', value)}
            type="email"
            error={errors.email}
          />

          {/* Set Password */}
          <AppInput
            label="Set Password"
            placeholder="qwerty@123"
            value={form.password}
            onChangeText={(value) => handleChange('password', value)}
            type="password"
            error={errors.password}
          />

          {/* Confirm Password */}
          <AppInput
            label="Confirm Password"
            placeholder="qwerty@123"
            value={form.confirmPassword}
            onChangeText={(value) => handleChange('confirmPassword', value)}
            type="password"
            error={errors.confirmPassword}
          />

          {/* Submit Button */}
          <Button
            title="Submit"
            onPress={handleRegister}
            style={styles.submitButton}
          />
        </View>
      </ScrollView>
    </MainView>
  )
}

export default Register

const getStyles = (colors) => StyleSheet.create({
  contentContainer: {
    flexGrow: 1,
    paddingTop: vs(10),
    paddingBottom: vs(30),
    paddingHorizontal: s(14)
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: vs(20),
    marginTop: vs(12),
  },
  backButton: {
    width: s(36),
    height: s(36),
    justifyContent: 'center',
    marginRight: s(12),
  },
  title: {
    fontSize: fs(22),
    fontFamily: Fonts.InterSemiBold,
    color: colors.textPrimary,
  },
  form: {
    gap: vs(4),
  },
  label: {
    fontSize: fs(14),
    fontFamily: Fonts.InterMedium,
    color: colors.textPrimary,
    marginBottom: vs(8),
  },
  nameRow: {
    flex: 1,
    flexDirection: 'row',
    gap: s(12),
  },
  halfInput: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    gap: s(12),
  },
  halfInputWrapper: {
    flex: 1,
  },
  submitButton: {
    marginTop: vs(8),
  },
})