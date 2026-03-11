import React, { useMemo, useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Image,
  ScrollView,
} from 'react-native'

import MainView from '../../shared/components/layout/MainView'
import CustomHeader from '../../shared/components/layout/CustomHeader'

import { useTheme } from '../../shared/context/ThemeContext'
import { Fonts, s, vs, fs } from '../../shared/constant'
import { dummyImage,Icon } from '../../shared/constant/images'

import SideCategoryTab from '../../shared/components/ServiceProvider/Category/SideCategoryTab'
import SectionHeader from '../../shared/components/ServiceProvider/Category/SectionHeader'
import ExploreCarts from '../../shared/components/ServiceProvider/Category/ExploreCarts'
import  RowCallCarts from '../../shared/components/ServiceProvider/Category/RowCallCarts'
import  ServiceCarts from '../../shared/components/ServiceProvider/Home/ServiceCarts'
import { Search } from 'lucide-react-native';




const ServicesScreen = ({ navigation }) => {
  const { colors } = useTheme()
  const styles = useMemo(() => getStyles(colors), [colors])

  const [activeTab, setActiveTab] = useState('Services')
  const [activeCategory, setActiveCategory] = useState('1')

  const categories = [
    { id: '1', name: 'For You', icon: Icon.card },
    { id: '2', name: 'Architecture', icon: Icon.architecture },
    { id: '3', name: 'Engineer', icon: Icon.engineer },
    { id: '4', name: 'Builder', icon: Icon.builder },
    { id: '5', name: 'Contractor', icon: Icon.contractor },
    { id: '6', name: 'Lab Testing', icon: Icon.lab },
  ]

  const servicesData = [
    { id: '1', title: 'Architecture & Service', image: dummyImage.similarstore1 },
    { id: '2', title: 'Architecture & Service', image: dummyImage.similarstore2 },
  ]


const allData = [
  // ===== SERVICES =====
  { id: '1', type: 'Services', category: '1', title: 'Electrical Service', image: dummyImage.similarstore1, providers: 149 },
  { id: '2', type: 'Services', category: '2', title: 'Flooring & Tiles', image: dummyImage.similarstore2, providers: 150 },
  { id: '3', type: 'Services', category: '3', title: 'Architecture Planning', image: dummyImage.similarstore1, providers: 142 },
  { id: '4', type: 'Services', category: '4', title: 'Interior Design', image: dummyImage.similarstore2, providers: 130 },
  { id: '5', type: 'Services', category: '5', title: 'Home Renovation', image: dummyImage.similarstore1, providers: 120 },
  { id: '6', type: 'Services', category: '6', title: 'Lab Testing', image: dummyImage.similarstore2, providers: 95 },
  { id: '7', type: 'Services', category: '1', title: 'Plumbing Service', image: dummyImage.similarstore1, providers: 110 },
  { id: '8', type: 'Services', category: '2', title: 'Roof Repair', image: dummyImage.similarstore2, providers: 80 },
  { id: '9', type: 'Services', category: '3', title: 'Painting Work', image: dummyImage.similarstore1, providers: 200 },
  { id: '10', type: 'Services', category: '4', title: 'Modular Kitchen', image: dummyImage.similarstore2, providers: 75 },
  { id: '11', type: 'Services', category: '5', title: 'False Ceiling', image: dummyImage.similarstore1, providers: 60 },
  { id: '12', type: 'Services', category: '6', title: 'Waterproofing', image: dummyImage.similarstore2, providers: 55 },

  // ===== CONTRACTORS =====
  { id: '13', type: 'Contractors', category: '1', title: 'Civil Contractor', image: dummyImage.similarstore1, providers: 88 },
  { id: '14', type: 'Contractors', category: '2', title: 'Building Contractor', image: dummyImage.similarstore2, providers: 70 },
  { id: '15', type: 'Contractors', category: '3', title: 'Residential Contractor', image: dummyImage.similarstore1, providers: 65 },
  { id: '16', type: 'Contractors', category: '4', title: 'Commercial Contractor', image: dummyImage.similarstore2, providers: 50 },
  { id: '17', type: 'Contractors', category: '5', title: 'Flooring Contractor', image: dummyImage.similarstore1, providers: 40 },
  { id: '18', type: 'Contractors', category: '6', title: 'Renovation Contractor', image: dummyImage.similarstore2, providers: 55 },
  { id: '19', type: 'Contractors', category: '1', title: 'Electrical Contractor', image: dummyImage.similarstore1, providers: 90 },
  { id: '20', type: 'Contractors', category: '2', title: 'Structural Engineer', image: dummyImage.similarstore2, providers: 77 },
  { id: '21', type: 'Contractors', category: '3', title: 'Site Supervisor', image: dummyImage.similarstore1, providers: 60 },
  { id: '22', type: 'Contractors', category: '4', title: 'Interior Contractor', image: dummyImage.similarstore2, providers: 45 },
  { id: '23', type: 'Contractors', category: '5', title: 'Landscape Contractor', image: dummyImage.similarstore1, providers: 39 },
  { id: '24', type: 'Contractors', category: '6', title: 'Repair Specialist', image: dummyImage.similarstore2, providers: 52 },

  // ===== BIG FIRMS =====
  { id: '25', type: 'Big Firms', category: '1', title: 'ABC Construction Ltd', image: dummyImage.similarstore1, providers: 300 },
  { id: '26', type: 'Big Firms', category: '2', title: 'Modern Infra Pvt Ltd', image: dummyImage.similarstore2, providers: 250 },
  { id: '27', type: 'Big Firms', category: '3', title: 'Urban Designers', image: dummyImage.similarstore1, providers: 180 },
  { id: '28', type: 'Big Firms', category: '4', title: 'Skyline Builders', image: dummyImage.similarstore2, providers: 210 },
  { id: '29', type: 'Big Firms', category: '5', title: 'Prime Structures', image: dummyImage.similarstore1, providers: 195 },
  { id: '30', type: 'Big Firms', category: '6', title: 'Elite Engineering', image: dummyImage.similarstore2, providers: 170 },
  { id: '31', type: 'Big Firms', category: '1', title: 'Royal Contractors', image: dummyImage.similarstore1, providers: 155 },
  { id: '32', type: 'Big Firms', category: '2', title: 'National Developers', image: dummyImage.similarstore2, providers: 260 },
  { id: '33', type: 'Big Firms', category: '3', title: 'Vision Architects', image: dummyImage.similarstore1, providers: 145 },
  { id: '34', type: 'Big Firms', category: '4', title: 'City Infra Group', image: dummyImage.similarstore2, providers: 175 },
  { id: '35', type: 'Big Firms', category: '5', title: 'Metro Construction', image: dummyImage.similarstore1, providers: 200 },
  { id: '36', type: 'Big Firms', category: '6', title: 'BuildTech India', image: dummyImage.similarstore2, providers: 140 },

  // ===== EXTRA MIXED (to reach 50) =====
  { id: '37', type: 'Services', category: '2', title: 'Granite Installation', image: dummyImage.similarstore1, providers: 66 },
  { id: '38', type: 'Services', category: '3', title: 'Wood Work', image: dummyImage.similarstore2, providers: 88 },
  { id: '39', type: 'Services', category: '4', title: 'Glass Fitting', image: dummyImage.similarstore1, providers: 44 },
  { id: '40', type: 'Services', category: '5', title: 'Door Installation', image: dummyImage.similarstore2, providers: 39 },
  { id: '41', type: 'Contractors', category: '3', title: 'Bridge Contractor', image: dummyImage.similarstore1, providers: 70 },
  { id: '42', type: 'Contractors', category: '4', title: 'Road Contractor', image: dummyImage.similarstore2, providers: 85 },
  { id: '43', type: 'Contractors', category: '2', title: 'Steel Contractor', image: dummyImage.similarstore1, providers: 62 },
  { id: '44', type: 'Big Firms', category: '3', title: 'Mega Builders', image: dummyImage.similarstore2, providers: 310 },
  { id: '45', type: 'Big Firms', category: '5', title: 'Titan Infra', image: dummyImage.similarstore1, providers: 280 },
  { id: '46', type: 'Big Firms', category: '6', title: 'Future Constructions', image: dummyImage.similarstore2, providers: 225 },
  { id: '47', type: 'Services', category: '1', title: 'AC Repair', image: dummyImage.similarstore1, providers: 98 },
  { id: '48', type: 'Services', category: '2', title: 'CCTV Installation', image: dummyImage.similarstore2, providers: 87 },
  { id: '49', type: 'Services', category: '4', title: 'Wall Decoration', image: dummyImage.similarstore1, providers: 54 },
  { id: '50', type: 'Contractors', category: '1', title: 'Villa Contractor', image: dummyImage.similarstore2, providers: 73 },
]

const filteredData = useMemo(() => {
  return allData.filter(
    item =>
      item.type === activeTab &&
      item.category === activeCategory
  )
}, [activeTab, activeCategory])

const categoryFilteredData = useMemo(() => {
  return allData.filter(
    item => item.category === activeCategory
  )
}, [activeCategory])
 

  const renderAllServiceItem = (_, index) => (
    <View key={index} style={styles.allServiceCard}>
      <Image source={dummyImage.person1} style={styles.profileImg} />
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>Vivek Sharma</Text>
        <Text style={styles.exp}>6+ years experience</Text>
        <Text style={styles.rating}>⭐ 4.8</Text>
      </View>
      <TouchableOpacity style={styles.callBtn}>
        <Text style={styles.callText}>Call Now</Text>
      </TouchableOpacity>
    </View>
  )

  return (
    <MainView topSafe bottomSafe>

      {/* Custom Header */}
      <CustomHeader
  title={activeTab}
  showBack
  RightIconComponent={
    <Search size={24} color={colors.textPrimary} />
  }
  onRightPress={() => navigation.navigate('SearchScreen')}
/>

      <View style={styles.content}>

        {/* LEFT SIDEBAR */}
        <SideCategoryTab
          data={categories}
          activeId={activeCategory}
          onSelect={setActiveCategory}
        />

        {/* RIGHT CONTENT */}
        <ScrollView
          style={styles.rightContent}
          showsVerticalScrollIndicator={false}
        >

          {/* Tabs */}
          <View style={styles.tabRow}>
            {['Services', 'Contractors', 'Big Firms'].map((tab) => {
              const isActive = activeTab === tab
              return (
                <TouchableOpacity
                  key={tab}
                  style={[
                    styles.tabBtn,
                    isActive && styles.activeTab,
                  ]}
                  onPress={() => setActiveTab(tab)}
                >
                  <Text
                    style={[
                      styles.tabText,
                      isActive && { color: colors.primary },
                    ]}
                  >
                    {tab}
                  </Text>
                </TouchableOpacity>
              )
            })}
          </View>
           
           {activeTab === 'Services' && (
  <ServiceCarts data={categoryFilteredData} />
)}
      {activeTab !== 'Services' && (
  <>
    <SectionHeader 
      title="Popular Services" 
      onPress={() => navigation.navigate('ServicesScreen')} 
    />
    <ExploreCarts data={filteredData} />

    <SectionHeader 
      title="Mostly Viewed" 
      onPress={() => navigation.navigate('ServicesScreen')} 
    />
    <ExploreCarts data={filteredData} />

    <SectionHeader 
      title="All Services" 
      onPress={() => navigation.navigate('ServicesScreen')} 
    />

    <RowCallCarts
      image={dummyImage.person1}
      name="Vivek Sharma"
      experience="6+ years experience"
      rating="4.8"
      onCallPress={() => console.log('Call')}
    />

    <RowCallCarts
      image={dummyImage.person1}
      name="Vivek Sharma"
      experience="6+ years experience"
      rating="4.8"
      onCallPress={() => console.log('Call')}
    />
  </>
)}

        </ScrollView>
      </View>
    </MainView>
  )
}

