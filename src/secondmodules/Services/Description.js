import React, { useMemo, useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  FlatList,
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
  const { colors } = useTheme()
  const styles = useMemo(() => getStyles(colors), [colors])

  const [activeTab, setActiveTab] = useState('Services')

  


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

          <TouchableOpacity style={styles.shareBtn}>
            <Ionicons name="share-social-outline" size={20} color={colors.textPrimary}  />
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
            📍 S02, Crest Tower, Andheri West, Mumbai
          </Text>

          <Text style={styles.time}>
            🕒 Mon – Sat | 10:00 AM - 6:00 PM
          </Text>

          {/* ACTION ICONS */}
            <View style={styles.iconRow}>
              <TouchableOpacity style={styles.iconCircle}>
                <Image source={Icon.CHAT} style={[styles.iconImage, ]} resizeMode="contain" />
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.iconCircle}>
                <Image source={Icon.CALL} style={[styles.iconImage, ]} resizeMode="contain" />
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.iconCircle}>
                <Image source={Icon.SHARE} style={[styles.iconImage, ]} resizeMode="contain" />
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.iconCircle}>
                <Image source={Icon.HEART} style={[styles.iconImage, ]} resizeMode="contain" />
              </TouchableOpacity>
            </View>

          {/* TABS */}
          <View style={styles.tabRow}>
            {['Services', 'Package', 'Gallery', 'Portfolio', 'Reviews','About Us'].map(tab => (
              <TouchableOpacity
                key={tab}
                onPress={() => setActiveTab(tab)}
              >
                <Text
                  style={[
                    styles.tabText,
                    activeTab === tab && styles.activeTab,
                  ]}
                >
                  {tab}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        


          {activeTab === 'Services' && (
          <ServicesCartsDel/>
        )}

        {/* Package LIST */}
        {activeTab === 'Package' && (
         <Package/>
        )}

      
       {/* Gallery LIST */}
        {activeTab === 'Gallery' && (
         <Gallery/>
        )}

        {/* Portfolio LIST */}
        {activeTab === 'Portfolio' && (
        <FlatList
  data={portfolioData}
  horizontal
  showsHorizontalScrollIndicator={false}
  keyExtractor={(item) => item.id}
  contentContainerStyle={{ paddingHorizontal: s(16) }}
  renderItem={({ item }) => (
    <Portfolio
      image={item.image}
      title={item.title}
      subtitle={item.subtitle}
      status={item.status}
    />
  )}
/>
        )}

         {/* Gallery LIST */}
        {activeTab === 'Reviews' && (
         <Reviews/>
        )}


      

// Then in your tab section, add the About Us case:
{activeTab === 'About Us' && (
  <AboutUs />
)}

      </ScrollView>

      {/* FIXED BOTTOM BUTTON */}
      <TouchableOpacity style={styles.bottomBtn}onPress={() => navigation.navigate('BookingFlow')}>
        <Text style={styles.bottomText}>Book appointment</Text>
      </TouchableOpacity>
      <View style={{padding:30}}></View>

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
      borderBottomLeftRadius: s(20),
      borderBottomRightRadius: s(20),
    },

    backBtn: {
      position: 'absolute',
      top: vs(20),
      left: s(15),
      backgroundColor:colors.background,
      padding: s(8),
      borderRadius: s(20),
    },

    shareBtn: {
      position: 'absolute',
      top: vs(20),
      right: s(15),
      backgroundColor:colors.background,
      padding: s(8),
      borderRadius: s(20),
    },

  ratingBadge: {
  position: 'absolute',
  bottom: vs(10),
  left: s(100), 
  backgroundColor: colors.primary,
  paddingHorizontal: s(12),
  paddingVertical: vs(4),
  borderRadius: s(15),
  zIndex:1
},

ratingText: {
  color: colors.backgroundColor,
  fontSize: fs(14),
  fontFamily: Fonts.InterMedium, // Optional: add font
},

    infoCard: {
      backgroundColor:colors.background,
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
      fontFamily: Fonts.InterMediumr,
    },

    location: {
      fontSize: fs(12),
      marginTop: vs(8),
      color: colors.textSecondary,
      fontFamily: Fonts.InterMediumr,
    },

    time: {
      fontSize: fs(12),
      marginTop: vs(4),
      color: colors.textSecondary,
      fontFamily: Fonts.InterMediumr,
    },

    iconRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: vs(14),
    },

    iconCircle: {
      width: s(45),
      height: s(45),
      borderRadius: s(25),
      backgroundColor: colors.background,
      justifyContent: 'center',
      alignItems: 'center',
    },

    tabRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: vs(16),
      borderBottomWidth: 1,
      borderColor: colors.background,
      paddingBottom: vs(6),
    },

    tabText: {
      fontSize: fs(12),
      color: colors.textSecondary,
    },

    activeTab: {
      color: colors.primary,
      fontFamily: Fonts.InterSemiBold,
    },

    serviceCard: {
      flexDirection: 'row',
      backgroundColor: colors.background,
      borderRadius: s(12),
      padding: s(10),
      marginBottom: vs(12),
      elevation: 2,
    },

    serviceTitle: {
      fontSize: fs(13),
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
    },

    serviceSub: {
      fontSize: fs(11),
      color: colors.textSecondary,
      marginTop: 2,
    },

    viewDetails: {
      color: colors.primary,
      marginTop: vs(6),
      fontSize: fs(11),
    },

    serviceImage: {
      width: s(90),
      height: vs(70),
      borderRadius: s(8),
    },

    addBtn: {
      backgroundColor: colors.primary,
      paddingVertical: vs(4),
      borderRadius: s(6),
      alignItems: 'center',
      marginTop: vs(6),
    },

    bottomBtn: {
      position: 'absolute',
      bottom: vs(20),
      left: s(20),
      right: s(20),
      backgroundColor:colors.primary,
      paddingVertical: vs(12),
      borderRadius: s(25),
      alignItems: 'center',
    },

    bottomText: {
      color: colors.background,
      fontSize: fs(14),
      fontFamily: Fonts.InterSemiBold,
    },
     iconRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 10,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconImage: {
    width: 25,
    height: 25,
  }

  })