import React, { useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import Ionicons from "@react-native-vector-icons/ionicons";
import { useTheme } from "../../shared/context/ThemeContext";
import { FONTS, fs, s, vs } from "../../shared/constant";
import { dummyImage } from "../../shared/constant/images";
import CustomHeader from "../../shared/components/layout/CustomHeader";
import { useNavigation } from "@react-navigation/native";

const BookingDetails = () => {
  const theme = useTheme();
  const { colors = {} } = theme || {};
  const styles = useMemo(() => getStyles(colors), [colors]);
  const navigation = useNavigation();

  return (
   
      <ScrollView showsVerticalScrollIndicator={false}>

                        <CustomHeader
                title={'Vendor Details'}
                showBack
                
                />
          <View style={styles.container}>
        {/* ================= Vendor Info ================= */}
        <Text style={styles.sectionTitle}>Vendor Info</Text>

        <View style={styles.vendorCard}>
          <Image source={dummyImage.person1} style={styles.vendorImage} />

          <View style={{ flex: 1 }}>
            <Text style={styles.vendorName}>Mark Anderson</Text>
            <Text style={styles.vendorSub}>
              📍 97029 Preston Rd, Inglewood
            </Text>
            <Text style={styles.vendorSub}>
              🛠 Residential Renovation & Repair
            </Text>
            <Text style={styles.vendorSub}>
              ⭐ 4.8 | 8 Years of experience
            </Text>
          </View>
        </View>

      

        <TouchableOpacity style={styles.locationBtn}>
          <Ionicons name="location-outline" size={16} color={colors.primary} />
          <Text style={styles.locationText}>Heading to your location</Text>
        </TouchableOpacity>

        {/* ================= Location Detail ================= */}
        <Text style={styles.sectionTitle}>Location Detail</Text>

        <View style={styles.mapCard}>
          <Image
            source={dummyImage.map}
            style={styles.mapImage}
            resizeMode="cover"
          />
          <Text style={styles.mapText}>
             <Ionicons name="location" size={14} color={colors.primary} />
            Delivered to: 125 Chambers St, Inglewood Landmark: Near Park Avenue Apartments
          </Text>
        </View>

        {/* ================= Booking Details ================= */}
        <Text style={styles.sectionTitle}>Booking Details / Durations</Text>

        <View style={styles.infoCard}>
          <InfoRow label="Booking ID:" value="#HR452S54" />
          <InfoRow label="Service Category:" value="Basic Home Renovation" />
          <InfoRow label="Date:" value="Tuesday, Jan 12, 2024" />
          <InfoRow label="Start Time:" value="9:30 AM" />
          <InfoRow label="Estimated Duration:" value="Approx 3 Hours" />
        </View>

        {/* ================= Payment Details ================= */}
        <Text style={styles.sectionTitle}>Payment Details</Text>

        <View style={styles.infoCard}>
          <InfoRow label="Service:" value="Basic Home Renovation" />
          <InfoRow label="Date:" value="Jan 12, 2024" />
          <InfoRow label="Time:" value="11:00 AM" />
          <InfoRow label="Tax:" value="$10" />
          <InfoRow label="Total:" value="$190" bold />
        </View>

        {/* ================= Rating Section ================= */}
        <Text style={styles.sectionTitle}>Rating & Reviews</Text>

        <View style={styles.ratingCard}>
          <TouchableOpacity style={styles.rateBtn}>
            <Text style={styles.rateText}>Rate the product</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.addReviewBtn} onPress={() => navigation.navigate('RateExperience')}> 
            <Text style={styles.addReviewText}>
              Add rating & review
            </Text>
          </TouchableOpacity>
        </View>

      </View>
      </ScrollView>
    
  );
};

export default BookingDetails;

/* ================= Info Row Component ================= */

const InfoRow = ({ label, value, bold }) => {
  const { colors } = useTheme();
  return (
    <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 8 }}>
      <Text style={{ color: colors.textSecondary ,fontFamily:FONTS.InterSemiBold}}>
        {label}
      </Text>
      <Text
        style={{
          fontFamily: bold ? FONTS.InterSemiBold : FONTS.InterRegular,
          color: colors.textPrimary,
        }}
      >
        {value}
      </Text>
    </View>
  );
};

/* ================= Styles ================= */

const getStyles = (colors = {}) => {
  const safeColors = {
    background: colors.background || '#fff',
    backgroundLight: colors.backgroundLight || colors.surfaceLight || '#f5f5f5',
    textPrimary: colors.textPrimary || '#000',
    textSecondary: colors.textSecondary || '#666',
    primary: colors.primary || '#FF6A00',
    border: colors.border || '#ddd',
  }
  
  return StyleSheet.create({

    container: {
      flex: 1,
      backgroundColor: safeColors.background,
      padding: 10,
    },

    sectionTitle: {
      fontSize: fs(15),
      fontFamily: FONTS.InterSemiBold,
      color: safeColors.textPrimary,
      marginTop: 14,
      marginBottom: 8,
    },

    vendorCard: {
      flexDirection: "row",
      backgroundColor: safeColors.backgroundLight,
      padding: 12,
      borderRadius: 10,
      alignItems: "center",
      gap: 10,
    },

    vendorImage: {
      width: 60,
      height: 60,
      borderRadius: 8,
    },

    vendorName: {
      fontSize: fs(14),
      fontFamily: FONTS.InterSemiBold,
      color: safeColors.textPrimary,
    },

    vendorSub: {
      fontSize: fs(11),
      color: safeColors.textSecondary,
      marginTop: 2,
      fontFamily:FONTS.InterSemiBold
    },

    locationBtn: {
      flexDirection: "row",
      alignItems: "center",
      marginTop: 8,
      gap: 6,
    },

    locationText: {
      color: safeColors.primary,
      fontSize: fs(12),
      fontFamily: FONTS.InterMedium,
    },

    mapCard: {
      backgroundColor: safeColors.backgroundLight,
      borderRadius: 10,
      padding: 8,
    },

    mapImage: {
      height: 120,
      borderRadius: 8,
      marginBottom: 6,
      width:314
    },

    mapText: {
      fontSize: fs(11),
      color: safeColors.textSecondary,
      fontFamily:FONTS.InterSemiBold
    },

    infoCard: {
      backgroundColor: safeColors.backgroundLight,
      padding: 12,
      borderRadius: 10,
    },

    ratingCard: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginTop: 8,
    },

    rateBtn: {
      flex: 1,
      borderWidth: 1,
      borderColor: safeColors.border,
      padding: 10,
      borderRadius: 8,
      marginRight: 6,
      alignItems: "center",
    },

    rateText: {
      color: safeColors.textPrimary,
      fontFamily: FONTS.InterMedium,
    },

    addReviewBtn: {
      flex: 1,
      backgroundColor: safeColors.primary,
      padding: 10,
      borderRadius: 8,
      marginLeft: 6,
      alignItems: "center",
    },

    addReviewText: {
      color: safeColors.background,
      fontFamily: FONTS.InterSemiBold,
    },
  })
}