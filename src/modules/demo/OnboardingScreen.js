import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Image,
  TouchableOpacity,
  PanResponder,
  Animated,
} from 'react-native';
import { Images, s, vs, fs, Fonts } from '../../shared/constant';
import MainView from '../../shared/components/layout/MainView';
import { useTheme } from '../../shared/context/ThemeContext';

const { width, height } = Dimensions.get('window');

const slides = [
  {
    id: '1',
    image: Images.onboarding01,
    title: 'Quality Materials',
    subtitle:
      'We source only the highest-quality construction materials to ensure your projects are strong, durable, and built to last',
  },
  {
    id: '2',
    image: Images.onboarding02,
    title: 'Digital vendor Store front',
    subtitle:
      'Bring your business online with a fully-featured store designed to attract and engage buyers.',
  },
  {
    id: '3',
    image: Images.onboarding03,
    title: 'Verified & Trusted Professionals',
    subtitle:
      'Work with professionals who are verified, reliable, and committed to quality',
  },
];

const Slide = ({ item, panHandlers }) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);

  return (
    <View style={styles.slide}>
      <View style={styles.imageContainer} {...panHandlers}>
        <View style={styles.circularImageFrame}>
          <Image source={item.image} style={styles.image} resizeMode="cover" />
        </View>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.subtitle}>{item.subtitle}</Text>
      </View>
    </View>
  );
};

const Footer = ({ skip, goToNextSlide, styles }) => {
  return (
    <View style={styles.footer}>
      <View style={styles.buttonsContainer}>
        <TouchableOpacity onPress={skip}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={goToNextSlide} style={styles.btn}>
          <Text style={styles.btnText}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const OnboardingScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const scrollX = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(scrollX, {
      toValue: -currentSlideIndex * width,
      useNativeDriver: true,
      friction: 8,
      tension: 40,
    }).start();
  }, [currentSlideIndex]);

  const goToNextSlide = () => {
    if (currentSlideIndex === slides.length - 1) {
      navigation.navigate('Welcome');
      return;
    }
    setCurrentSlideIndex(prev => {
      const next = prev + 1;
      return next < slides.length ? next : prev;
    });
  };

  const goToPrevSlide = () => {
    setCurrentSlideIndex(prev => {
      const next = prev - 1;
      return next >= 0 ? next : prev;
    });
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderRelease: (evt, gestureState) => {
        if (gestureState.dx > 50) {
          goToPrevSlide();
        } else if (gestureState.dx < -50) {
          goToNextSlide();
        }
      },
    }),
  ).current;

  const skip = () => {
    navigation.navigate('Welcome');
  };

  return (
    <MainView>
      <View style={{ height: height * 0.75 }}>
        <Animated.View
          style={{
            flexDirection: 'row',
            width: width * slides.length,
            transform: [{ translateX: scrollX }],
          }}
        >
          {slides.map((item, index) => (
            <Slide
              key={item.id}
              item={item}
              panHandlers={panResponder.panHandlers}
            />
          ))}
        </Animated.View>

        <View style={styles.indicatorContainer}>
          <View style={styles.indicatorWrapper}>
            {slides.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.indicator,
                  currentSlideIndex === index && styles.indicatorActive,
                ]}
              />
            ))}
          </View>
        </View>
      </View>
      <Footer skip={skip} goToNextSlide={goToNextSlide} styles={styles} />
    </MainView>
  );
};

const getStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  slide: {
    width,
    alignItems: 'center',
    paddingHorizontal: s(20),
  },
  imageContainer: {
    marginTop: vs(80),
    height: s(300),
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  circularImageFrame: {
    height: s(300),
    width: s(300),
    borderRadius: s(150),
    backgroundColor: '#FFFFFF', 
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    height: '100%',
    width: '100%',
    resizeMode: 'contain',
  },
  textContainer: {
    marginTop: vs(80), 
    alignItems: 'center',
    gap: vs(12),
    paddingHorizontal: s(20),
  },
  title: {
    fontSize: fs(27),
    fontFamily: Fonts.PoppinsBold,
    color: colors.textPrimary,
    textAlign: 'center',
    lineHeight: vs(29),
  },
  subtitle: {
    fontSize: (16),
    fontFamily: Fonts.PoppinsRegular,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: vs(18),
  },
  indicatorContainer: {
    position: 'absolute',
    top: vs(420),
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  indicatorWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: s(7.69),
    width: s(57.69),
    height: s(8.65),
  },
  indicator: {
    height: s(8.65),
    width: s(8.65),
    backgroundColor: colors.gray100,
    borderRadius: s(4.325),
  },
  indicatorActive: {
    backgroundColor: colors.primary,
  },
  footer: {
    height: height * 0.25,
    justifyContent: 'flex-end',
    paddingHorizontal: s(20),
    paddingBottom: vs(40),
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  skipText: {
    color: colors.textSecondary,
    fontSize: fs(15.38),
    fontFamily: Fonts.PoppinsRegular,
    fontWeight: '400',
    lineHeight: vs(19),
  },
  btn: {
    paddingVertical: vs(6),
    paddingHorizontal: s(24),
    borderRadius: s(15),
    backgroundColor: colors.primary,
    shadowColor: colors.shadow,
    shadowOffset: {
      width: s(1.92),
      height: vs(3.85),
    },
    shadowOpacity: 0.25,
    shadowRadius: s(7.02),
    elevation: 5,
  },
  btnText: {
    fontFamily: Fonts.PoppinsSemiBold,
    fontSize: fs(17.31),
    lineHeight: vs(21),
    color: '#FFFFFF',
  },
});

export default OnboardingScreen;