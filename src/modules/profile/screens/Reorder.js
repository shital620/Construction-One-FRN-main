import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, Image, TextInput, Pressable } from 'react-native';
import MainView from '../../../shared/components/layout/MainView';
import CustomHeader from '../../../shared/components/layout/CustomHeader';
import { Images, s, vs, fs, Fonts } from '../../../shared/constant';
import { useTheme } from '../../../shared/context/ThemeContext';
import { Search, Mic, MoreVertical } from 'lucide-react-native';
import { dummyImage } from '../../../shared/constant/images';

const Reorder = ({ navigation }) => {
  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const [searchText, setSearchText] = useState('');

  const reorderItems = [
    {
      id: '1',
      vendorName: 'BuildRight Material',
      location: 'Bhopal MP',
      itemName: 'OPC 53 Grade Cement - 50kg(1Bag)',
      image: dummyImage.cement,
    },
    {
      id: '2',
      vendorName: 'BuildRight Material',
      location: 'Bhopal MP',
      itemName: 'OPC 53 Grade Cement - 50kg(1Bag)',
      image: dummyImage.yourOrder01, // Using another image for variety
    },
    {
      id: '3',
      vendorName: 'BuildRight Material',
      location: 'Bhopal MP',
      itemName: 'OPC 53 Grade Cement - 50kg(1Bag)',
      image: dummyImage.yourOrder02,
    },
    {
      id: '4',
      vendorName: 'BuildRight Material',
      location: 'Bhopal MP',
      itemName: 'OPC 53 Grade Cement - 50kg(1Bag)',
      image: dummyImage.yourOrder03,
    },
  ];

  const renderItem = ({ item }) => (
    <Pressable style={styles.card} onPress={() => navigation.navigate('ProductDetail')}>
      <View style={styles.cardHeader}>
        <Image source={item.image} style={styles.productImage} resizeMode="cover" />

        <View style={styles.infoContainer}>
          <View style={styles.vendorRow}>
            <Text style={styles.vendorName}>{item.vendorName}</Text>
            {/* <TouchableOpacity hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
              <MoreVertical size={s(16)} color={colors.textMuted} />
            </TouchableOpacity> */}
          </View>
          <Text style={styles.location}>{item.location}</Text>
          <Text style={styles.seeMore}>See more</Text>
        </View>
      </View>

      {/* <View style={styles.divider} /> */}

      <View style={styles.footerRow}>
        <Text style={styles.itemName} numberOfLines={1}>{item.itemName}</Text>
        <Pressable style={styles.reorderBtn} onPress={() => navigation.navigate('ProductDetail')}>
          <Text style={styles.reorderBtnText}>Reorder</Text>
        </Pressable>
      </View>
    </Pressable>
  );

  return (
    <MainView topSafe bottomSafe style={{ backgroundColor: colors.surface }}>
      <CustomHeader title="Your Orders" showBack />

      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Search size={s(18)} color={colors.textPrimary} />
          <TextInput
            style={styles.input}
            placeholder="Search"
            placeholderTextColor={colors.textMuted}
            value={searchText}
            onChangeText={setSearchText}
          />
          <Mic size={s(18)} color={colors.textMuted} />
        </View>
      </View>

      <FlatList
        data={reorderItems}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </MainView>
  );
};

export default Reorder;

const getStyles = (colors) => StyleSheet.create({
  searchContainer: {
    paddingHorizontal: s(16),
    marginTop: vs(12),
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: s(30),
    paddingHorizontal: s(16),
    height: vs(44),
    borderWidth: 1,
    borderColor: colors.border,
  },
  input: {
    flex: 1,
    marginHorizontal: s(10),
    fontFamily: Fonts.InterRegular,
    fontSize: fs(14),
    color: colors.textPrimary,
  },
  listContainer: {
    marginTop: vs(16),
    paddingHorizontal: s(16),
    paddingBottom: vs(20),
  },
  // CARD
  card: {
    backgroundColor: colors.card,
    borderRadius: s(12),
    padding: s(10),
    marginBottom: vs(16),
    // Shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 8,
  },
  cardHeader: {
    flexDirection: 'row',
  },
  productImage: {
    width: s(80),
    height: s(60),
    borderRadius: s(5),
    marginRight: s(12),
    backgroundColor: colors.gray100,
  },
  infoContainer: {
    flex: 1,
  },
  vendorRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
    marginBottom: vs(2),
  },
  seeMore: {
    fontSize: fs(11),
    fontFamily: Fonts.InterRegular,
    color: colors.textMuted, 
    textDecorationLine: 'underline',
  },
  divider: {
    height: 1,
    backgroundColor: colors.gray50,
    marginVertical: vs(6),
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: vs(5),
  },
  itemName: {
    fontSize: fs(11),
    fontFamily: Fonts.InterRegular,
    color: colors.textSecondary,
    flex: 1,
    marginRight: s(10),
  },
  reorderBtn: {
    backgroundColor: colors.primary,
    borderRadius: s(10),
    paddingVertical: vs(10),
    paddingHorizontal: s(16),
  },
  reorderBtnText: {
    fontSize: fs(13),
    fontFamily: Fonts.MontserratSemiBold,
    color: colors.background,
  }

});