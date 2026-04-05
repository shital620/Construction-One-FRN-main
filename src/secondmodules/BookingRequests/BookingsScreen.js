// BookingsScreen.js
import React, { useMemo, useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Modal,
} from 'react-native'

import MainView from '../../shared/components/layout/MainView'
import { useTheme } from '../../shared/context/ThemeContext'
import { Fonts, s, vs, fs } from '../../shared/constant'
import { dummyImage } from '../../shared/constant/images'
import BookingCard from '../../shared/components/ServiceProvider/Category/BookingCard'   
import CustomHeader from '../../shared/components/layout/CustomHeader'

const BookingsScreen = ({ navigation }) => {
  const theme = useTheme()
  const { colors = {} } = theme || {}
  const styles = useMemo(() => getStyles(colors), [colors])

  const [activeTab, setActiveTab] = useState('Upcoming')
  const [logoutVisible,setlogoutVisible]=useState(false);

  const confirmLogout = () => {
  setlogoutVisible(false);
  console.log("Booking Cancelled");
};


  // Dummy booking data with proper status
 const bookings = [
  // Upcoming Bookings (8)
  {
    id: '1',
    name: 'Gary Constructions',
    location: 'Bhopal MP',
    bookingId: 'HR-452A7689',
    rating: '4.0',
    reviews: '120',
    date: '12 Jan 2026',
    status: 'Upcoming',
    serviceType: 'Building Construction',
    amount: '₹45,000'
  },
  {
    id: '2',
    name: 'Skyline Developers',
    location: 'Indore MP',
    bookingId: 'HR-452B1234',
    rating: '4.5',
    reviews: '89',
    date: '15 Jan 2026',
    status: 'Upcoming',
    serviceType: 'Interior Design',
    amount: '₹28,500'
  },
  {
    id: '3',
    name: 'Urban Interiors',
    location: 'Pune MH',
    bookingId: 'HR-452C5678',
    rating: '4.8',
    reviews: '210',
    date: '18 Jan 2026',
    status: 'Upcoming',
    serviceType: 'Modular Kitchen',
    amount: '₹65,000'
  },
  {
    id: '4',
    name: 'Royal Construction',
    location: 'Jaipur RJ',
    bookingId: 'HR-452D9012',
    rating: '4.2',
    reviews: '67',
    date: '20 Jan 2026',
    status: 'Upcoming',
    serviceType: 'Home Renovation',
    amount: '₹32,000'
  },
  {
    id: '5',
    name: 'Modern Architecture',
    location: 'Mumbai MH',
    bookingId: 'HR-452E3456',
    rating: '4.6',
    reviews: '156',
    date: '22 Jan 2026',
    status: 'Upcoming',
    serviceType: '3D Design',
    amount: '₹15,000'
  },
  {
    id: '6',
    name: 'Dream Homes',
    location: 'Delhi DL',
    bookingId: 'HR-452F7890',
    rating: '4.3',
    reviews: '98',
    date: '25 Jan 2026',
    status: 'Upcoming',
    serviceType: 'Flooring',
    amount: '₹22,000'
  },
  {
    id: '7',
    name: 'Elite Engineers',
    location: 'Chennai TN',
    bookingId: 'HR-452G2345',
    rating: '4.7',
    reviews: '178',
    date: '28 Jan 2026',
    status: 'Upcoming',
    serviceType: 'Structural Work',
    amount: '₹55,000'
  },
  {
    id: '8',
    name: 'Creative Spaces',
    location: 'Bangalore KA',
    bookingId: 'HR-452H6789',
    rating: '4.4',
    reviews: '112',
    date: '30 Jan 2026',
    status: 'Upcoming',
    serviceType: 'False Ceiling',
    amount: '₹18,500'
  },

  // Completed Bookings (7)
  {
    id: '9',
    name: 'Gary Constructions',
    location: 'Bhopal MP',
    bookingId: 'HR-452A7689',
    rating: '4.0',
    reviews: '120',
    date: '12 Jan 2026',
    status: 'Completed',
    serviceType: 'Building Construction',
    amount: '₹45,000'
  },
  {
    id: '10',
    name: '343 x 170 Hug',
    location: 'Bhopal MP',
    bookingId: 'HR-452A7690',
    rating: '4.0',
    reviews: '120',
    date: '12 Jan 2026',
    status: 'Completed',
    serviceType: 'Wall Painting',
    amount: '₹12,000'
  },
  {
    id: '11',
    name: 'Premium Builders',
    location: 'Gurgaon HR',
    bookingId: 'HR-452I1234',
    rating: '4.9',
    reviews: '345',
    date: '05 Jan 2026',
    status: 'Completed',
    serviceType: 'Luxury Villa',
    amount: '₹2,50,000'
  },
  {
    id: '12',
    name: 'Eco Interiors',
    location: 'Pune MH',
    bookingId: 'HR-452J5678',
    rating: '4.5',
    reviews: '67',
    date: '02 Jan 2026',
    status: 'Completed',
    serviceType: 'Wooden Flooring',
    amount: '₹35,000'
  },
  {
    id: '13',
    name: 'Tech Constructions',
    location: 'Hyderabad TS',
    bookingId: 'HR-452K9012',
    rating: '4.2',
    reviews: '89',
    date: '28 Dec 2025',
    status: 'Completed',
    serviceType: 'Smart Home',
    amount: '₹85,000'
  },
  {
    id: '14',
    name: 'Green Spaces',
    location: 'Bangalore KA',
    bookingId: 'HR-452L3456',
    rating: '4.6',
    reviews: '156',
    date: '20 Dec 2025',
    status: 'Completed',
    serviceType: 'Landscaping',
    amount: '₹25,000'
  },
  {
    id: '15',
    name: 'Aqua Construction',
    location: 'Mumbai MH',
    bookingId: 'HR-452M7890',
    rating: '4.1',
    reviews: '43',
    date: '15 Dec 2025',
    status: 'Completed',
    serviceType: 'Waterproofing',
    amount: '₹16,500'
  },

  // Cancelled Bookings (5)
  {
    id: '16',
    name: 'Gary Constructions',
    location: 'Bhopal MP',
    bookingId: 'HR-452A7691',
    rating: '4.0',
    reviews: '120',
    date: '12 Jan 2026',
    status: 'Cancelled',
    serviceType: 'Building Construction',
    amount: '₹45,000',
    reason: 'Payment issue'
  },
  {
    id: '17',
    name: 'Sunrise Builders',
    location: 'Lucknow UP',
    bookingId: 'HR-452N2345',
    rating: '3.8',
    reviews: '34',
    date: '10 Jan 2026',
    status: 'Cancelled',
    serviceType: 'Bathroom Renovation',
    amount: '₹22,000',
    reason: 'Customer changed mind'
  },
  {
    id: '18',
    name: 'Metro Constructions',
    location: 'Delhi DL',
    bookingId: 'HR-452O6789',
    rating: '4.3',
    reviews: '78',
    date: '05 Jan 2026',
    status: 'Cancelled',
    serviceType: 'Commercial Space',
    amount: '₹1,20,000',
    reason: 'Budget issue'
  },
  {
    id: '19',
    name: 'Shree Interiors',
    location: 'Ahmedabad GJ',
    bookingId: 'HR-452P1234',
    rating: '4.4',
    reviews: '92',
    date: '02 Jan 2026',
    status: 'Cancelled',
    serviceType: 'Wardrobe Design',
    amount: '₹38,000',
    reason: 'Timeline mismatch'
  },
  {
    id: '20',
    name: 'City Constructions',
    location: 'Nagpur MH',
    bookingId: 'HR-452Q5678',
    rating: '4.2',
    reviews: '56',
    date: '28 Dec 2025',
    status: 'Cancelled',
    serviceType: 'Foundation Work',
    amount: '₹42,000',
    reason: 'Weather conditions'
  }
]

  // Filter by tab
  const filteredBookings = bookings.filter(
    item => item.status === activeTab
  )

  const handleButtonPress = (item, buttonType) => {
    switch(item.status) {
      case 'Upcoming':
        if (buttonType === 'primary') {
          // Track Location - Navigate to map
          navigation.navigate('TrackLocation', { 
            bookingId: item.id,
            bookingData: item,
            // Extra params for tracking
            latitude: 23.2599,
            longitude: 77.4126,
            destination: item.location
          })
        } else {
          // Cancel Booking - Show confirmation first
          setlogoutVisible(true)
        }
        break;
      
      case 'Completed':
        // View Invoice - Navigate to invoice
        navigation.navigate('InvoiceScreen')
        break;
      
      case 'Cancelled':
        // Re-Book - Navigate to rebooking screen with prefilled data
        navigation.navigate('Description')
        break;
    }
  }


  const renderItem = ({ item }) => (
    <BookingCard
      image={dummyImage.person1}
      name={item.name}
      location={item.location}
      bookingId={item.bookingId}
      rating={item.rating}
      reviews={item.reviews}
      date={item.date}
      status={item.status}
      // For Upcoming
      primaryButtonTitle="Track Location"
      secondaryButtonTitle="Cancel Booking"
      // Button handlers
      onPrimaryPress={() => handleButtonPress(item, 'primary')}
      onSecondaryPress={() => handleButtonPress(item, 'secondary')}
    />
  )

  return (
    <MainView topSafe bottomSafe>

      {/* Header */}
      <View style={{paddingBottom:15}}>
        <CustomHeader title={activeTab} showBack />
      </View>

      {/* Tabs */}
      <View style={styles.tabRow}>
        {['Upcoming', 'Completed', 'Cancelled'].map(tab => {
          const isActive = activeTab === tab

          return (
            <TouchableOpacity
              key={tab}
              style={styles.tabBtn}
              onPress={() => setActiveTab(tab)}
            >
              <Text
                style={[
                  styles.tabText,
                  isActive && styles.activeTabText,
                ]}
              >
                {tab}
              </Text>

              {isActive && (
                <View style={styles.activeLine} />
              )}
            </TouchableOpacity>
          )
        })}
      </View>

      {/* Booking List */}
      <FlatList
        data={filteredBookings}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{
          padding: s(16),
          paddingBottom: vs(100),
        }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={{alignItems: 'center', marginTop: vs(50)}}>
            <Text style={{color: colors?.textSecondary || '#666'}}>
              No {activeTab} bookings found
            </Text>
          </View>
        }
      />

      <Modal
  transparent
  visible={logoutVisible}
  animationType="fade"
  onRequestClose={() => setlogoutVisible(false)}
  statusBarTranslucent
>
  <View style={styles.modalOverlay}>
    <View style={styles.modalCard}>

      <Text style={styles.modalTitle}>Cancel Booking</Text>

      <Text style={styles.modalText}>
        Are you sure you want to cancel the booking?{"\n"}
        <Text>
          This action cannot be undone.
        </Text>
      </Text>

      <View style={styles.btnRow}>
        <TouchableOpacity
          style={styles.goBackBtn}
          onPress={() => setlogoutVisible(false)}
        >
          <Text style={styles.goBackText}>Go Back</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cancelBtn}
          onPress={confirmLogout}
        >
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
      </View>

    </View>
  </View>
