import React, { useMemo } from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import CustomHeader from '../../../shared/components/layout/CustomHeader';
import MainView from '../../../shared/components/layout/MainView';
import EmptyState from '../../../shared/components/common/EmptyState';
import { Fonts, fs, Images, s, vs } from '../../../shared/constant';
import { useTheme } from '../../../shared/context/ThemeContext';
import { ChevronRight } from 'lucide-react-native';
import { dummyImage } from '../../../shared/constant/images';

const YourOrder = ({ navigation }) => {
  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const insets = useSafeAreaInsets();

  // Dummy data for visualization - set to empty array to test EmptyState
  const orders = [
    {
      id: '1',
      status: 'Delivered on Oct 14, 2025',
      items: '8 pcs - TMT Steel Rods (12 mm)',
      rating: 4,
      image: dummyImage.yourOrder01,
    },
    {
      id: '2',
      status: 'Delivered on Nov 6, 2025',
      items: 'Paint & Hardware World',
      rating: 5,
      image: dummyImage.yourOrder02,
    },
    {
      id: '3',
      status: 'Delivered on Sep 14, 2025',
      items: 'Sand / Aggregate - Bags',
      rating: 4,
      image: dummyImage.yourOrder03,
    }
  ];

  // Toggle this to test empty state
  const showEmptyState = false;

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.orderItem}
      onPress={() => navigation.navigate('OrderDetails', { orderId: item.id })}
    >
      <Image source={item.image || dummyImage.yourOrder01} style={styles.orderImage} resizeMode="cover" />
      <View style={styles.orderDetails}>
        <Text style={styles.orderStatus}>{item.status}</Text>
        <Text style={styles.orderItems} numberOfLines={1}>{item.items}</Text>
        <View style={styles.ratingContainer}>
          {[1, 2, 3, 4, 5].map((star) => (
            <Text key={star} style={{ color: star <= item.rating ? '#FFD700' : '#E0E0E0', fontSize: fs(16) }}>★</Text>
          ))}
        </View>
        <Text style={styles.rateText}>Rate this product now</Text>
      </View>
      <ChevronRight size={s(20)} color={colors.textSecondary} />
    </TouchableOpacity>
  );

  return (
    <MainView topSafe={true} bottomSafe={true} >
      <CustomHeader title="Your Orders" showBack={true} />

      {orders.length === 0 || showEmptyState ? (
        <EmptyState
          title="“No active orders”"
          subtitle="Your current and ongoing orders will appear here once you place an order."
          image={Images.emptyOrder}
        />
      ) : (
        <FlatList
          data={orders}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      )}
    </MainView>
  );
};

const getStyles = (colors) => StyleSheet.create({
  listContainer: {
    paddingTop: vs(20),
    paddingBottom: vs(20),
  },
  orderItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.surface || '#fff',
    padding: s(14),
    // marginBottom: vs(15),

    borderTopWidth: 1,
    borderTopColor: colors.gray300 || '#f0f0f0',
    borderBottomWidth: 0.3,
    borderBottomColor: colors.gray300 || '#f0f0f0',
  },
  orderImage: {
    width: s(65),
    height: s(70),
    borderRadius: s(8),
    marginRight: s(15),
    backgroundColor: '#f5f5f5',
  },
  orderDetails: {
    flex: 1,
  },
  orderStatus: {
    fontSize: fs(14),
    fontFamily: Fonts.InterSemiBold,
    color: colors.textPrimary || '#333',
    marginBottom: vs(2),
  },
  orderItems: {
    fontSize: fs(12),
    fontFamily: Fonts.InterRegular,
    color: colors.textSecondary || '#666',
    marginBottom: vs(4),
  },
  ratingContainer: {
    flexDirection: 'row',
    marginBottom: vs(2),
  },
  rateText: {
    fontSize: fs(10),
    fontFamily: Fonts.InterMedium,
    color: colors.textSecondary || '#999',
  },
});

export default YourOrder;