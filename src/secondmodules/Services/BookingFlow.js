import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import Ionicons from "@react-native-vector-icons/ionicons";

import { useTheme } from "../../shared/context/ThemeContext";
import { FONTS, fs, s, vs } from "../../shared/constant";
import { dummyImage } from "../../shared/constant/images";
import DateTimePicker from '@react-native-community/datetimepicker';




/* ================= PRICING DATA ================= */

const pricing = {
  Residential: {
    label: "Residential design...",
    price: 7500,
    duration: "3-5 Days",
    icon: "🏠",
  },
  Commercial: {
    label: "Commercial design...",
    price: 12000,
    duration: "5-7 Days",
    icon: "🏢",
  },
};

const BookingFlow = ({ navigation }) => {
  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);

  /* ================= STATES ================= */

  const [selectedService, setSelectedService] = useState("Residential");
  const [selectedTime, setSelectedTime] = useState(null);

  // Residential date & time
  const [residentialDate, setResidentialDate] = useState(null);
  const [residentialDisplayDate, setResidentialDisplayDate] = useState("Select a date");
  const [residentialTime, setResidentialTime] = useState(null);

  // Commercial date & time
  const [commercialDate, setCommercialDate] = useState(null);
  const [commercialDisplayDate, setCommercialDisplayDate] = useState("Select a date");
  const [commercialTime, setCommercialTime] = useState(null);

  const [showPicker, setShowPicker] = useState(false);

  /* ================= BILL CALCULATIONS ================= */

  const resPrice = pricing["Residential"].price;
  const comPrice = pricing["Commercial"].price;
  const grandTotal = resPrice + comPrice;
  const tax = Math.round(grandTotal * 0.10);
  const toPay = grandTotal + tax;

  /* ================= DATE HANDLER ================= */

  const handleDateChange = (event, date) => {
    setShowPicker(false);
    if (event.type === 'set' && date) {
      const formatted = date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
      if (selectedService === "Residential") {
        setResidentialDate(date);
        setResidentialDisplayDate(formatted);
      } else {
        setCommercialDate(date);
        setCommercialDisplayDate(formatted);
      }
      setSelectedTime(null);
    }
  };

  /* ================= TIME HANDLER ================= */

  const handleTimeSelect = (time) => {
    setSelectedTime(time);
    if (selectedService === "Residential") {
      setResidentialTime(time);
    } else {
      setCommercialTime(time);
    }
  };

  /* ================= TIME SLOTS ================= */

  const residentialSlots = ["10:00 AM", "11:00 AM", "01:00 PM"];
  const commercialSlots = ["11:30 AM", "02:30 PM", "03:00 PM"];
  const timeSlots = selectedService === "Residential" ? residentialSlots : commercialSlots;

  // Show correct date in box based on selected service
  const displayDate = selectedService === "Residential"
    ? residentialDisplayDate
    : commercialDisplayDate;

  // Show correct time selected based on service
  const activeTime = selectedService === "Residential"
    ? residentialTime
    : commercialTime;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >

        {/* ================= TOP IMAGE ================= */}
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
                   <Ionicons name="share-social-outline" size={20} color={colors.textPrimary} />
                 </TouchableOpacity>
       
                <View style={styles.ratingBadge}>
                   <Text style={styles.ratingText}>⭐ 4.5 (1k+ reviews)</Text>
                 </View>
               </View>

        {/* ================= INFO CARD ================= */}
        <View style={styles.infoCard}>
          <Text style={styles.name}>Rohani Mehta</Text>
          <Text style={styles.subtitle}>Work as architect at Arka Design Studio</Text>
          <Text style={styles.location}>📍 S02, Crest Tower, Andheri West, Mumbai</Text>
          <Text style={styles.time}>🕒 Mon – Sat | 10:00 AM - 6:00 PM</Text>
        </View>

        <View style={{ paddingHorizontal: 16 }}>

          {/* ================= Selected Services ================= */}
          <Text style={styles.sectionTitle}>Selected Services</Text>

          <TouchableOpacity
            style={[styles.serviceCard, selectedService === "Residential" && styles.activeService]}
            onPress={() => {
              setSelectedService("Residential");
              setSelectedTime(residentialTime);
            }}
          >
            <Text style={[styles.serviceText, selectedService === "Residential" && styles.activeServiceText]}>
              🏠 Residential Building Design
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.serviceCard, selectedService === "Commercial" && styles.activeService]}
            onPress={() => {
              setSelectedService("Commercial");
              setSelectedTime(commercialTime);
            }}
          >
            <Text style={[styles.serviceText, selectedService === "Commercial" && styles.activeServiceText]}>
              🏢 Commercial Building Design
            </Text>
          </TouchableOpacity>

          {/* ================= Address ================= */}
          <Text style={styles.sectionTitle}>Address</Text>

          <View style={styles.inputBox}>
            <Text style={styles.inputText}>Plot No. 24, MIDC Industrial Area</Text>
            <Ionicons name="pencil-outline" size={18} color={colors.textPrimary} />
          </View>

          {/* ================= Choose Date ================= */}
          <Text style={styles.sectionTitle}>Choose Date</Text>

          <TouchableOpacity
            style={styles.inputBox}
            onPress={() => setShowPicker(true)}
          >
            <Text style={styles.inputText}>{displayDate}</Text>
            <Ionicons name="calendar-outline" size={18} color={colors.textPrimary} />
          </TouchableOpacity>

          {showPicker && (
            <DateTimePicker
              value={
                selectedService === "Residential"
                  ? (residentialDate || new Date())
                  : (commercialDate || new Date())
              }
              mode="date"
              display="default"
              minimumDate={new Date()}
              onChange={handleDateChange}
            />
          )}

          {/* ================= Choose Time ================= */}
          <Text style={styles.sectionTitle}>Choose Time</Text>

          <View style={styles.timeGrid}>
            {timeSlots.map((time) => (
              <TouchableOpacity
                key={time}
                onPress={() => handleTimeSelect(time)}
                style={[styles.timeBtn, activeTime === time && styles.activeTimeBtn]}
              >
                <Text style={[styles.timeText, activeTime === time && styles.activeTimeText]}>
                  {time}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* ================= Bill Summary ================= */}
          <Text style={styles.sectionTitle}>Bill Summary</Text>

          <View style={styles.summaryCard}>

            {/* Residential */}
            <SummaryRow label="Residential design..." value={`₹${resPrice.toLocaleString()}`} />
            <SummaryRow label="Date" value={residentialDisplayDate !== "Select a date" ? residentialDisplayDate : "—"} />
            <SummaryRow label="Time" value={residentialTime || "—"} />

            <View style={styles.summaryDivider} />

            {/* Commercial */}
            <SummaryRow label="Commercial design..." value={`₹${comPrice.toLocaleString()}`} />
            <SummaryRow label="Date" value={commercialDisplayDate !== "Select a date" ? commercialDisplayDate : "—"} />
            <SummaryRow label="Time" value={commercialTime || "—"} />

            <View style={styles.summaryDivider} />

            {/* Totals */}
            <SummaryRow label="Grand Total" value={`₹${grandTotal.toLocaleString()}`} bold />
            <SummaryRow label="Tax (10%)" value={`₹${tax.toLocaleString()}`} />
            <SummaryRow label="To Pay" value={`₹${toPay.toLocaleString()}`} bold />

          </View>

        </View>
      </ScrollView>

      {/* ================= Bottom Button ================= */}
      <TouchableOpacity style={styles.bottomBtn}>
        <Text style={styles.bottomText}>Confirm Booking</Text>
      </TouchableOpacity>
    </View>
  );
};