</Modal>

    </MainView>
  )
}

export default BookingsScreen

const getStyles = (colors = {}) => {
  const safeColors = {
    textPrimary: colors.textPrimary || '#000',
    textSecondary: colors.textSecondary || '#666',
    border: colors.border || '#ddd',
    primary: colors.primary || '#FF6A00',
    card: colors.card || '#fff',
    background: colors.background || '#fff',
  };

  return StyleSheet.create({
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: s(16),
      paddingVertical: vs(12),
    },

    headerTitle: {
      fontSize: fs(16),
      fontFamily: Fonts.InterSemiBold,
      marginLeft: s(12),
      color: safeColors.textPrimary,
    },

    tabRow: {
      flexDirection: 'row',
      paddingHorizontal: s(16),
      borderBottomWidth: 1,
      borderColor: safeColors.border,
      justifyContent:'space-between'
    },

    tabBtn: {
      marginRight: s(20),
      paddingBottom: vs(10),
    },

    tabText: {
      fontSize: fs(13),
      color: safeColors.textSecondary,
      fontFamily: Fonts.InterMedium,
    },

    activeTabText: {
      color: safeColors.primary,
    },

    activeLine: {
      height: 2,
      backgroundColor: safeColors.primary,
      marginTop: 6,
      borderRadius: 2,
    },

    //modal
    modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.5)",
      justifyContent: "center",
      alignItems: "center",
    },

    modalCard: {
      width: "85%",
      backgroundColor: safeColors.card,
      borderRadius: 16,
      padding: 20,
      alignItems: "center",
    },

    modalTitle: {
      fontSize: fs(16),
      fontFamily: Fonts.InterSemiBold,
      color: safeColors.textPrimary,
      marginBottom: 8,
    },

    modalText: {
      fontSize: fs(12),
      fontFamily: Fonts.InterRegular,
      color: safeColors.textSecondary,
      textAlign: "center",
      marginBottom: 20,
      lineHeight: 18,
    },

    btnRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      width: "100%",
    },

    goBackBtn: {
      flex: 1,
      borderWidth: 1,
      borderColor: safeColors.border,
      paddingVertical: 10,
      borderRadius: 10,
      alignItems: "center",
      marginRight: 8,
    },

    goBackText: {
      color: safeColors.textPrimary,
      fontFamily: Fonts.InterMedium,
    },

    cancelBtn: {
      flex: 1,
      backgroundColor: safeColors.primary,
      paddingVertical: 10,
      borderRadius: 10,
      alignItems: "center",
      marginLeft: 8,
    },

    cancelText: {
      color: safeColors.background,
      fontFamily: Fonts.InterSemiBold,
    },
  });
}