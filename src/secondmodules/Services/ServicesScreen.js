import React, { useMemo, useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native'

import MainView from '../../shared/components/layout/MainView'
import CustomHeader from '../../shared/components/layout/CustomHeader'

import { useTheme } from '../../shared/context/ThemeContext'
import { Fonts, s, vs, fs } from '../../shared/constant'
import { dummyImage, Icon } from '../../shared/constant/images'

import SideCategoryTab from '../../shared/components/ServiceProvider/Category/SideCategoryTab'
import SectionHeader from '../../shared/components/ServiceProvider/Category/SectionHeader'
import ExploreCarts from '../../shared/components/ServiceProvider/Category/ExploreCarts'
import RowCallCarts from '../../shared/components/ServiceProvider/Category/RowCallCarts'
import ServiceCarts from '../../shared/components/ServiceProvider/Home/ServiceCarts'

import { Search } from 'lucide-react-native'

const ServicesScreen = ({ navigation }) => {

  const { colors } = useTheme()
  const styles = useMemo(() => getStyles(colors), [colors])

  const [activeTab, setActiveTab] = useState('Services')
  const [activeCategory, setActiveCategory] = useState('1')

  /* ================= Categories ================= */

  const categories = [
    { id: '1', name: 'For You', icon: Icon.card },
    { id: '2', name: 'Architecture', icon: Icon.architecture },
    { id: '3', name: 'Engineer', icon: Icon.engineer },
    { id: '4', name: 'Builder', icon: Icon.builder },
    { id: '5', name: 'Contractor', icon: Icon.contractor },
    { id: '6', name: 'Lab Testing', icon: Icon.lab },
  ]

  /* ================= Services Data ================= */

  const allData = [
    { id: '1', category: '1', title: 'Electrical Service', image: dummyImage.similarstore1, providers: 149 },
    { id: '1', category: '1', title: 'Electrical Service', image: dummyImage.similarstore1, providers: 149 },
    { id: '2', category: '2', title: 'Flooring & Tiles', image: dummyImage.similarstore2, providers: 150 },
    { id: '2', category: '2', title: 'Flooring & Tiles', image: dummyImage.similarstore2, providers: 150 },

    { id: '3', category: '3', title: 'Architecture Planning', image: dummyImage.similarstore1, providers: 142 },
    { id: '3', category: '3', title: 'Architecture Planning', image: dummyImage.similarstore1, providers: 142 },

    { id: '4', category: '4', title: 'Interior Design', image: dummyImage.similarstore2, providers: 130 },
    { id: '4', category: '4', title: 'Interior Design', image: dummyImage.similarstore2, providers: 130 },

    { id: '5', category: '5', title: 'Home Renovation', image: dummyImage.similarstore1, providers: 120 },
    { id: '5', category: '5', title: 'Home Renovation', image: dummyImage.similarstore1, providers: 120 },

    { id: '6', category: '6', title: 'Lab Testing', image: dummyImage.similarstore2, providers: 95 },
    { id: '6', category: '6', title: 'Lab Testing', image: dummyImage.similarstore2, providers: 95 },

  ]

  /* ================= Filter Data ================= */

  const filteredData = useMemo(() => {
    return allData.filter(item => item.category === activeCategory)
  }, [activeCategory])

  return (
    <MainView topSafe bottomSafe>

      {/* ================= Header ================= */}

      <CustomHeader
        title={activeTab}
        showBack
        RightIconComponent={
          <Search size={24} color={colors.textPrimary} />
        }
        onRightPress={() => navigation.navigate('SearchScreen')}
      />

      <View style={styles.content}>

        {/* ================= Left Categories ================= */}

        <SideCategoryTab
          data={categories}
          activeId={activeCategory}
          onSelect={setActiveCategory}
        />

        {/* ================= Right Content ================= */}

        <ScrollView
          style={styles.rightContent}
          showsVerticalScrollIndicator={false}
        >

          {/* ================= Tabs ================= */}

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

          {/* ================= Services ================= */}

          {activeTab === 'Services' && (
            <ServiceCarts data={filteredData} />
          )}

          {/* ================= Contractors / Firms ================= */}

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


/* ================= Styles ================= */

const getStyles = (colors) =>
  StyleSheet.create({

    content: {
      flex: 1,
      flexDirection: 'row',
    },

    rightContent: {
      flex: 1,
      paddingHorizontal: s(12),
    },

    tabRow: {
      flexDirection: 'row',
      marginBottom: vs(12),
      marginTop:vs(12),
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

  })