import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { Images, s, vs, fs, Fonts } from '../../../shared/constant';

const EmptyState = ({
  title = 'No items found',
  subtitle = 'Nothing to show here yet',
  image = Images.emptyImg
}) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);

  return (
    <View style={styles.container}>
      <Image source={image} style={styles.image} resizeMode="contain" />

      <Text style={styles.title}>{title}</Text>

      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
};

export default EmptyState;

const getStyles = (colors) =>
  StyleSheet.create({
    container: {
      // marginTop: vs(4÷÷÷0),
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: s(40),
      backgroundColor: colors.background,
    },
    image: {
      width: s(250),
      height: s(250),
      resizeMode: 'contain',
      // marginBottom: vs(20),
    },
    title: {
      fontSize: fs(18),
      fontFamily: Fonts.MontserratSemiBold,
      color: colors.text,
      marginBottom: vs(2),
      textAlign: 'center',
    },
    subtitle: {
      fontSize: fs(14),
      fontFamily: Fonts.InterRegular,
      color: colors.textSecondary || colors.border,
      textAlign: 'center',
      opacity: 0.8,
    },
  });
