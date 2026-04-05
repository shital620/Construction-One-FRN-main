import React, { useMemo } from 'react'
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native'

import Ionicons from '@react-native-vector-icons/ionicons'
import { useTheme } from '../../shared/context/ThemeContext'
import { Fonts, s, vs, fs } from '../../shared/constant'
import { dummyImage } from '../../shared/constant/images'
import MainView from '../../shared/components/layout/MainView'


const AboutUs = () => {
 const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors])

  // Services offered data
  const servicesOffered = [
    'Architectural Planning & Design',
    '2D Floor Plans & Layouts',
    '3D Visualizations & Elevations',
    'Residential & Commercial Projects',
    'Renovation & Space Optimization',
    'Site Coordination & Design Consultation',
  ]

  return (
 
    <ScrollView 
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
     

      {/* About Content */}
      <View style={styles.aboutCard}>
        <Text style={styles.sectionTitle}>About Us</Text>
        <Text style={styles.description}>
          Hello, I'm Rohani Mehta, an Architect at Arka Design Studio with experience in 
          delivering thoughtful, functional, and visually appealing architectural solutions.
        </Text>
        
        <Text style={styles.description}>
          I specialize in residential and commercial design, offering end-to-end architectural 
          services—from concept planning to detailed drawings—while ensuring compliance with 
          local building standards.
        </Text>
        
        <Text style={styles.description}>
          My focus is on creating spaces that balance aesthetics, practicality, and sustainability, 
          tailored to each client's needs and budget.
        </Text>
      </View>

      {/* Services Offered */}
      <View style={styles.servicesCard}>
        <Text style={styles.sectionTitle}>Service Offered</Text>
        
        {servicesOffered.map((service, index) => (
          <View key={index} style={styles.serviceItem}>
            <View style={styles.bulletPoint} />
            <Text style={styles.serviceText}>{service}</Text>
          </View>
        ))}
      </View>

      {/* Philosophy Section */}
      <View style={styles.philosophyCard}>
        <Text style={styles.philosophyText}>
          I believe in clear communication, timely delivery, and
        </Text>
      </View>

      {/* Bottom spacing for button */}
      <View style={{ height: vs(20) }} />
    </ScrollView>

  )
}

export default AboutUs

const getStyles = (colors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },

    profileSection: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.background,
      marginHorizontal: s(16),
      marginTop: vs(16),
      padding: s(16),
      borderRadius: s(16),
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 4,
      elevation: 2,
    },

    profileImage: {
      width: s(70),
      height: s(70),
      borderRadius: s(35),
      marginRight: s(16),
    },

    profileInfo: {
      flex: 1,
    },

    profileName: {
      fontSize: fs(18),
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
      marginBottom: vs(4),
    },

    profileTitle: {
      fontSize: fs(13),
      color: colors.textSecondary,
      marginBottom: vs(8),
    },

    experienceBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.primary + '15',
      paddingHorizontal: s(10),
      paddingVertical: vs(4),
      borderRadius: s(20),
      alignSelf: 'flex-start',
    },

    experienceText: {
      fontSize: fs(11),
      color: colors.primary,
      marginLeft: 4,
      fontFamily: Fonts.InterMedium,
    },

    aboutCard: {
      backgroundColor: colors.background,
      marginHorizontal: s(16),
      marginTop: vs(16),
      padding: s(16),
      borderRadius: s(16),
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 4,
      elevation: 2,
    },

    servicesCard: {
      backgroundColor: colors.background,
      marginHorizontal: s(16),
      marginTop: vs(16),
      padding: s(16),
      borderRadius: s(16),
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 4,
      elevation: 2,
    },

    philosophyCard: {
      backgroundColor: colors.primary + '10',
      marginHorizontal: s(16),
      marginTop: vs(16),
      padding: s(16),
      borderRadius: s(16),
      borderLeftWidth: 4,
      borderLeftColor: colors.primary,
      marginBottom: vs(60),

    },

    sectionTitle: {
      fontSize: fs(16),
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
      marginBottom: vs(12),
    },

    description: {
      fontSize: fs(13),
      color: colors.textSecondary,
      lineHeight: 20,
      marginBottom: vs(12),
      fontFamily: Fonts.InterRegular,
    },

    serviceItem: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: vs(10),
    },

    bulletPoint: {
      width: 6,
      height: 6,
      borderRadius: 3,
      backgroundColor: colors.primary,
      marginRight: s(10),
    },

    serviceText: {
      fontSize: fs(13),
      color: colors.textPrimary,
      flex: 1,
      fontFamily: Fonts.InterRegular,

    },

    philosophyText: {
      fontSize: fs(14),
      color: colors.textPrimary,
      fontFamily: Fonts.InterRegular,
      lineHeight: 22,
      // fontStyle: 'italic',
    },
  })