import { StatusBar, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';

const MainView = ({ children, topSafe = false, bottomSafe = false, rightSafe = true, leftSafe = true, backgroundColor }) => {
    const safeAreaInsets = useSafeAreaInsets();
    const { colors } = useTheme();
    const styles = getStyles(colors);

    const paddingTop = topSafe ? safeAreaInsets.top : 0;
    const paddingBottom = bottomSafe ? safeAreaInsets.bottom : 0;
    const paddingRight = rightSafe ? safeAreaInsets.right : 0;
    const paddingLeft = leftSafe ? safeAreaInsets.left : 0;

    const bgColor = backgroundColor || colors.background;

    return (
        <View style={[styles.container, { paddingTop, paddingBottom, paddingRight, paddingLeft, backgroundColor: bgColor }]}>
            <StatusBar barStyle={colors.BAR_STYLE} translucent={topSafe ? false : true} backgroundColor={topSafe ? bgColor : 'transparent'} />
            {children}
        </View>
    )
}

export default MainView

const getStyles = (colors) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    }
})