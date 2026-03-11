import { useMemo } from "react";
import Animated, {
    Extrapolate,
    interpolate,
    useAnimatedStyle,
} from "react-native-reanimated";
import { BottomSheetBackdrop } from "@gorhom/bottom-sheet";

const CustomBackdrop = ({ animatedIndex, style, pressBehavior = 'close' }) => {
    // animated variables
    const containerAnimatedStyle = useAnimatedStyle(() => ({
        opacity: interpolate(
            animatedIndex.value,
            [0, 1],
            [0, 0.5],
            Extrapolate.CLAMP
        ),
    }));

    // styles
    const containerStyle = useMemo(
        () => [
            style,
            {
                backgroundColor: "#000",
                // Explicitly ensure it fills the screen if style doesn't
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
            },
            containerAnimatedStyle,
        ],
        [style, containerAnimatedStyle]
    );

    return <BottomSheetBackdrop
        animatedIndex={animatedIndex}
        style={containerStyle}
        appearsOnIndex={0}
        disappearsOnIndex={-1}
        pressBehavior={pressBehavior}
        opacity={0.2}
        enableTouchThrough={true}
    />
};

export default CustomBackdrop;