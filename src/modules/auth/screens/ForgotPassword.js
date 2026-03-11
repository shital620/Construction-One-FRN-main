import { StyleSheet, Text, View, ScrollView } from 'react-native'
import React from 'react'
import MainView from '../../../shared/components/layout/MainView'
import { useTheme } from '../../../shared/context/ThemeContext'
import { Fonts, s, vs, fs } from '../../../shared/constant'
import CustomHeader from '../../../shared/components/layout/CustomHeader'
import AppInput from '../../../shared/components/common/AppInput'
import Button from '../../../shared/components/common/Button'
import { useForm } from '../../../shared/utils/formUtils'
import { getEmailError } from '../../../shared/utils/validationUtils'

const ForgotPassword = ({ navigation }) => {
  const { colors } = useTheme()
  const styles = getStyles(colors)

  const { form, errors, handleChange, validateForm } = useForm(
    { email: '' },
    {
      email: (value) => getEmailError(value)
    }
  )

  const handleResetPassword = () => {
    if (validateForm()) {
      console.log('Reset password for:', form.email)
      navigation.navigate('ResetPassword', { email: form.email })
    }
  }

  return (
    <MainView topSafe={true} >
      <CustomHeader showTitle={false} noShadow={true} />
      <ScrollView contentContainerStyle={styles.contentContainer} keyboardShouldPersistTaps='handled'>
        <View style={styles.header}>
          <Text style={styles.title}>Forgot Password?</Text>
          <Text style={styles.subtitle}>
            Enter your registered email address
          </Text>
        </View>

        <View style={styles.form}>
          <View style={styles.inputContainer}>
            <AppInput
              label="Enter your email"
              placeholder="syn@gmail.com"
              value={form.email}
              onChangeText={(value) => handleChange('email', value)}
              error={errors.email}
              type="email"
              leftIcon="mail-outline"
              autoCapitalize="none"
            />
          </View>

          <Button
            title="Submit"
            onPress={handleResetPassword}
            style={{ marginTop: vs(10) }}
          />
        </View>
      </ScrollView>
    </MainView >
  )
}

export default ForgotPassword

const getStyles = (colors) => StyleSheet.create({
  contentContainer: {
    padding: s(16),
    paddingTop: vs(20),
    paddingBottom: vs(10),
  },
  header: {
    marginBottom: vs(20),
  },
  title: {
    fontSize: fs(24),
    fontFamily: Fonts.InterBold,
    color: colors.textPrimary,
    marginBottom: vs(4),
  },
  subtitle: {
    fontSize: fs(14),
    fontFamily: Fonts.PoppinsRegular,
    color: colors.textSecondary,
  },
  form: {
    gap: vs(20),
  },
  inputContainer: {
    gap: vs(8),
  },
})