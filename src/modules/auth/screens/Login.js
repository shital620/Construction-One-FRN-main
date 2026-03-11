import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Image } from 'react-native'
import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import MainView from '../../../shared/components/layout/MainView'
import { useTheme } from '../../../shared/context/ThemeContext'
import { Fonts, s, vs, fs, Images } from '../../../shared/constant'
import AppInput from '../../../shared/components/common/AppInput'
import Button from '../../../shared/components/common/Button'
import { useForm } from '../../../shared/utils/formUtils'
import { getEmailError, getPasswordError, getPhoneError } from '../../../shared/utils/validationUtils'
import { setAuthenticated } from '../store/authSlice'

const Login = ({ navigation }) => {
  const { colors } = useTheme()
  const styles = getStyles(colors)
  const dispatch = useDispatch()

  const [isEmailLogin, setIsEmailLogin] = useState(true)

  const emailForm = useForm(
    { email: '', password: '' },
    {
      email: (value) => getEmailError(value),
      password: (value) => getPasswordError(value),
    }
  )

  const phoneForm = useForm(
    { phone: '' },
    {
      phone: (value) => getPhoneError(value),
    }
  )

  // Get the active form based on login type
  const activeForm = isEmailLogin ? emailForm : phoneForm

  const handleLogin = () => {
    if (!activeForm.validateForm()) {
      return
    }
    if (isEmailLogin) {
      console.log('Login with email:', emailForm.form)
      // TODO: replace with real API call
      dispatch(setAuthenticated(true))
      // Navigator auto-switches to Main via conditional rendering
    } else {
      navigation?.navigate('Otp');
      console.log('Login with phone:', phoneForm.form)
      // TODO: Call API for phone login / send OTP
    }
  }

  const handleTabSwitch = (emailMode) => {
    setIsEmailLogin(emailMode)
    // Clear errors when switching tabs
    emailForm.clearErrors()
    phoneForm.clearErrors()
  }

  return (
    <MainView topSafe bottomSafe>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.imageContainer}>
          <Image
            source={Images.loginImage}
            style={styles.image}
            resizeMode="cover"
          />
        </View>

        <View style={styles.contentContainer}>
          <View style={styles.header}>
            <Text style={styles.title}>Log in to your Account</Text>
            <Text style={styles.subtitle}>Enter your email address and password to continue.</Text>
          </View>

          {/* Tab Switcher */}
          <View style={styles.tabContainer}>
            <TouchableOpacity
              style={[styles.tab, isEmailLogin && styles.tabActive]}
              onPress={() => handleTabSwitch(true)}
            >
              <Text style={[styles.tabText, isEmailLogin && styles.tabTextActive]}>Email</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tab, !isEmailLogin && styles.tabActive]}
              onPress={() => handleTabSwitch(false)}
            >
              <Text style={[styles.tabText, !isEmailLogin && styles.tabTextActive]}>Phone Number</Text>
            </TouchableOpacity>
          </View>

          {/* Form */}
          <View style={styles.form}>
            {isEmailLogin ? (
              <>
                <AppInput
                  placeholder="Email"
                  value={emailForm.form.email}
                  onChangeText={(value) => emailForm.handleChange('email', value)}
                  type="email"
                  leftIcon="mail-outline"
                  error={emailForm.errors.email}
                />

                <AppInput
                  placeholder="Password"
                  value={emailForm.form.password}
                  onChangeText={(value) => emailForm.handleChange('password', value)}
                  type="password"
                  leftIcon="lock-closed-outline"
                  error={emailForm.errors.password}
                />
              </>
            ) : (
              <>
                <Text style={styles.inputLabel}>Mobile Number</Text>
                <AppInput
                  placeholder="+91"
                  value={phoneForm.form.phone}
                  onChangeText={(value) => phoneForm.handleChange('phone', value)}
                  leftIcon="phone-portrait-outline"
                  type="phone"
                  maxLength={10}
                  error={phoneForm.errors.phone}
                />
              </>
            )}

            {isEmailLogin && (
              <TouchableOpacity onPress={() => navigation?.navigate('ForgotPassword')}>
                <Text style={styles.forgotPassword}>Forgot Password?</Text>
              </TouchableOpacity>
            )}

            <View style={{ marginTop: vs(30) }}>
              {isEmailLogin ? (
                emailForm.form.email.length === 0 && emailForm.form.password.length === 0 ? (
                  <View style={styles.buttonRow}>
                    <Button
                      title="Login"
                      onPress={handleLogin}
                      style={styles.halfButton}
                      disabled={emailForm.form.email.length === 0 || emailForm.form.password.length === 0}
                    />
                    <Button
                      title="Register"
                      onPress={() => navigation?.navigate('Register')}
                      style={styles.halfButton}
                    />
                  </View>
                ) : (
                  <Button
                    title="Login"
                    onPress={handleLogin}
                  />
                )
              ) : (
                <Button
                  title="Continue"
                  onPress={handleLogin}
                  disabled={phoneForm.form.phone.length !== 10}
                />
              )}
            </View>
          </View>
        </View>
      </ScrollView>
    </MainView>
  )
}

export default Login

const getStyles = (colors) => StyleSheet.create({
  imageContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: vs(260),
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  contentContainer: {
    flex: 1,
    backgroundColor: colors.background,
    borderTopLeftRadius: s(30),
    borderTopRightRadius: s(30),
    paddingHorizontal: s(20),
    paddingTop: vs(16),
    marginTop: vs(220),
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: vs(10),
  },
  header: {
    marginBottom: vs(20),
  },
  title: {
    fontSize: fs(24),
    fontFamily: Fonts.InterBold,
    color: colors.textPrimary,
    marginBottom: vs(8),
  },
  subtitle: {
    fontSize: fs(14),
    fontFamily: Fonts.PoppinsRegular,
    color: colors.textSecondary,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: colors.gray50,
    borderRadius: s(25),
    padding: s(5),
    marginBottom: vs(22),
  },
  tab: {
    flex: 1,
    paddingVertical: vs(8),
    paddingHorizontal: s(26),
    borderRadius: s(22),
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: colors.background,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: vs(2),
    },
    shadowOpacity: 0.1,
    shadowRadius: s(3),
    elevation: 2,
  },
  tabText: {
    fontSize: fs(14),
    fontFamily: Fonts.PoppinsRegular,
    color: colors.textMuted,
  },
  tabTextActive: {
    fontFamily: Fonts.PoppinsSemiBold,
    color: colors.textPrimary,
  },
  forgotPassword: {
    fontSize: fs(14),
    fontFamily: Fonts.PoppinsMedium,
    color: colors.textPrimary,
    textAlign: 'right',
  },
  inputLabel: {
    fontSize: fs(14),
    fontFamily: Fonts.PoppinsMedium,
    color: colors.textPrimary,
    marginBottom: vs(6),
  },
  buttonRow: {
    flexDirection: 'row',
    gap: s(12),
  },
  halfButton: {
    flex: 1,
  },
})