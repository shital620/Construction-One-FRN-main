import React, { useMemo } from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { LocateFixed, Navigation } from 'lucide-react-native';
import AppText from '../ui/AppText';
import { useTheme } from '../../context/ThemeContext';
import { fs, s, vs } from '../../constant';

const CurrentLocationButton = ({ onPress }) => {
    const { colors, isDark } = useTheme();
    const styles = useMemo(() => getStyles(colors, isDark), [colors, isDark]);

    return (
        <TouchableOpacity style={styles.button} onPress={onPress}>
            <LocateFixed size={16} color={colors.success} />
            <AppText style={styles.text}>Use current location</AppText>
        </TouchableOpacity>
    );
};

export default CurrentLocationButton;

const getStyles = (colors, isDark) =>
    StyleSheet.create({
        button: {
            position: 'absolute',
            bottom: vs(11),
            alignSelf: 'center',
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: s(16),
            paddingVertical: vs(8),
            borderRadius: 8,
            borderWidth: 1,
            borderColor: colors.success,
            backgroundColor: isDark ? '#102314' : '#E8F5E9',
        },
        text: {
            marginLeft: 6,
            color: colors.success,
            fontWeight: '600',
            fontSize: fs(13),
        },
    });