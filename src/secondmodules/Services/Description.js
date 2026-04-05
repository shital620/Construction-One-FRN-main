import React, { useMemo, useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  FlatList,
  Share
} from 'react-native'

import Ionicons from '@react-native-vector-icons/ionicons'
import MainView from '../../shared/components/layout/MainView'
import { useTheme } from '../../shared/context/ThemeContext'
import { Fonts, s, vs, fs } from '../../shared/constant'
import { dummyImage,Icon } from '../../shared/constant/images'
import ServicesCartsDel from '../../shared/components/ServiceProvider/Category/ServiceDetailCard'
import Package from '../../secondmodules/Services/Package'
import Gallery from '../../secondmodules/Services/Gallery'
import Portfolio from '../../secondmodules/Services/Portfolio'
import Reviews from '../../secondmodules/Services/Reviews'
import AboutUs from '../../secondmodules/Services/AboutUs'

const Description = ({ navigation }) => {
  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors])

  const [activeTab, setActiveTab] = useState('Services')
  
  // Tab data for FlatList
  const tabs = ['Services', 'Package', 'Gallery', 'Portfolio', 'Reviews', 'About Us']

  const portfolioData = [
    {
      id: '1',
      image: dummyImage.Description,
      title: 'Modern 2BHK Apartment',
      subtitle: 'Residential Interior',
      status: 'Completed',
    },
    {
      id: '2',
      image: dummyImage.Description,
      title: 'Modern 3BHK Apartment',
      subtitle: 'Residential Interior',
      status: 'Ongoing',
    },
    {
      id: '3',
      image: dummyImage.Description,
      title: 'Modern 2BHK Apartment',
      subtitle: 'Residential Interior',
      status: 'Completed',
    },
    {
      id: '4',
      image: dummyImage.Description,
      title: 'Modern 3BHK Apartment',
      subtitle: 'Residential Interior',
      status: 'Ongoing',
    },
  ]

  // Share function with more details
const onShare = async () => {
  try {
    const result = await Share.share({
      message: 'Check out Rohani Mehta - Architect at Arka Design Studio',
      title: 'Architect Profile',
      url: 'https://your-app.com/profile/rohani-mehta', // Optional: for iOS
    }, {
      // Android only:
      dialogTitle: 'Share Architect Profile',
      // iOS only:
      excludedActivityTypes: [
        'com.apple.UIKit.activity.PostToFacebook',
        'com.apple.UIKit.activity.PostToTwitter'
      ]
    });
    
    if (result.action === Share.sharedAction) {
      if (result.activityType) {
        // Shared with activity type
        alert(`Shared via ${result.activityType}`);
      } else {
        // Shared
        alert('Shared successfully!');
      }
    } else if (result.action === Share.dismissedAction) {
      // Dismissed
      console.log('Share dismissed');
    }
  } catch (error) {
    alert('Error sharing: ' + error.message);
  }
};

  const renderTabItem = ({ item }) => (
    <TouchableOpacity
      onPress={() => setActiveTab(item)}
      style={styles.tabButton}
    >
      <Text
        style={[
          styles.tabText,
          activeTab === item && styles.activeTab,
        ]}
      >
        {item}
      </Text>
    </TouchableOpacity>
  )

  return (
    <MainView>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* TOP IMAGE */}
        <View style={styles.imageWrapper}>
          <Image
            source={dummyImage.Description}
            style={styles.topImage}
          />

          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={20} color={colors.textPrimary} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.shareBtn} onPress={onShare}>
            <Ionicons name="share-social-outline" size={20} color={colors.textPrimary} />
          </TouchableOpacity>

          <View style={styles.ratingBadge}>
            <Text style={styles.ratingText}>⭐ 4.5 (1k+ reviews)</Text>
          </View>
        </View>

        {/* INFO CARD */}
        <View style={styles.infoCard}>
          <Text style={styles.name}>Rohani Mehta</Text>
          <Text style={styles.subtitle}>
            Work as architect at Arka Design Studio
          </Text>

          <Text style={styles.location}>
          <Image
            source={Icon.locationIcon}
            style={{ width: 12, height: 14 }}
          />
          {' '}502, Crest Tower, Andheri West, Mumbai – 400058
        </Text>

        <Text style={styles.time}>
          <Image
            source={Icon.time}
            style={{ width: 12, height: 12 }}
          />
          {' '}Mon – Sat | 10:00 AM – 6:00 PM
        </Text>

          {/* ACTION ICONS */}
          <View style={styles.iconRow}>
            <TouchableOpacity style={styles.iconCircle}>
              <Image source={Icon.CHAT} style={[styles.iconImage]} resizeMode="contain" />
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.iconCircle}>
              <Image source={Icon.CALL} style={[styles.iconImage]} resizeMode="contain" />
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.iconCircle}>
              <Image source={Icon.SHARE} style={[styles.iconImage]} resizeMode="contain" />
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.iconCircle}>
              <Image source={Icon.HEART} style={[styles.iconImage]} resizeMode="contain" />
            </TouchableOpacity>
          </View>

          {/* TABS - Using FlatList */}
          <View style={styles.tabRow}>
            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={tabs}
              keyExtractor={(item) => item}
              renderItem={renderTabItem}
              contentContainerStyle={styles.tabContentContainer}
            />
          </View>
        </View>

        {/* CONTENT BASED ON ACTIVE TAB */}
       {activeTab === 'Services' && (
  <View>
    <Text style={styles.heading}>Services </Text>
    <ServicesCartsDel />
  </View>
)}

        {activeTab === 'Package' && (
          <Package />
        )}

        {activeTab === 'Gallery' && (
          <Gallery />
        )}

       {activeTab === 'Portfolio' && (
  <View>
    <Text style={styles.heading}>Portfolio</Text>
    <FlatList
      data={portfolioData}
      horizontal
      showsHorizontalScrollIndicator={false}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.portfolioContainer}
      renderItem={({ item }) => (
        <Portfolio
          image={item.image}
          title={item.title}
          subtitle={item.subtitle}
          status={item.status}
        />
      )}
    />
  </View>
)}
         
        {activeTab === 'Reviews' && (
          <Reviews />
        )}

        {activeTab === 'About Us' && (
          <AboutUs />
        )}
      </ScrollView>

      {/* FIXED BOTTOM BUTTON */}
      <TouchableOpacity style={styles.bottomBtn} onPress={() => navigation.navigate('BookingFlow')}>
        <Text style={styles.bottomText}>Book appointment</Text>
      </TouchableOpacity>
    </MainView>
  )
}

