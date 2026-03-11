import React, { useMemo, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Check, Star, FileText, ChevronDown, Home, User, Download, Plus, Minus } from 'lucide-react-native';
import MainView from '../../../shared/components/layout/MainView';
import CustomHeader from '../../../shared/components/layout/CustomHeader';
import { useTheme } from '../../../shared/context/ThemeContext';
import { Fonts, fs, s, vs } from '../../../shared/constant';
import { dummyImage, Icon } from '../../../shared/constant/images';

const OrderDetails = ({ navigation }) => {
  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);

  // State to track quantities for each recommended item
  const [quantities, setQuantities] = useState({});

  const handleAdd = (itemId) => {
    setQuantities((prev) => ({ ...prev, [itemId]: 1 }));
  };

  const handleIncrement = (itemId) => {
    setQuantities((prev) => ({ ...prev, [itemId]: (prev[itemId] || 0) + 1 }));
  };

  const handleDecrement = (itemId) => {
    setQuantities((prev) => {
      const currentQty = prev[itemId] || 0;
      if (currentQty <= 1) {
        const newState = { ...prev };
        delete newState[itemId];
        return newState;
      }
      return { ...prev, [itemId]: currentQty - 1 };
    });
  };

  return (
    <MainView topSafe bottomSafe style={{ backgroundColor: colors.gray50 || '#F3F4F6' }}>
      <CustomHeader title="Order Details" showBack />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: vs(30) }}
      >

        {/* PRODUCT INFO */}
        <View style={styles.productSection}>
          <Image
            source={dummyImage.yourOrder01} // Ensure this image exists or use a placeholder
            style={styles.productImage}
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.productName}>
              TMT Steel Rods (12 mm)
            </Text>
            <Text style={styles.productQty}>8 pcs</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={styles.orderId}>
                Order ID #ORD-CT-104582
              </Text>
              <TouchableOpacity>
                <Image
                  source={Icon.copyIcon}
                  style={{ width: s(12), height: s(12), marginLeft: s(6), marginTop: vs(12), tintColor: colors.textSecondary }}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* DELIVERY STATUS */}
        <View style={styles.deliveryCard}>
          <View style={styles.deliveryHeader}>
            <Text style={styles.deliveryTitle}>
              Delivered, dec 25, 2025
            </Text>
            <View style={styles.tickCircle}>
              <Check size={s(14)} color="#fff" strokeWidth={3} />
            </View>
          </View>

          <Text style={styles.deliverySub}>
            Your item has been delivered
          </Text>

          <View style={styles.progressContainer}>
            <View style={styles.smallCircle}>
              <Check size={s(10)} color="#fff" strokeWidth={3} />
            </View>
            <View style={styles.progressLine} />
            <View style={styles.smallCircle}>
              <Check size={s(10)} color="#fff" strokeWidth={3} />
            </View>
          </View>

          <View style={styles.timelineRow}>
            <View>
              <Text style={styles.timelineLabel}>
                Order Confirmed
              </Text>
              <Text style={styles.timelineDate}>
                Dec 25, 2025
              </Text>
            </View>

            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.timelineLabel}>
                Delivered
              </Text>
              <Text style={styles.timelineDate}>
                Dec 30, 2025
              </Text>
            </View>
          </View>

          <TouchableOpacity onPress={() => navigation.navigate('OrderTracking')}>
            <Text style={styles.seeAll}>
              See all updates
            </Text>
          </TouchableOpacity>
        </View>

        {/* RATE */}
        <Text style={styles.sectionHeading}>
          Rate your experience
        </Text>

        <Pressable style={styles.rateCard} onPress={() => navigation.navigate('RatingScreen')}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: vs(4) }}>
            <Image
              source={Icon.reviewIconOfOrder}
              style={{ width: s(16), height: s(16), marginRight: s(6) }}
              resizeMode="contain"
            />
            <Text style={[styles.rateText, { marginBottom: 0 }]}>
              Rate the product
            </Text>
          </View>
          <View style={styles.rateRow}>
            <View style={{ flexDirection: 'row', gap: s(6) }}>
              {[1, 2, 3, 4, 5].map(i => (
                <Star key={i} size={s(18)} fill={colors.border} color={colors.border} />
              ))}
            </View>
          </View>
        </Pressable>

        {/* YOU MAY ALSO LIKE */}
        <Text style={styles.sectionHeading}>
          You may also like
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: s(16) }}
        >
          {[1, 2, 3, 4].map((item) => {
            const qty = quantities[item] || 0;
            return (
              <View key={item} style={styles.recCard}>
                <View style={styles.imageWrapper}>
                  <Image
                    source={dummyImage.cement2}
                    style={styles.recImage}
                    resizeMode="contain"
                  />
                  {qty === 0 ? (
                    <TouchableOpacity
                      style={styles.absAddBtn}
                      onPress={() => handleAdd(item)}
                    >
                      <Text style={styles.absAddText}>Add</Text>
                    </TouchableOpacity>
                  ) : (
                    <View style={styles.absQtyContainer}>
                      <TouchableOpacity onPress={() => handleDecrement(item)} style={styles.qtyBtn}>
                        <Minus size={s(12)} color={colors.primary} />
                      </TouchableOpacity>
                      <Text style={styles.qtyText}>{qty}</Text>
                      <TouchableOpacity onPress={() => handleIncrement(item)} style={styles.qtyBtn}>
                        <Plus size={s(12)} color={colors.primary} />
                      </TouchableOpacity>
                    </View>
                  )}
                </View>

                <Text style={styles.recTitle} numberOfLines={1}>
                  Royale Luxury Emulsion
                </Text>

                <View style={styles.brandRow}>
                  <Text style={styles.recBrand}>Asian Paint</Text>
                  <View style={styles.ratingBadge}>
                    <Text style={styles.ratingText}>4.5</Text>
                    <Star size={s(8)} fill="#fff" color="#fff" style={{ marginLeft: 2 }} />
                  </View>
                </View>

                <View style={styles.priceRow}>
                  <Text style={styles.price}>₹400</Text>
                  <Text style={styles.oldPrice}>₹600</Text>
                </View>
                <Text style={styles.subText}>Matte • Washable • 5L</Text>
              </View>
            );
          })}
        </ScrollView>

        {/* DELIVERY DETAILS */}
        <Text style={styles.sectionHeading}>
          Delivery Details
        </Text>

        <View style={styles.simpleCard}>
          <View style={styles.detailRow}>
            <Home size={s(18)} color={colors.textSecondary} style={{ marginTop: vs(2) }} />
            <View style={styles.detailTextContainer}>
              <Text style={styles.detailLabel} numberOfLines={1}>
                Home <Text style={styles.detailValue} >Hig 57 near triven collection Bhopal wkjdhkjefwefiu2egfihewhjue weuegfuy3gfiuer yfiey feifru f of0eo cqdwcyy 9ew</Text>
              </Text>
            </View>
          </View>

          <View style={[styles.detailRow, { marginTop: vs(12) }]}>
            <User size={s(18)} color={colors.textSecondary} style={{ marginTop: vs(2) }} />
            <View style={styles.detailTextContainer}>
              <Text style={styles.detailLabel}>
                Anjali Sahu <Text style={styles.detailValue}>9876543210</Text>
              </Text>
            </View>
          </View>
        </View>

        {/* PRICE DETAILS */}
        <Text style={styles.sectionHeading}>
          Price Details
        </Text>

        <View style={styles.priceCard}>

          <View style={styles.rowBetween}>
            <Text style={styles.label}>Listing price</Text>
            <Text style={[styles.value, { textDecorationLine: 'line-through', color: '#6B7280' }]}>
              ₹275
            </Text>
          </View>

          <View style={styles.rowBetween}>
            <Text style={styles.label}>Special price</Text>
            <Text style={styles.value}>₹212</Text>
          </View>

          <View style={styles.rowBetween}>
            <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={styles.label}>Total fees</Text>
              <ChevronDown size={s(14)} color={colors.textSecondary} style={{ marginLeft: s(4) }} />
            </TouchableOpacity>
            <Text style={styles.value}>₹4</Text>
          </View>

          <View style={styles.dashedDivider} />

          <View style={styles.rowBetween}>
            <Text style={styles.totalLabel}>
              Total Amount
            </Text>
            <Text style={styles.totalValue}>
              ₹216
            </Text>
          </View>

          <View style={styles.rowBetween}>
            <Text style={styles.label}>
              Payment method
            </Text>
            <Text style={styles.value}>
              UPI
            </Text>
          </View>

          <TouchableOpacity style={styles.invoiceBtn}>
            <Image
              source={Icon.invoiceIcon}
              style={{ width: s(16), height: s(16), tintColor: colors.textSecondary }}
              resizeMode="contain"
            />
            <Text style={styles.invoiceText}>
              Download Invoice
            </Text>
          </TouchableOpacity>

        </View>

      </ScrollView>
    </MainView>
  );
};

