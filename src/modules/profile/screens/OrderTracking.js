import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import CustomHeader from '../../../shared/components/layout/CustomHeader';
import MainView from '../../../shared/components/layout/MainView';
import { Fonts, fs, s, vs } from '../../../shared/constant';
import { useTheme } from '../../../shared/context/ThemeContext';
import { Check, CheckCircle2, Circle } from 'lucide-react-native';

const OrderTracking = ({ navigation }) => {
  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const insets = useSafeAreaInsets();

  const trackingData = [
    {
      status: 'Booking Confirmed!',
      description: 'Your booking has been successfully confirmed. The vendor will contact you soon.',
      date: 'Fri, Apr 28th - 11:30 AM',
      completed: true,
    },
    {
      status: 'Vendor Assigned',
      description: 'Awaiting Assignment',
      date: '',
      completed: true,
    },
    {
      status: 'Out of Delivery',
      description: 'Upcoming',
      date: '',
      completed: true,
    },
    {
      status: 'Equipment Delivered',
      description: 'Upcoming',
      date: '',
      completed: false,
    },
    {
      status: 'In Use',
      description: 'Upcoming',
      date: '',
      completed: false,
    },
    {
      status: 'Pickup',
      description: 'Upcoming',
      date: '',
      completed: false,
    },
    {
      status: 'Completed',
      description: '',
      date: '',
      completed: false,
      isLast: true,
    },
  ];

  return (
    <MainView topSafe={true} bottomSafe={true} backgroundColor={colors.background}>
      <CustomHeader title="Track Your Order" showBack={true} />
      <View style={styles.row}>
        <View style={styles.tickCircle}>
          <Check size={s(14)} color="#fff" strokeWidth={3} />
        </View>
        <Text style={styles.orderText}>
          Booking Confirmed!
        </Text>
      </View>
      <Text style={styles.orderDescription}>
        Your booking has been successfully confirmed.
        The vendor will contact you soon.
      </Text>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContainer}>
        <View style={styles.timelineContainer}>
          {trackingData.map((item, index) => (
            <View key={index} style={styles.timelineItem}>
              <View style={styles.timelineLeft}>
                <View style={styles.iconContainer}>
                  {item.completed ? (
                    <View style={styles.tickCircle}>
                      <Check size={s(14)} color="#fff" strokeWidth={3} />
                    </View>
                  ) : (
                    <Circle size={s(20)} color={colors.textSecondary || '#ccc'} />
                  )}
                </View>
                {!item.isLast && (
                  <View style={[
                    styles.timelineLine,
                    { backgroundColor: item.completed ? ('#2F62A1') : (colors.border || '#eee') }
                  ]} />
                )}
              </View>
              <View style={styles.timelineContent}>
                <Text style={styles.statusTitle}>{item.status}</Text>
                {item.description ? <Text style={styles.statusDescription}>{item.description}</Text> : null}
                {item.date ? <Text style={styles.statusDate}>{item.date}</Text> : null}
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </MainView>
  );
};

const getStyles = (colors) => StyleSheet.create({
  scrollContainer: {
    paddingHorizontal: s(20),
    paddingBottom: vs(30),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: vs(20),
    marginHorizontal: s(20),
  },
  tickCircle: {
    width: s(20),
    height: s(20),
    borderRadius: s(12),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1F835F',
  },
  orderText: {
    fontSize: fs(14),
    fontFamily: Fonts.InterSemiBold,
    color: colors.textPrimary,
    marginLeft: s(10),
  },
  orderDescription: {
    fontSize: fs(14),
    fontFamily: Fonts.InterRegular,
    color: colors.textMuted,
    marginHorizontal: s(25),
    marginTop: vs(10),
  },
  timelineContainer: {
    marginTop: vs(20),
    paddingLeft: s(10),
  },
  timelineItem: {
    flexDirection: 'row',
    minHeight: vs(80),
  },
  timelineLeft: {
    alignItems: 'center',
    marginRight: s(15),
    width: s(24),
    // backgroundColor: 'red',
  },
  iconContainer: {
    zIndex: 1,
    backgroundColor: colors.background,
    // paddingVertical: vs(2),
  },
  timelineLine: {
    width: s(2),
    flex: 1,
    marginTop: vs(-2), // Pull up to connect
    marginBottom: vs(-2),
    positon: 'absolute',
    zIndex: 0,
  },
  timelineContent: {
    flex: 1,
    paddingBottom: vs(30),
  },
  statusTitle: {
    fontSize: fs(14),
    fontFamily: Fonts.InterSemiBold,
    color: colors.textPrimary,
    marginBottom: vs(4),
  },
  statusDescription: {
    fontSize: fs(12),
    color: colors.textSecondary,
    fontFamily: Fonts.InterRegular,
    marginBottom: vs(4),
  },
  statusDate: {
    fontSize: fs(10),
    color: colors.textSecondary,
    fontFamily: Fonts.InterRegular,
    opacity: 0.7,
  },
});

export default OrderTracking;