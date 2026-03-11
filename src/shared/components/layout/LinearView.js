import { StatusBar, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';

const LinearView = ({ children, topSafe = false, bottomSafe = false, rightSafe = true, leftSafe = true }) => {
    const safeAreaInsets = useSafeAreaInsets();
    const { colors } = useTheme();

    const paddingTop = topSafe ? safeAreaInsets.top : 0;
    const paddingBottom = bottomSafe ? safeAreaInsets.bottom : 0;
    const paddingRight = rightSafe ? safeAreaInsets.right : 0;
    const paddingLeft = leftSafe ? safeAreaInsets.left : 0;

    return (
        <LinearGradient
            colors={[colors.primary, colors.background]}
            style={[styles.container, { paddingTop, paddingBottom, paddingRight, paddingLeft }]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
        >
            <StatusBar barStyle={colors.BAR_STYLE} />
            {children}
        </LinearGradient>
    )
}

export default LinearView

const styles = StyleSheet.create({
    container: {
        flex: 1,
    }
})