const getStyles = (colors) =>
  StyleSheet.create({
    productSection: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: s(16),
      borderBottomLeftRadius: s(20),
      borderBottomRightRadius: s(20),
    },

    productImage: {
      width: s(72),
      height: s(72),
      borderRadius: s(12),
      marginRight: s(14),
    },

    productName: {
      fontSize: fs(14),
      fontFamily: Fonts.InterMedium,
      color: colors.textPrimary,
    },

    productQty: {
      fontSize: fs(12),
      color: colors.textSecondary,
      marginTop: vs(2),
      fontFamily: Fonts.InterRegular,
    },

    orderId: {
      fontSize: fs(12),
      color: colors.textMuted,
      marginTop: vs(12),
      fontFamily: Fonts.InterRegular,
    },

    deliveryCard: {
      marginTop: vs(10),
      marginHorizontal: s(14),
      padding: s(12),
      borderRadius: s(10),
      borderWidth: 1,
      borderColor: colors.blue || '#60A5FA',
      backgroundColor: colors.surface,
    },

    deliveryHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },

    deliveryTitle: {
      fontSize: fs(14),
      fontFamily: Fonts.InterSemiBold,
      color: colors.success,
    },

    tickCircle: {
      width: s(20),
      height: s(20),
      borderRadius: s(12),
      backgroundColor: colors.success,
      justifyContent: 'center',
      alignItems: 'center',
    },

    deliverySub: {
      fontSize: fs(11),
      color: colors.textPrimary,
      marginTop: vs(2),
      fontFamily: Fonts.InterRegular,
    },

    progressContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: vs(12),
    },

    progressLine: {
      flex: 1,
      height: 1.6,
      borderRadius: s(12),
      backgroundColor: colors.success || '#16A34A',
      marginHorizontal: s(6),
    },

    smallCircle: {
      width: s(14),
      height: s(14),
      borderRadius: s(12),
      backgroundColor: colors.success,
      justifyContent: 'center',
      alignItems: 'center',
    },

    timelineRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      borderBottomWidth: 1,
      borderBottomColor: colors.border || '#f0f0f0',
      paddingBottom: vs(12),
    },

    timelineLabel: {
      fontSize: fs(10),
      color: colors.textSecondary,
      fontFamily: Fonts.InterMedium,
    },

    timelineDate: {
      fontSize: fs(11),
      color: colors.textMuted,
      marginTop: vs(1),
      fontFamily: Fonts.InterRegular,
    },

    seeAll: {
      textAlign: 'center',
      marginTop: vs(14),
      color: colors.primary,
      fontSize: fs(12),
      fontFamily: Fonts.InterMedium,
    },

    sectionHeading: {
      fontSize: fs(14),
      color: colors.textPrimary,
      fontFamily: Fonts.InterSemiBold,
      marginHorizontal: s(16),
      marginTop: vs(12),
      marginBottom: vs(8),
    },

    rateCard: {
      borderColor: colors.border,
      borderWidth: 1,
      borderRadius: s(10),
      marginHorizontal: s(16),
      padding: s(10),
      marginBottom: vs(10),
    },

    rateText: {
      fontSize: fs(12),
      color: colors.textPrimary,
      fontFamily: Fonts.InterMedium,
      marginBottom: vs(4),
    },

    rateRow: {
      borderColor: colors.border,
      borderWidth: 1,
      borderRadius: s(10),
      padding: s(12),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    // REC CARD STYLES
    recCard: {
      width: s(160),
      marginRight: s(14),
      borderRadius: s(6),
      padding: s(10),
    },
    imageWrapper: {
      position: 'relative',
      marginBottom: vs(6),
      borderRadius: s(8),
      borderWidth: 1,
      borderColor: colors.border,
      elevation: 1,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.06,
      shadowRadius: 6,
    },
    recImage: {
      width: '100%',
      height: s(100),
      backgroundColor: colors.background,
      borderRadius: s(8),
    },
    absAddBtn: {
      position: 'absolute',
      bottom: -6,
      right: -s(10),
      backgroundColor: colors.surface,
      borderWidth: 1.4,
      borderColor: colors.primary,
      paddingHorizontal: s(13),
      paddingVertical: vs(3),
      borderRadius: s(5),
    },
    absAddText: {
      color: colors.primary,
      fontSize: fs(12),
      fontFamily: Fonts.InterSemiBold,
    },
    absQtyContainer: {
      position: 'absolute',
      bottom: -12,
      right: s(4),
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.primary,
      borderRadius: s(8),
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: s(6),
      paddingVertical: vs(3),
      // Container Shadow
      elevation: 3,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 3,
    },
    qtyBtn: {
      padding: s(4),
    },
    qtyText: {
      fontSize: fs(12),
      fontFamily: Fonts.InterSemiBold,
      color: colors.primary,
      marginHorizontal: s(4),
    },
    recTitle: {
      fontSize: fs(13),
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
      marginTop: vs(6),
    },
    brandRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: vs(2),
    },
    recBrand: {
      fontSize: fs(11),
      color: colors.textSecondary,
      fontFamily: Fonts.InterRegular,
      marginRight: s(6),
    },
    ratingBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#FACC15', // Yellow
      paddingHorizontal: s(3),
      paddingVertical: vs(0.5),
      borderRadius: s(4),
    },
    ratingText: {
      fontSize: fs(10),
      fontFamily: Fonts.InterBold,
      color: '#fff',
      marginRight: 1,
    },
    priceRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: vs(4),
    },
    price: {
      fontSize: fs(13),
      fontFamily: Fonts.InterBold,
      color: colors.textPrimary,
    },
    oldPrice: {
      fontSize: fs(11),
      textDecorationLine: 'line-through',
      marginLeft: s(6),
      color: colors.textMuted,
      fontFamily: Fonts.InterRegular,
    },
    subText: {
      fontSize: fs(10),
      color: colors.textMuted,
      marginTop: vs(2),
      fontFamily: Fonts.InterRegular,
    },
    // DELIVERY DETAILS STYLES
    simpleCard: {
      borderColor: colors.border,
      borderWidth: 1,
      borderRadius: s(10),
      backgroundColor: colors.card,
      marginHorizontal: s(16),
      padding: s(16),
      marginBottom: vs(10),
    },
    detailRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',


    },
    detailTextContainer: {
      marginLeft: s(10),
      flex: 1,
      marginTop: vs(3)
    },
    detailLabel: {
      fontSize: fs(13),
      color: colors.textPrimary,
      fontFamily: Fonts.InterSemiBold,
    },
    detailValue: {
      fontFamily: Fonts.InterRegular,
      color: colors.textSecondary,
    },
    // PRICE CARD STYLES
    priceCard: {
      borderColor: colors.border,
      borderWidth: 1,
      borderRadius: s(10),
      backgroundColor: colors.card,
      marginHorizontal: s(16),
      padding: s(16),
      marginBottom: vs(20),
    },
    rowBetween: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: vs(10),
    },
    label: {
      fontSize: fs(13),
      color: colors.textSecondary,
      fontFamily: Fonts.InterRegular,
    },
    value: {
      fontSize: fs(13),
      color: colors.textPrimary,
      fontFamily: Fonts.InterMedium,
    },
    dashedDivider: {
      borderWidth: 0.5,
      borderColor: colors.border,
      borderStyle: 'dashed',
      marginVertical: vs(8),
    },
    totalLabel: {
      fontSize: fs(14),
      fontFamily: Fonts.InterBold,
      color: colors.textPrimary,
    },
    totalValue: {
      fontSize: fs(14),
      fontFamily: Fonts.InterBold,
      color: colors.textPrimary,
    },
    invoiceBtn: {
      marginTop: vs(12),
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: s(8),
      paddingVertical: vs(10),
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors.surface,
    },
    invoiceText: {
      marginLeft: s(8),
      fontSize: fs(13),
      fontFamily: Fonts.InterMedium,
      color: colors.textPrimary,
    },
  });

export default OrderDetails;