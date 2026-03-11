import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { useColorScheme } from 'react-native'

import { ASYNC, DARK_THEME, LIGHT_THEME } from '../constant'
import { getItem, setItem } from '../services/storage/asyncStorage'

// Provide a sensible default so destructuring won't blow up if the context
// isn't initialized, and make it easier to spot incorrect usage.
const defaultThemeContext = {
    colors: LIGHT_THEME.colors,
    mode: 'system',
    setMode: () => {},
}

const ThemeContext = createContext(defaultThemeContext)

export const ThemeProvider = ({ children }) => {

    const systemScheme = useColorScheme() // 'light' | 'dark' from device settings
    const [mode, setMode] = useState('system') // Default to 'system' to follow device theme

    useEffect(() => {
        (async () => {
            const saved = await getItem({ key: ASYNC.THEME })
            // If user has saved a preference, use it. Otherwise default to 'system'
            if (saved === 'light' || saved === 'dark' || saved === 'system') {
                setMode(saved)
            } else {
                // First time - set to system mode
                setMode('system')
                await setItem({ key: ASYNC.THEME, value: 'system' })
            }
        })()
    }, [])

    // Determine which theme to use based on mode and system settings
    const theme = useMemo(() => {
        const effectiveScheme = mode === 'system' ? (systemScheme || 'light') : mode
        return effectiveScheme === 'dark' ? DARK_THEME : LIGHT_THEME
    }, [mode, systemScheme])

    // Extract colors from theme for easier access
    const colors = useMemo(() => ({
        ...theme.colors,
        BAR_STYLE: theme.BAR_STYLE,
        SYSTEM_BAR_STYLE: theme.SYSTEM_BAR_STYLE,
    }), [theme])

    const changeMode = async (newMode) => {
        setMode(newMode)
        await setItem({ key: ASYNC.THEME, value: newMode })
    }

    return (
        <ThemeContext.Provider value={{ colors, mode, setMode: changeMode }}>
            {children}
        </ThemeContext.Provider>
    )
}

export const useTheme = () => {
    const context = useContext(ThemeContext)
    if (!context) {
        // Should never happen because we supply a default value, but this
        // makes the failure explicit during development.
        throw new Error('useTheme must be used within a ThemeProvider')
    }
    return context
}