export default ServicesScreen
const getStyles = (colors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },

    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: s(16),
      paddingVertical: vs(12),
    },

    headerTitle: {
      fontSize: fs(18),
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
    },

    content: {
      flex: 1,
      flexDirection: 'row',
    },

    sidebar: {
      width: s(95),
      backgroundColor: colors.surface,
      paddingTop: vs(10),
    },

    categoryItem: {
      alignItems: 'center',
      paddingVertical: vs(10),
    },

    activeCategory: {
      borderLeftWidth: 3,
      borderLeftColor: colors.primary,
      backgroundColor: colors.background,
    },

    categoryIcon: {
      width: s(55),
      height: s(55),
      borderRadius: s(30),
      backgroundColor: colors.background,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: vs(5),
    },

    categoryImg: {
      width: s(24),
      height: s(24),
      resizeMode: 'contain',
    },

    categoryText: {
      fontSize: fs(11),
      fontFamily: Fonts.InterMedium,
      textAlign: 'center',
      color: colors.textPrimary,
    },

    rightContent: {
      flex: 1,
      paddingHorizontal: s(12),
    },

    tabRow: {
      flexDirection: 'row',
      marginBottom: vs(12),
    },

    tabBtn: {
      paddingHorizontal: s(12),
      paddingVertical: vs(6),
      borderRadius: s(20),
      backgroundColor: colors.surface,
      marginRight: s(8),
    },

    activeTab: {
      borderWidth: 1,
      borderColor: colors.primary,
    },

    tabText: {
      fontSize: fs(12),
      fontFamily: Fonts.InterMedium,
      color: colors.textSecondary,
    },

    serviceCard: {
      width: s(150),
      backgroundColor: colors.surface,
      borderRadius: s(12),
      padding: s(8),
      marginRight: s(10),
    },

    cardImage: {
      width: '100%',
      height: vs(80),
      borderRadius: s(8),
    },

    cardTitle: {
      fontSize: fs(12),
      fontFamily: Fonts.InterSemiBold,
      marginTop: vs(6),
      color: colors.textPrimary,
    },

    cardSub: {
      fontSize: fs(10),
      color: colors.textSecondary,
    },

    exploreBtn: {
      backgroundColor: colors.primary,
      paddingVertical: vs(4),
      borderRadius: s(6),
      alignItems: 'center',
      marginTop: vs(6),
    },

    exploreText: {
      color: colors.white,
      fontSize: fs(10),
    },

    allServiceCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.surface,
      padding: s(10),
      borderRadius: s(12),
      marginBottom: vs(10),
    },

    profileImg: {
      width: s(45),
      height: s(45),
      borderRadius: s(25),
      marginRight: s(10),
    },

    name: {
      fontFamily: Fonts.InterSemiBold,
      fontSize: fs(13),
      color: colors.textPrimary,
    },

    exp: {
      fontSize: fs(11),
      color: colors.textSecondary,
    },

    rating: {
      fontSize: fs(11),
      color:colors.primary,
    },

    callBtn: {
      backgroundColor: colors.primary,
      paddingHorizontal: s(10),
      paddingVertical: vs(5),
      borderRadius: s(6),
    },

    callText: {
      color: colors.white,
      fontSize: fs(10),
    },
  })


