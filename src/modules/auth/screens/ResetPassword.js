import React, { useState } from 'react'
import { StyleSheet, Text, View, ScrollView } from 'react-native'
import MainView from '../../../shared/components/layout/MainView'
import { useTheme } from '../../../shared/context/ThemeContext'
import { Fonts, s, vs, fs } from '../../../shared/constant'
import CustomHeader from '../../../shared/components/layout/CustomHeader'
import AppInput from '../../../shared/components/common/AppInput'
import Button from '../../../shared/components/common/Button'

const ResetPassword = ({ navigation }) => {
    const { colors } = useTheme()
    const styles = getStyles(colors)

    const [newPassword, setNewPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')

    const handleReset = () => {
        // Handle reset logic
        console.log('Resetting password')
        navigation?.replace('Login')
    }

    return (
        <MainView topSafe={true}>
            <CustomHeader title="Reset Password" showTitle={false} noShadow={true} />
            <ScrollView 
            contentContainerStyle={styles.contentContainer} 
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps='handled'
            >
                <View style={styles.header}>
                    <Text style={styles.title}>Reset Your Password</Text>
                    <Text style={styles.subtitle}>
                        Set a new password for your account below
                    </Text>
                </View>

                <View style={styles.form}>
                    <AppInput
                        label="New Password"
                        value={newPassword}
                        onChangeText={setNewPassword}
                        placeholder="Enter new password"
                        type="password"
                    />

                    <AppInput
                        label="Confirm Password"
                        value={confirmPassword}
                        onChangeText={setConfirmPassword}
                        placeholder="Confirm new password"
                        type="password"
                    />

                    <Button
                        title="Reset Password"
                        onPress={handleReset}
                        style={{ marginTop: vs(20) }}
                    />
                </View>

            </ScrollView>
        </MainView>
    )
}

export default ResetPassword

const getStyles = (colors) => StyleSheet.create({
    contentContainer: {
        padding: s(16),
        paddingTop: vs(20),
        paddingBottom: vs(30),
    },
    header: {
        marginBottom: vs(30),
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
        gap: vs(4),
    },
})
