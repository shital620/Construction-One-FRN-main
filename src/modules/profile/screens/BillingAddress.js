import React, { useMemo } from 'react';
import { StyleSheet, View, Text, ScrollView } from 'react-native';
import MainView from '../../../shared/components/layout/MainView';
import CustomHeader from '../../../shared/components/layout/CustomHeader';
import Button from '../../../shared/components/common/Button';
import { useTheme } from '../../../shared/context/ThemeContext';
import { s, vs, fs, Fonts } from '../../../shared/constant';

const InvoiceScreen = () => {
  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);

  const DetailRow = ({ label, value, isBold }) => (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, isBold && styles.boldValue]}>{value}</Text>
    </View>
  );

  const Section = ({ title, children }) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.card}>
        {children}
      </View>
    </View>
  );

  return (
    <MainView topSafe={true} bottomSafe={true} backgroundColor={colors.background}>
      <CustomHeader title="Invoice" />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        <Section title="Service Details">
          <DetailRow label="Service Provider" value="Buildmat Suppliers" />
          <DetailRow label="Address" value="6702 Preston Rd, Inglewood" />
          <DetailRow label="Client Name" value="Namrata Sharma" />
          <DetailRow label="Phone" value="91 98765 43210" />
        </Section>

        <Section title="Booking Details">
          <DetailRow label="Booking ID" value="#HR452AS54" />
          <DetailRow label="Order Date" value="April 30, 2024" />
          <DetailRow label="Delivery Date" value="9:30 AM" />
          <DetailRow label="Payment Status" value="Completed" />
          <DetailRow label="Material Type" value="Clay Bricks" />
        </Section>

        <Section title="Charge Summary">
          <DetailRow label="Subtotal" value="₹10,000" />
          <DetailRow label="Service Tax (GST)" value="₹0" />
          <DetailRow label="Discount" value="₹0" />
          <DetailRow label="Total Amount Paid" value="₹10,000" isBold />
        </Section>

        <Section title="Payment Information">
          <DetailRow label="Payment Method" value="UPI" />
          <DetailRow label="Payment Status" value="Paid" />
          <DetailRow label="Transaction ID" value="TXN984523451" />
        </Section>

      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Download Invoice"
          onPress={() => { }}
        />
      </View>
    </MainView>
  );
};

const getStyles = (colors) => StyleSheet.create({
  content: {
    paddingHorizontal: s(16),
    marginTop: vs(10),
    paddingBottom: vs(20),
  },
  section: {
    marginBottom: vs(20),
  },
  sectionTitle: {
    fontSize: fs(16),
    fontFamily: Fonts.InterSemiBold,
    color: colors.textPrimary,
    marginBottom: vs(10),
  },
  card: {
    backgroundColor: colors.card || '#fff',
    borderRadius: s(8),
    padding: s(12),
    borderWidth: 1,
    borderColor: colors.border || '#f0f0f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: vs(8),
  },
  label: {
    fontSize: fs(12),
    fontFamily: Fonts.InterRegular,
    color: colors.textSecondary || '#666',
    flex: 1,
  },
  value: {
    fontSize: fs(12),
    fontFamily: Fonts.InterMedium,
    color: colors.textPrimary || '#000',
    flex: 1,
    textAlign: 'right',
  },
  boldValue: {
    fontFamily: Fonts.InterSemiBold,
  },
  footer: {
    paddingHorizontal: s(16),
    paddingVertical: vs(16),
    // backgroundColor: colors.background,
    // borderTopWidth: 1,
    // borderTopColor: colors.border || '#f0f0f0',
  },
});

export default InvoiceScreen;