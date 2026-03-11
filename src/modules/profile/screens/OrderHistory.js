import React, { useMemo } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, Image } from 'react-native';
import MainView from '../../../shared/components/layout/MainView';
import CustomHeader from '../../../shared/components/layout/CustomHeader';
import EmptyState from '../../../shared/components/common/EmptyState';
import { Images, s, vs, fs, Fonts } from '../../../shared/constant';
import { useTheme } from '../../../shared/context/ThemeContext';
import { CheckCircle, XCircle, RotateCcw } from 'lucide-react-native';
import Button from '../../../shared/components/common/Button';

const OrderHistory = ({ navigation }) => {
  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);

  // Dummy Data matching the image
  const orders = [
   {
    id: '1',
    vendor: 'Shree Ganesh Hardware',
    location: 'Near Hanuman Mandir, Jhotwara, Jaipur',
    status: 'Completed',
    items: [
      { name: 'Cement (Bag)', qty: '10 bags' },
      { name: 'Sand (Truck)', qty: '1 truck' },
    ],
    moreItems: 2,
    date: '12 Feb 2024',
    total: '₹15,000',
  },
  {
    id: '2',
    vendor: 'Krishna Bricks Supplier',
    location: 'Sanganer Road, Jaipur',
    status: 'Cancelled',
    items: [
      { name: 'Bricks (Pcs)', qty: '5000' },
    ],
    moreItems: 0,
    date: '05 Feb 2024',
    total: '₹25,000',
  },
  {
    id: '3',
    vendor: 'Rajasthan Tiles Mart',
    location: 'Tonk Road, Jaipur',
    status: 'Returned',
    items: [
      { name: 'Tiles (Box)', qty: '20 boxes' },
      { name: 'Adhesive (Bag)', qty: '5 bags' },
    ],
    moreItems: 1,
    date: '28 Jan 2024',
    total: '₹12,500',
  },
  {
    id: '4',
    vendor: 'Shree Ganesh Hardware',
    location: 'Near Hanuman Mandir, Jhotwara, Jaipur',
    status: 'Completed',
    items: [
      { name: 'Cement (Bag)', qty: '10 bags' },
      { name: 'Sand (Truck)', qty: '1 truck' },
    ],
    moreItems: 2,
    date: '12 Feb 2024',
    total: '₹15,000',
  },
  {
    id: '5',
    vendor: 'Krishna Bricks Supplier',
    location: 'Sanganer Road, Jaipur',
    status: 'Cancelled',
    items: [
      { name: 'Bricks (Pcs)', qty: '5000' },
    ],
    moreItems: 0,
    date: '05 Feb 2024',
    total: '₹25,000',
  },
  {
    id: '6',
    vendor: 'Rajasthan Tiles Mart',
    location: 'Tonk Road, Jaipur',
    status: 'Returned',
    items: [
      { name: 'Tiles (Box)', qty: '20 boxes' },
      { name: 'Adhesive (Bag)', qty: '5 bags' },
    ],
    moreItems: 1,
    date: '28 Jan 2024',
    total: '₹12,500',
  },
  ];

  const renderStatus = (status) => {
    let color = colors.success;
    let Icon = CheckCircle;

    if (status === 'Cancelled') {
      color = colors.danger;
      Icon = XCircle;
    } else if (status === 'Returned') {
      color = '#F97316'; 
      Icon = RotateCcw;
    }

    return (
      <View style={styles.statusContainer}>
        <Text style={[styles.statusText, { color }]}>{status}</Text>
        <Icon size={s(14)} color={color} style={{ marginLeft: s(4) }} fill={color === colors.success ? colors.success : 'transparent'} stroke={color === colors.success ? '#fff' : color} strokeWidth={2.5} />
        {/* Logic for fill/stroke to match 'Check' inside circle vs regular icons if needed. 
                For CheckCircle filled: fill=color, stroke=white. 
                For others: color is enough usually.
            */}
      </View>
    );
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.cardHeader}>
        <View>
          <Text style={styles.vendorName}>{item.vendor}</Text>
          <Text style={styles.location}>{item.location}</Text>
        </View>
        {renderStatus(item.status)}
      </View>

      {/* Items */}
      <View style={styles.itemsContainer}>
        {item.items.map((prod, index) => (
          <View key={index} style={styles.itemRow}>
            <View style={styles.qtyBadge}>
              <Text style={styles.qtyText}>{prod.qty}</Text>
            </View>
            <Text style={styles.itemName}>{prod.name}</Text>
          </View>
        ))}
        {item.moreItems > 0 && (
          <Text style={styles.moreItems}>& {item.moreItems}more</Text>
        )}
      </View>

      <Button style={{height: vs(40), marginHorizontal: s(12)}} title="Rate Order" onPress={() => navigation.navigate('RatingScreen')} /> 

      {/* Footer */}
      <Text style={styles.footerText}>
        Ordered: {item.date} | Bill Total: <Text style={styles.totalText}>{item.total}</Text>
      </Text>
    </View>
  );

  return (
    <MainView topSafe bottomSafe style={{ backgroundColor: colors.surface }}>
      <CustomHeader title="Order History" showBack />

      <FlatList
        data={orders}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <EmptyState
              title="“Your order history is empty”"
              subtitle="All your previous orders will appear here after they are completed."
              image={Images.emptyOrder}
            />
            <Button style={{width: '50%', marginTop: vs(20)}} title="Start Ordering" onPress={() => navigation.replace('BottomTab')} />
          </View>
        }
      />
    </MainView>
  );
};