export default BookingFlow;

/* ================= Summary Row ================= */

const SummaryRow = ({ label, value, bold }) => {
  const { colors } = useTheme();
  return (
    <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 8 }}>
      <Text style={{ color: colors.textSecondary, fontSize: fs(12), fontFamily: FONTS.InterRegular }}>
        {label}
      </Text>
      <Text style={{
        color: bold ? colors.textPrimary : colors.textSecondary,
        fontSize: fs(12),
        fontFamily: bold ? FONTS.InterSemiBold : FONTS.InterRegular,
      }}>
        {value}
      </Text>
    </View>
  );
};

/* ================= Styles ================= */

const getStyles = (colors) =>
  StyleSheet.create({
    imageWrapper: { position: "relative" },

    topImage: {
      width: "100%",
      height: vs(220),
      borderBottomLeftRadius: s(24),
      borderBottomRightRadius: s(24),
    },

    backBtn: {
      position: "absolute",
      top: vs(20),
      left: s(15),
      backgroundColor: colors.background,
      padding: s(6),
      borderRadius: s(20),
      elevation: 3,
    },
     shareBtn: {
      position: 'absolute',
      top: vs(20),
      right: s(15),
      backgroundColor: colors.background,
      padding: s(8),
      borderRadius: s(20),
    },

    ratingBadge: {
      position: "absolute",
      bottom: vs(10),
      alignSelf: "center",
      backgroundColor: colors.primary,
      paddingHorizontal: s(14),
      paddingVertical: vs(10),
      borderRadius: s(20),
      zIndex: 1,
    },

    ratingText: {
      color: colors.background,
      fontSize: fs(12),
      fontFamily: FONTS.InterMedium,
    },

    infoCard: {
      backgroundColor: colors.card,
      marginTop: -s(20),
      borderTopLeftRadius: s(30),
      borderTopRightRadius: s(30),
      padding: s(16),
    },

    name: {
      fontSize: fs(18),
      fontFamily: FONTS.InterSemiBold,
      color: colors.textPrimary,
    },

    subtitle: {
      fontSize: fs(13),
      fontFamily: FONTS.InterRegular,
      color: colors.textSecondary,
      marginTop: vs(4),
    },

    location: { fontSize: fs(12), marginTop: vs(6), color: colors.textSecondary,fontFamily: FONTS.InterMedium, },
    time: { fontSize: fs(12), marginTop: vs(4), color: colors.textSecondary,fontFamily: FONTS.InterMedium, },

    sectionTitle: {
      fontSize: fs(14),
      fontFamily: FONTS.InterSemiBold,
      color: colors.textPrimary,
      marginTop: vs(18),
      marginBottom: vs(8),
    },

    serviceCard: {
      backgroundColor: colors.surface,
      paddingVertical: vs(12),
      paddingHorizontal: s(14),
      borderRadius: s(12),
      marginBottom: vs(8),
      borderWidth: 1,
      borderColor: colors.border,
    },

    activeService: {
      backgroundColor: colors.primaryLight,
      borderColor: colors.primary,
    },

    serviceText: {
      fontSize: fs(12),
      fontFamily: FONTS.InterMedium,
      color: colors.textPrimary,
    },

    activeServiceText: {
      color: colors.primary,
      fontFamily: FONTS.InterSemiBold,
    },

    inputBox: {
      backgroundColor: colors.surface,
      paddingVertical: vs(12),
      paddingHorizontal: s(14),
      borderRadius: s(12),
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      borderWidth: 1,
      borderColor: colors.border,
      marginBottom: vs(8),
    },

    inputText: {
      fontSize: fs(12),
      fontFamily: FONTS.InterRegular,
      color: colors.textPrimary,
    },

    timeGrid: { flexDirection: "row", flexWrap: "wrap" },

    timeBtn: {
      borderWidth: 1,
      borderColor: colors.border,
      paddingVertical: vs(8),
      paddingHorizontal: s(14),
      borderRadius: s(8),
      marginRight: s(8),
      marginBottom: vs(8),
      backgroundColor: colors.surface,
    },

    activeTimeBtn: { backgroundColor: colors.primary, borderColor: colors.primary },

    timeText: {
      fontSize: fs(11),
      fontFamily: FONTS.InterMedium,
      color: colors.textPrimary,
    },

    activeTimeText: { color: colors.background, fontFamily: FONTS.InterSemiBold },

    summaryCard: {
      backgroundColor: colors.surface,
      padding: 14,
      borderRadius: 12,
      marginBottom: 20,
    },

    summaryDivider: {
      height: 1,
      backgroundColor: colors.border,
      marginVertical: vs(10),
    },

    bottomBtn: {
      position: "absolute",
      bottom: 20,
      left: 20,
      right: 20,
      backgroundColor: colors.primary,
      paddingVertical: 14,
      borderRadius: 25,
      alignItems: "center",
    },

    bottomText: {
      color: colors.background,
      fontFamily: FONTS.InterSemiBold,
      fontSize: fs(14),
    },
  });