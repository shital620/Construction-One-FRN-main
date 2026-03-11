import { StyleSheet, Text, View, TouchableOpacity, TextInput } from 'react-native'
import React, { useState, useEffect, useRef, useMemo } from 'react'
import { useDispatch } from 'react-redux'
import Ionicons from '@react-native-vector-icons/ionicons'
import MainView from '../../../shared/components/layout/MainView'
import { useTheme } from '../../../shared/context/ThemeContext'
import { Fonts, s, vs, fs } from '../../../shared/constant'
import Button from '../../../shared/components/common/Button'
import { setAuthenticated } from '../store/authSlice'

const Otp = ({ navigation, route }) => {
  const { colors } = useTheme()
  const styles = useMemo(() => getStyles(colors), [colors])
  const dispatch = useDispatch()

  const [otp, setOtp] = useState(['', '', '', ''])
  const [timer, setTimer] = useState(52) // Timer in seconds
  const inputRefs = useRef([])

  // Timer countdown
  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  // Format timer as MM:SS
  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `(${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')})`
  }

  // Format phone number to show only last 4 digits
  const formatPhoneNumber = (phone) => {
    if (!phone) return '******0000'
    const cleanPhone = phone.replace(/\D/g, '')
    if (cleanPhone.length >= 4) {
      const lastFour = cleanPhone.slice(-4)
      return `******${lastFour}`
    }
    return phone
  }

  const handleOtpChange = (index, value) => {
    // Only allow numbers
    if (value && !/^\d+$/.test(value)) return

    const newOtp = [...otp]
    newOtp[index] = value

    setOtp(newOtp)

    // Auto-focus next input
    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyPress = (index, key) => {
    // Handle backspace
    if (key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handleVerifyOtp = () => {
    const otpValue = otp.join('')
    if (otpValue.length === 4) {
      console.log('Verify OTP:', otpValue)
      // TODO: replace with real API call
      dispatch(setAuthenticated(true))
      // Navigator auto-switches to Main via conditional rendering
    }
  }

  const handleResendOtp = () => {
    if (timer === 0) {
      console.log('Resend OTP')
      setOtp(['', '', '', ''])
      setTimer(52)
      inputRefs.current[0]?.focus()
    }
  }

  const phoneNumber = route?.params?.phoneNumber || '9876543210'

  return (
    <MainView>
      <View style={styles.container}>
        {/* Header */}
        <TouchableOpacity style={styles.backButton} onPress={() => navigation?.goBack()}>
          <Ionicons name="arrow-back" size={s(24)} color={colors.textPrimary} />
        </TouchableOpacity>

        {/* Title */}
        <View style={styles.header}>
          <Text style={styles.title}>Verify Code</Text>
          <Text style={styles.subtitle}>
            Choose one of the methods below to{'\n'}
            get verification code (OTP) to {formatPhoneNumber(phoneNumber)}
          </Text>
        </View>

        {/* OTP Input Boxes */}
        <View style={styles.otpContainer}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => (inputRefs.current[index] = ref)}
              style={[
                styles.otpBox,
                digit && styles.otpBoxFilled,
              ]}
              value={digit}
              onChangeText={(value) => handleOtpChange(index, value)}
              onKeyPress={({ nativeEvent: { key } }) => handleKeyPress(index, key)}
              keyboardType="number-pad"
              maxLength={1}
              selectTextOnFocus
              autoFocus={index === 0}
            />
          ))}
        </View>

        {/* Timer */}
        <Text style={styles.timer}>{formatTimer(timer)}</Text>

        {/* Resend Code */}
        <View style={styles.resendContainer}>
          <Text style={styles.resendText}>Didn't receive a code? </Text>
          <TouchableOpacity onPress={handleResendOtp} disabled={timer > 0}>
            <Text style={[styles.resendLink, timer > 0 && styles.resendLinkDisabled]}>
              Resend Code
            </Text>
          </TouchableOpacity>
        </View>

        {/* Verify Button */}
        <Button
          title="Verify"
          onPress={handleVerifyOtp}
          disabled={otp.join('').length !== 4}
        />
      </View>
    </MainView>
  )
}

export default Otp

const getStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: s(20),
    paddingTop: vs(20),
  },
  backButton: {
    width: s(40),
    height: s(40),
    justifyContent: 'center',
    marginBottom: vs(14),
    marginTop: vs(12),
  },
  header: {
    marginBottom: vs(30),
  },
  title: {
    fontSize: fs(28),
    fontFamily: Fonts.InterBold,
    color: colors.textPrimary,
    marginBottom: vs(4),
  },
  subtitle: {
    fontSize: fs(14),
    fontFamily: Fonts.InterRegular,
    color: colors.textSecondary,
    lineHeight: vs(18),
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: s(12),
    marginBottom: vs(12),
  },
  otpBox: {
    width: s(60),
    height: s(68),
    backgroundColor: colors.gray50,
    borderRadius: s(10),
    borderWidth: 1.5,
    borderColor: 'transparent',
    fontSize: fs(30),
    fontFamily: Fonts.InterMedium,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  otpBoxFilled: {
    backgroundColor: colors.background,
    borderColor: colors.primary,
  },
  timer: {
    fontSize: fs(14),
    fontFamily: Fonts.PoppinsRegular,
    color: colors.textPrimary,
    marginBottom: vs(20),
  },
  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginBottom: vs(30),
  },
  resendText: {
    fontSize: fs(14),
    fontFamily: Fonts.PoppinsRegular,
    color: colors.textSecondary,
  },
  resendLink: {
    fontSize: fs(14),
    fontFamily: Fonts.PoppinsMedium,
    color: '#4A90E2',
  },
  resendLinkDisabled: {
    opacity: 0.5,
  },
})