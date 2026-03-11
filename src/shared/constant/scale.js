import { Dimensions, PixelRatio } from 'react-native';

const { width, height } = Dimensions.get('window');
const BASE_WIDTH = 375;
const BASE_HEIGHT = 815;

// Scale function for width
const s = (size) => {
    const scaleWidth = width / BASE_WIDTH;
    const newSize = size * scaleWidth;
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

// Vertical scale function for height
const vs = (size) => {
    const scaleHeight = height / BASE_HEIGHT;
    const newSize = size * scaleHeight;
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

// Font scale function - uses smaller scale for better readability
const fs = (size) => {
    const scaleWidth = width / BASE_WIDTH;
    const scaleHeight = height / BASE_HEIGHT;
    const scale = Math.min(scaleWidth, scaleHeight);
    const newSize = size * scale;
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

export { s, vs, fs };
