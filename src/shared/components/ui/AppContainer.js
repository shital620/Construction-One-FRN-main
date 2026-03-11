import React from 'react'
import { StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useTheme } from '../../../shared/context/ThemeContext'

const AppContainer = ({ children, style }) => {

    const { colors } = useTheme()

    return (
        <SafeAreaView
            edges={['top']}
            style={[styles.container, { backgroundColor: colors.background }, style]}
        >
            {children}
        </SafeAreaView>
    )
}

export default React.memo(AppContainer)

const styles = StyleSheet.create({
    container: {
        flex: 1
    }
})
