import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../shared/context/ThemeContext';
import { FONTS, RF } from '../../shared/constant';

const ThemeToggle = () => {
    const { colors, mode, setMode } = useTheme();

    const toggleTheme = () => {
        // Cycle through: light -> dark -> system
        if (mode === 'light') {
            setMode('dark');
        } else if (mode === 'dark') {
            setMode('system');
        } else {
            setMode('light');
        }
    };

    const getModeLabel = () => {
        if (mode === 'light') return '☀️ Light';
        if (mode === 'dark') return '🌙 Dark';
        return '🔄 System';
    };

    return (
        <TouchableOpacity
            onPress={toggleTheme}
            style={[styles.themeToggle, { backgroundColor: colors.surface, borderColor: colors.border }]}
        >
            <Text style={[styles.themeText, { color: colors.textPrimary }]}>
                {getModeLabel()}
            </Text>
        </TouchableOpacity>
    );
};

export default ThemeToggle;

const styles = StyleSheet.create({
    themeToggle: {
        position: 'absolute',
        top: RF(50),
        right: RF(20),
        paddingHorizontal: RF(16),
        paddingVertical: RF(10),
        borderRadius: RF(20),
        borderWidth: 1,
        zIndex: 1000,
    },
    themeText: {
        fontSize: RF(14),
        fontFamily: FONTS.MEDIUM,
    },
});
