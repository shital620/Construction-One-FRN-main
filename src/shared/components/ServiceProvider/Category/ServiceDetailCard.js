import React, { useMemo, useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
} from 'react-native'

import Ionicons from '@react-native-vector-icons/ionicons'
import { useTheme } from '../../../context/ThemeContext'
import { Fonts, s, vs, fs } from '../../../constant'
import { dummyImage } from '../../../constant/images'

const ServicesCartsDel = () => {
  const { colors } = useTheme()
  const styles = useMemo(() => getStyles(colors), [colors])

  // State for cart quantities and booking quantities
  const [cartQuantities, setCartQuantities] = useState({});
  const [bookingQuantities, setBookingQuantities] = useState({});

  // ✅ Dummy Data
  const servicesData = [
    {
      id: '1',
      title: 'Residential Building Design',
      rating: '4.2',
      reviews: '41k',
      price: '₹60 – ₹150 / sq.ft',
      description: 'Complete design for houses & villas',
      image: dummyImage.Description,
    },
    {
      id: '2',
      title: 'Commercial Building Design',
      rating: '4.3',
      reviews: '32k',
      price: '₹80 – ₹200 / sq.ft',
      description: 'Office & commercial planning',
      image: dummyImage.Description,
    },
    {
      id: '3',
      title: 'Commercial Building Design',
      rating: '4.3',
      reviews: '32k',
      price: '₹80 – ₹200 / sq.ft',
      description: 'Office & commercial planning',
      image: dummyImage.Description,
    },
    {
      id: '4',
      title: 'Commercial Building Design',
      rating: '4.3',
      reviews: '32k',
      price: '₹80 – ₹200 / sq.ft',
      description: 'Office & commercial planning',
      image: dummyImage.Description,
    },
    {
      id: '5',
      title: 'Commercial Building Design',
      rating: '4.3',
      reviews: '32k',
      price: '₹80 – ₹200 / sq.ft',
      description: 'Office & commercial planning',
      image: dummyImage.Description,
    },
  ]

  // Cart counter functions
  const handleAddToCart = (itemId) => {
    setCartQuantities(prev => ({
      ...prev,
      [itemId]: 1
    }));
  }

  const handleCartIncrease = (itemId) => {
    setCartQuantities(prev => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1
    }));
  }

  const handleCartDecrease = (itemId) => {
    setCartQuantities(prev => {
      const newQty = (prev[itemId] || 0) - 1;
      if (newQty <= 0) {
        const { [itemId]: _, ...rest } = prev;
        return rest;
      }
      return {
        ...prev,
        [itemId]: newQty
      };
    });
  }

  // Booking counter functions
  const handleAddToBooking = (itemId) => {
    setBookingQuantities(prev => ({
      ...prev,
      [itemId]: 1
    }));
  }

  const handleBookingIncrease = (itemId) => {
    setBookingQuantities(prev => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1
    }));
  }

  const handleBookingDecrease = (itemId) => {
    setBookingQuantities(prev => {
      const newQty = (prev[itemId] || 0) - 1;
      if (newQty <= 0) {
        const { [itemId]: _, ...rest } = prev;
        return rest;
      }
      return {
        ...prev,
        [itemId]: newQty
      };
    });
  }

  // ✅ Card Component Inside Same File
  const ServiceDetailCard = ({
    id,
    title,
    rating,
    reviews,
    price,
    description,
    image,
  }) => {
    const cartQty = cartQuantities[id] || 0;
    const bookingQty = bookingQuantities[id] || 0;

    return (
      <View style={styles.card}>
        {/* LEFT */}
        <View style={styles.left}>
          <Text style={styles.title}>{title}</Text>

          <View style={styles.row}>
            <Ionicons name="star" size={12} color="#F59E0B" />
            <Text style={styles.rating}>
              {rating} ({reviews} Reviews)
            </Text>
          </View>

          <Text style={styles.price}>{price}</Text>
          <Text style={styles.description}>{description}</Text>

          <TouchableOpacity>
            <Text style={styles.details}>View Details</Text>
          </TouchableOpacity>
        </View>

        {/* RIGHT */}
        <View style={styles.right}>
          <Image source={image} style={styles.image} />
          
          {/* Cart Badge - Separate Counter */}
          {cartQty > 0 ? (
            <View style={styles.cartBadge}>
              <View style={styles.counterContainer}>
                <TouchableOpacity onPress={() => handleCartDecrease(id)}>
                  <Text style={styles.counterText}>-</Text>
                </TouchableOpacity>
                
                <Text style={styles.counterValue}>{cartQty}</Text>
                
                <TouchableOpacity onPress={() => handleCartIncrease(id)}>
                  <Text style={styles.counterText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <TouchableOpacity 
              style={styles.cartBadge}
              onPress={() => handleAddToCart(id)}
            >
              <Text style={styles.cartText}>
                <Ionicons name="add" size={15} color={colors.primary} /> Cart
              </Text>
            </TouchableOpacity>
          )}

          {/* Add to Booking - Separate Counter */}
          {bookingQty > 0 ? (
            <View style={styles.bookingContainer}>
              <TouchableOpacity 
                style={styles.bookingBtn}
                onPress={() => handleBookingDecrease(id)}
              >
                <Text style={styles.bookingBtnText}>-</Text>
              </TouchableOpacity>
              
              <Text style={styles.bookingText}>{bookingQty}</Text>
              
              <TouchableOpacity 
                style={styles.bookingBtn}
                onPress={() => handleBookingIncrease(id)}
              >
                <Text style={styles.bookingBtnText}>+</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity 
              style={styles.addBtn}
              onPress={() => handleAddToBooking(id)}
            >
              <Text style={styles.addText}>Add to Booking</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  }

  return (
    <FlatList
      data={servicesData}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        padding: s(16),
        paddingBottom: vs(100),
      }}
      renderItem={({ item }) => (
        <ServiceDetailCard
          id={item.id}
          title={item.title}
          rating={item.rating}
          reviews={item.reviews}
          price={item.price}
          description={item.description}
          image={item.image}
        />
      )}
    />
  )
}

export default ServicesCartsDel

const getStyles = (colors) =>
  StyleSheet.create({
    card: {
      flexDirection: 'row',
      backgroundColor: colors.background,
      borderRadius: s(14),
      padding: s(12),
      marginBottom: vs(14),
      elevation: 2,
      borderWidth: 1,
      borderColor: colors.border + '30',
    },
    left: {
      flex: 1,
      paddingRight: s(5),
    },
    title: {
      fontSize: fs(14),
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 4,
    },
    rating: {
      fontSize: fs(10),
      color: colors.textSecondary,
      marginLeft: 4,
      fontFamily: Fonts.InterRegular,
    },
    price: {
      fontSize: fs(12),
      fontFamily: Fonts.InterRegular,
      marginTop: 4,
      color: colors.textPrimary,
    },
    description: {
      fontSize: fs(12),
      color: colors.textSecondary,
      marginTop: 4,
      fontFamily: Fonts.InterRegular,
    },
    details: {
      fontSize: fs(14),
      color: colors.primary,
      marginTop: 8,
      fontFamily: Fonts.InterRegular,
    },
    right: {
      width: s(120),
      alignItems: 'center',
    },
    image: {
      width: s(120),
      height: vs(85),
      borderRadius: s(5),
    },
    // Cart Badge Styles
    cartBadge: {
      position: 'absolute',
      top: 2,
      right: 2,
      borderWidth: 1,
      borderColor: colors.primary,
      paddingHorizontal: 4,
      paddingVertical: 2,
      borderRadius: 5,
      backgroundColor: colors.background,
      zIndex: 10,
    },
    cartText: {
      color: colors.primary,
      fontSize: fs(14),
      alignItems: 'center',
      fontFamily: Fonts.InterBold,
    },
    counterContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      minWidth: s(60),
    },
    counterText: {
      color: colors.primary,
      fontSize: fs(16),
      fontFamily: Fonts.InterBold,
      paddingHorizontal: s(4),
    },
    counterValue: {
      color: colors.primary,
      fontSize: fs(14),
      fontFamily: Fonts.InterBold,
      paddingHorizontal: s(4),
    },
    // Add to Booking Styles
    addBtn: {
      marginTop: vs(4),
      borderWidth: 1,
      borderColor: colors.primary,
      borderRadius: s(5),
      paddingVertical: vs(2),
      width: '100%',
      alignItems: 'center',
    },
    addText: {
      color: colors.primary,
      fontSize: fs(12),
      fontFamily: Fonts.InterRegular,
    },
    bookingContainer: {
      marginTop: vs(4),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderWidth: 1,
      borderColor: colors.primary,
      borderRadius: s(5),
      width: '100%',
    },
    bookingBtn: {
      paddingHorizontal: s(8),
      paddingVertical: vs(2),
    },
    bookingBtnText: {
      color: colors.primary,
      fontSize: fs(16),
      fontFamily: Fonts.InterBold,
    },
    bookingText: {
      color: colors.primary,
      fontSize: fs(14),
      fontFamily: Fonts.InterBold,
    },
  })