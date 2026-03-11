import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import { Images, s, vs, fs, Fonts } from '../../shared/constant';
import MainView from '../../shared/components/layout/MainView';
import { useTheme } from '../../shared/context/ThemeContext';
import Button from '../../shared/components/common/Button';

const { width, height } = Dimensions.get('window');

const WelcomeScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);

  return (
    <MainView bottomSafe>
      <View style={styles.container}>
        {/* Background Image - Absolute Position */}
        <View style={styles.imageContainer}>
          <Image
            source={Images.welcome}
            style={styles.backgroundImage}
            resizeMode="contain"
          />
        </View>

        {/* Content Overlay */}
        <View style={styles.contentOverlay}>
          <View style={styles.topSection}>
            <Text style={styles.titleSmart}>SMART</Text>
            <Image source={Images.construction} style={styles.constructionImage} resizeMode="contain" />

            <Text style={styles.subtitle}>
              Buy Materials, Construction Planner,{'\n'}
              Rental Equipment & Service Providers{'\n'}
              <Text style={styles.subtitleBold}>All in One App</Text>
            </Text>
          </View>

          {/* Button */}
          <Button
            title="Get Started"
            onPress={() => navigation.navigate('Login')}
            style={styles.button}
          />

        </View>
      </View>
    </MainView>
  );
};

const getStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  imageContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '65.8%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  contentOverlay: {
    flex: 1,
  },
  topSection: {
    width: '100%',
    alignItems: 'center',
    marginTop: vs(100),
    paddingHorizontal: s(20),
    // marginBottom: vs(12),

  },
  constructionImage: {
    width: s(260),
    height: vs(20),
    marginBottom: vs(20),
  },
  titleSmart: {
    fontSize: fs(64),
    fontFamily: Fonts.MontserratSemiBold,
    color: colors.textPrimary,
    textAlign: 'center',
    lineHeight: vs(76),
  },
  titleConstruction: {
    fontSize: fs(28),
    fontFamily: Fonts.PoppinsBold,
    color: colors.primary,
    textAlign: 'center',
    // marginBottom: vs(16),
  },
  subtitle: {
    fontSize: fs(16),
    fontFamily: Fonts.PoppinsRegular,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  subtitleBold: {
    fontFamily: Fonts.PoppinsBold,
  },
  button: {
    position: 'absolute',
    width: s(159),
    height: vs(46),
    left: width / 2 - s(159) / 2,
    top: height / 2 - vs(20) / 2 - vs(4),
    zIndex: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: fs(18),
    fontFamily: Fonts.PoppinsSemiBold,
    fontWeight: '600',
    textAlign: 'center',
  },
  
});

export default WelcomeScreen;