export default Description

const getStyles = (colors) =>
  StyleSheet.create({
    imageWrapper: {
      position: 'relative',
    },
    topImage: {
      width: '100%',
      height: vs(220),
      // borderBottomLeftRadius: s(20),
      // borderBottomRightRadius: s(40),
    },
    backBtn: {
      position: 'absolute',
      top: vs(30),
      left: s(15),
      backgroundColor: colors.background,
      padding: s(8),
      borderRadius: s(20),
    },
    shareBtn: {
      position: 'absolute',
      top: vs(30),
      right: s(15),
      backgroundColor: colors.background,
      padding: s(8),
      borderRadius: s(20),
    },
    ratingBadge: {
      position: 'absolute',
      bottom: vs(10),
      left: s(110),
      backgroundColor: colors.primary,
      paddingHorizontal: s(12),
      paddingVertical: vs(4),
      borderRadius: s(15),
      zIndex: 1,
      // alignItems:'center'
    },
    ratingText: {
      color: colors.card,
      fontSize: fs(14),
      fontFamily: Fonts.InterMedium,
    },
    infoCard: {
      backgroundColor: colors.background,
      borderTopLeftRadius: s(40),
      borderTopRightRadius: s(40),
      marginTop: -s(20),
      padding: s(16),
    },
    name: {
      fontSize: fs(20),
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
    },
    subtitle: {
      fontSize: fs(14),
      color: colors.textSecondary,
      marginTop: vs(4),
      fontFamily: Fonts.InterRegular,
    },
    location: {
      fontSize: fs(12),
      marginTop: vs(1),
      color: colors.textSecondary,
      fontFamily: Fonts.PoppinsRegular,
    },
    time: {
      fontSize: fs(12),
      marginTop: vs(4),
      color: colors.textSecondary,
      fontFamily: Fonts.InterRegular,
    },
    iconRow: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      alignItems: 'center',
      paddingVertical: vs(10),
      marginTop: vs(14),
    },
    iconCircle: {
      width: 50,
      height: 50,
      borderRadius: 50,
      backgroundColor: colors.background,
      justifyContent: 'center',
      alignItems: 'center',
      borderColor: "#E0E4E7",
      borderWidth: 1
    },
    iconImage: {
      width: 30,
      height: 30,
    },
    tabRow: {
      marginTop: vs(16),
      borderBottomWidth: 1,
      borderColor: colors.border,
    },
    tabContentContainer: {
      paddingRight: s(16),
    },
    tabButton: {
      marginRight: s(20),
      paddingBottom: vs(10),
    },
    tabText: {
      fontSize: fs(12),
      color: colors.textSecondary,
      fontFamily: Fonts.InterSemiBold,
    },
    activeTab: {
      color: colors.primary,
      fontFamily: Fonts.InterSemiBold,
      borderBottomWidth: 2,
      borderColor: colors.primary,
      paddingBottom: vs(8),
    },
    portfolioContainer: {
      paddingHorizontal: s(16),
      paddingVertical: vs(10),
    },
    bottomBtn: {
      position: 'absolute',
      bottom: vs(20),
      left: s(20),
      right: s(20),
      backgroundColor: colors.primary,
      paddingVertical: vs(12),
      borderRadius: s(25),
      alignItems: 'center',
    },
    bottomText: {
      color: colors.background,
      fontSize: fs(14),
      fontFamily: Fonts.InterSemiBold,
    },
    heading: {
  fontSize: fs(18),
  fontFamily: Fonts.InterSemiBold,
  color: colors.textPrimary,
  marginHorizontal: s(16),
  marginTop: vs(5),
  marginBottom: vs(5),
}
  })