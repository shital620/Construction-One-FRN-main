import React, { useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useTheme } from "../../shared/context/ThemeContext";
import { FONTS, fs } from "../../shared/constant";
import CustomHeader from "../../shared/components/layout/CustomHeader";
import MainView from '../../shared/components/layout/MainView'


const InvoiceScreen = () => {
  const theme = useTheme();
  const { colors = {} } = theme || {};
  const styles = useMemo(() => getStyles(colors), [colors]);

  return (
   <MainView topSafe bottomSafe>
    <View style={{ flex: 1, backgroundColor:'#ffff' }}>
      <CustomHeader title="Invoice" showBack />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >

        {/* ================= Service Details ================= */}
        <Text style={styles.sectionTitle}>Service Details</Text>

        <View style={styles.card}>
          <InfoRow label="Service Provider" value="Anderson Builders" />
          <InfoRow label="Address" value="6702 Preston Rd, Inglewood" />
          <InfoRow label="Client Name" value="Namrata Sharma" />
          <InfoRow label="Phone" value="91 98765 43210" />
        </View>

        {/* ================= Booking Details ================= */}
        <Text style={styles.sectionTitle}>Booking Details</Text>

        <View style={styles.card}>
          <InfoRow label="Booking ID" value="#HR452AS54" />
          <InfoRow label="Service Date" value="April 30, 2024" />
          <InfoRow label="Start Time" value="9:30 AM" />
          <InfoRow label="Duration" value="3 Hours" />
          <InfoRow label="Service Type" value="Residential Renovation" />
        </View>

        {/* ================= Charge Summary ================= */}
        <Text style={styles.sectionTitle}>Charge Summary</Text>

        <View style={styles.card}>
          <InfoRow label="Subtotal" value="₹10,000" />
          <InfoRow label="Service Tax (GST)" value="₹0" />
          <InfoRow label="Discount" value="₹0" />
          <InfoRow label="Total Amount Paid" value="₹10,000" bold />
        </View>

        {/* ================= Payment Info ================= */}
        <Text style={styles.sectionTitle}>Payment Information</Text>

        <View style={styles.card}>
          <InfoRow label="Payment Method" value="UPI" />
          <InfoRow label="Payment Status" value="Paid" />
          <InfoRow label="Transaction ID" value="TXN984523451" />
        </View>

        {/* ================= Download Button ================= */}
        <TouchableOpacity style={styles.downloadBtn} >
          <Text style={styles.downloadText}>Download Invoice</Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
    </MainView>
  );
};

export default InvoiceScreen;

/* ================= Info Row ================= */

const InfoRow = ({ label, value, bold }) => {
  const theme = useTheme();
  const { colors = {} } = theme || {};

  return (
    <View style={stylesRow.row}>
      <Text
        style={[
          stylesRow.label,
          { color: colors.textSecondary || '#666' }
        ]}
      >
        {label}
      </Text>

      <Text
        style={[
          stylesRow.value,
          {
            color: colors.textPrimary || '#000',
            fontFamily: bold
              ? FONTS.InterSemiBold
              : FONTS.InterRegular,
          },
        ]}
      >
        {value}
      </Text>
    </View>
  );
};

/* ================= Styles ================= */

const getStyles = (colors = {}) => {
  const safeColors = {
    textPrimary: colors.textPrimary ,
    textSecondary: colors.textSecondary ,
    surface: colors.surface ,
    primary: colors.primary ,
    background: colors.background ,
  }
  
  return StyleSheet.create({
    container: {
      padding: 16,
    },

    sectionTitle: {
      fontSize: fs(14),
      fontFamily: FONTS.InterBold,
      color: safeColors.textPrimary,
      marginBottom: 8,
      marginTop: 16,
    },

    card: {
      backgroundColor: safeColors.background,
      borderRadius: 14,
      padding: 14,
      marginBottom: 8,
      elevation:1
    },

    downloadBtn: {
      backgroundColor: safeColors.primary,
      paddingVertical: 14,
      borderRadius: 25,
      alignItems: "center",
      marginTop: 24,
      marginBottom: 30,
    },

    downloadText: {
      color: safeColors.background,
      fontFamily: FONTS.InterSemiBold,
      fontSize: fs(14),
    },
  })
}

/* Separate Row Styles */

const stylesRow = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  label: {
    fontSize: fs(12),
    fontFamily:FONTS.InterSemiBold
  },
  value: {
    fontSize: fs(12),
  },
});