export default OrderHistory;

const getStyles = (colors) => StyleSheet.create({
  listContainer: {
    paddingHorizontal: s(16),
    paddingBottom: vs(20),
    paddingTop: vs(10), 
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // CARD
  card: {
    backgroundColor: colors.card,
    borderRadius: s(12),
    marginBottom: vs(16),
    // Shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: 'transparent', 
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    backgroundColor: colors.gray50,
    paddingHorizontal: s(12),
    paddingVertical: vs(12),
    marginVertical: vs(2),
    marginHorizontal: s(2),
    borderTopLeftRadius: s(10),
    borderTopRightRadius: s(10),
  },
  vendorName: {
    fontSize: fs(14),
    fontFamily: Fonts.InterBold,
    color: colors.textPrimary,
  },
  location: {
    fontSize: fs(12),
    fontFamily: Fonts.InterRegular,
    color: colors.textSecondary,
    marginTop: vs(2),
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white, 
  },
  statusText: {
    fontSize: fs(12),
    fontFamily: Fonts.InterBold,
  },
  // ITEMS
  itemsContainer: {
    marginVertical: vs(12),
  paddingHorizontal: s(12),
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: vs(8),
  },
  qtyBadge: {
    backgroundColor: colors.gray100,
    borderRadius: s(4),
    paddingHorizontal: s(6),
    paddingVertical: vs(2),
    marginRight: s(8),
  },
  qtyText: {
    fontSize: fs(11),
    fontFamily: Fonts.InterMedium,
    color: colors.textPrimary,
  },
  itemName: {
    fontSize: fs(13),
    fontFamily: Fonts.InterRegular,
    color: colors.textPrimary,
  },
  moreItems: {
    fontSize: fs(10),
    fontFamily: Fonts.InterRegular,
    color: colors.textMuted,
    textDecorationLine: 'underline',
    // marginTop: vs(2),
  },
  footerText: {
    paddingHorizontal: s(12),
    marginTop: vs(10),
    marginBottom: vs(6),
    fontSize: fs(10),
    fontFamily: Fonts.InterRegular,
    color: colors.textMuted,
  },
  totalText: {
    fontSize: fs(11),
    fontFamily: Fonts.InterMedium,
    color: colors.textPrimary,
  },

});