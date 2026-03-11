import React, { useMemo } from 'react'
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

  // ✅ Card Component Inside Same File
  const ServiceDetailCard = ({
    title,
    rating,
    reviews,
    price,
    description,
    image,
  }) => (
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
         <TouchableOpacity style={styles.cartBadge}>
       
          <Text style={styles.cartText}> <Ionicons name="add" size={15} color="#F59E0B" /> Cart</Text>
       
         </TouchableOpacity>

        <TouchableOpacity style={styles.addBtn}>
          <Text style={styles.addText}>Add to Booking</Text>
        </TouchableOpacity>
      </View>

    </View>
  )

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
    },

    price: {
      fontSize: fs(12),
      fontFamily: Fonts.InterMedium,
      marginTop: 4,
      color: colors.textPrimary,
    },

    description: {
      fontSize: fs(12),
      color: colors.textSecondary,
      marginTop: 4,
    },

    details: {
      fontSize: fs(14),
      color: colors.primary,
      marginTop: 8,
      fontFamily: Fonts.InterMedium,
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

    cartBadge: {
      position: 'absolute',
      top: 2,
      right: 2,
       borderWidth: 1,
      borderColor: colors.primary,
      paddingHorizontal: 4,
      paddingVertical: 2,
      borderRadius: 2,
      backgroundColor:colors.background
    },

    cartText: {
      color: colors.primary,
      fontSize: fs(12),
      alignItems: 'center',
      fontFamily:Fonts.InterSemiBold

    },

    addBtn: {
      marginTop: vs(0),
      borderWidth: 1,
      borderColor: colors.primary,
      borderRadius: s(1),
      paddingVertical: vs(2),
      width: '100%',
      alignItems: 'center',
    },

    addText: {
      color: colors.primary,
      fontSize: fs(12),
      fontFamily: Fonts.InterMedium,
    },

  })