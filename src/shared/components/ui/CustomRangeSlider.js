import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, runOnJS } from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { s, vs } from '../../constant';

const HANDLE_WIDTH = s(20);

const CustomRangeSlider = ({ min, max, onValueChange, colors }) => {
    const [sliderWidth, setSliderWidth] = useState(0);
    const translateX = useSharedValue(0); // Thumb position
    const contextX = useSharedValue(0);

    // Initialize positions once we know the width
    const onLayout = (event) => {
        const { width } = event.nativeEvent.layout;
        if (width !== sliderWidth) {
            setSliderWidth(width);
            // Default to center (50%)
            translateX.value = (width - HANDLE_WIDTH) / 2;
        }
    };

    const updateValue = (x) => {
        const totalWidth = sliderWidth - HANDLE_WIDTH;
        if (totalWidth <= 0) return;

        const value = Math.round((x / totalWidth) * (max - min) + min);
        // Range is [min, value] -> assuming start is 0/min
        // The user wanted "one pointer... in center... min and max gesture".
        // Current implementation is single pointer controlling value.
        // It returns [0, value] based on previous FilterSheet usage.
        onValueChange([0, value]);
    };

    const gesture = Gesture.Pan()
        .onStart(() => {
            contextX.value = translateX.value;
        })
        .onUpdate((event) => {
            let nextX = contextX.value + event.translationX;
            if (nextX < 0) nextX = 0;
            if (nextX > sliderWidth - HANDLE_WIDTH) nextX = sliderWidth - HANDLE_WIDTH;
            translateX.value = nextX;
            runOnJS(updateValue)(translateX.value);
        });

    const thumbStyle = useAnimatedStyle(() => ({
        transform: [{ translateX: translateX.value }],
    }));

    const activeTrackStyle = useAnimatedStyle(() => ({
        width: translateX.value + HANDLE_WIDTH / 2,
    }));

    const styles = StyleSheet.create({
        sliderContainer: {
            height: vs(20), 
            justifyContent: 'center',
            position: 'relative',
        },
        sliderTrack: {
            height: vs(5),
            borderRadius: s(4),
            width: '100%',
            position: 'absolute',
            top: '50%',
            marginTop: -vs(2.5), // Center vertically
            backgroundColor: colors.border,
        },
        sliderFill: {
            height: '100%',
            borderRadius: s(4),
            position: 'absolute',
            backgroundColor: colors.darkBlue,
        },
        sliderThumb: {
            position: 'absolute',
            top: '50%',
            marginTop: -s(10), // Center vertically (height/2)
            width: s(20),
            height: s(20),
            borderRadius: s(10),
            borderWidth: 3,
            borderColor: colors.darkBlue,
            backgroundColor: '#fff',
            shadowColor: "#000",
            shadowOffset: {
                width: 0,
                height: 2,
            },
            shadowOpacity: 0.25,
            shadowRadius: 3.84,
            elevation: 5,
            zIndex: 10,
        },
    });

    // If sliderWidth is 0, we can't render correctly yet
    if (sliderWidth === 0) {
        return <View style={styles.sliderContainer} onLayout={onLayout} />;
    }

    return (
        <View style={styles.sliderContainer}>
            <View style={styles.sliderTrack}>
                <Animated.View style={[styles.sliderFill, activeTrackStyle]} />
            </View>

            <GestureDetector gesture={gesture}>
                <Animated.View style={[styles.sliderThumb, thumbStyle]} />
            </GestureDetector>
        </View>
    );
};

export default CustomRangeSlider;
