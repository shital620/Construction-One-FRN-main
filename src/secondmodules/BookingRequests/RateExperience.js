import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  TextInput,
  FlatList,
} from "react-native";
import Ionicons from "@react-native-vector-icons/ionicons";
import ImagePicker from "react-native-image-crop-picker";

import { useTheme } from "../../shared/context/ThemeContext";
import { FONTS, fs } from "../../shared/constant";
import { dummyImage } from "../../shared/constant/images";
import CustomHeader from "../../shared/components/layout/CustomHeader";
import { useNavigation } from "@react-navigation/native";
import MainView from '../../shared/components/layout/MainView'


const RateExperience = () => {
  const theme = useTheme();
  const { colors = {} } = theme || {};
  const styles = useMemo(() => getStyles(colors), [colors]);

  const [rating, setRating] = useState(4);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [reviewText, setReviewText] = useState("");
  const navigation = useNavigation();

  /* ================= Pick Images ================= */

  const pickImages = async () => {
    try {
      const images = await ImagePicker.openPicker({
        multiple: true,
        mediaType: "photo",
        compressImageQuality: 0.8,
      });

      setSelectedFiles((prev) => [...prev, ...images]);
    } catch (error) {
      console.log("Image selection cancelled");
    }
  };

  /* ================= Remove Image ================= */

  const removeImage = (index) => {
    setSelectedFiles((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  const renderSelectedImage = ({ item, index }) => (
    <View style={styles.imageWrapper}>
      <Image source={{ uri: item.path }} style={styles.selectedImage} />
      <TouchableOpacity
        style={styles.removeBtn}
        onPress={() => removeImage(index)}
      >
        <Ionicons name="close" size={14} color="#fff" />
      </TouchableOpacity>
    </View>
  );

  /* ================= Star Rating ================= */

  const renderStars = (value, setValue) => (
    <View style={{ flexDirection: "row" }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <TouchableOpacity key={star} onPress={() => setValue(star)}>
          <Ionicons
            name={star <= value ? "star" : "star-outline"}
            size={22}
            color={colors.primary}
            style={{ marginRight: 4 }}
          />
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <MainView topSafe bottomSafe>
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <CustomHeader title="Rate your experience" showBack />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        {/* ================= Question ================= */}
        <Text style={styles.question}>
          How was your experience with Rakesh Equipment Rentals?
        </Text>

        {/* ================= Vendor Card ================= */}
        <View style={styles.vendorCard}>
          <Image source={dummyImage.person1} style={styles.vendorImage} />

          <View style={{ flex: 1 }}>
            <Text style={styles.vendorName}>
              Architect Roshan Singh
            </Text>

            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Ionicons name="star" size={14} color="#FDB022" />
              <Text style={styles.vendorSub}>
                {" "}4.8 (20 reviews)
              </Text>
            </View>

            <Text style={styles.vendorSub}>Sector 9, Noida</Text>
            <Text style={styles.vendorDate}>
              Fri, Apr 26 - Mon, Apr 29
            </Text>
          </View>
        </View>

        {/* ================= Main Rating ================= */}
        <View style={styles.ratingCard}>
          {renderStars(rating, setRating)}
          <Text style={styles.ratingText}>Excellent</Text>
          <Text style={styles.tapText}>Tap a star to rate</Text>
        </View>

        {/* ================= Review Input ================= */}
        <Text style={styles.sectionTitle}>Leave a review</Text>

        <TextInput
          value={reviewText}
          onChangeText={setReviewText}
          placeholder="Share your feedback about the equipment and service..."
          placeholderTextColor={colors.textSecondary}
          style={styles.textArea}
          multiline
        />

        {/* ================= Category Ratings ================= */}
        <View style={styles.categoryRow}>
          <Text style={styles.categoryText}>Design Quality</Text>
          {renderStars(5, () => {})}
        </View>

        <View style={styles.categoryRow}>
          <Text style={styles.categoryText}>Technical Expertise</Text>
          {renderStars(4, () => {})}
        </View>

        <View style={styles.categoryRow}>
          <Text style={styles.categoryText}>Project Timeliness</Text>
          {renderStars(4, () => {})}
        </View>

        {/* ================= Add Photos ================= */}
        <View style={styles.addPhotosSection}>
          <Text style={styles.addPhotosTitle}>Add Photos</Text>

          {selectedFiles.length > 0 ? (
            <View>
              <FlatList
                data={selectedFiles}
                renderItem={renderSelectedImage}
                keyExtractor={(_, index) => index.toString()}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.selectedImagesList}
              />

              <TouchableOpacity
                style={styles.addMoreBtn}
                onPress={pickImages}
              >
                <Ionicons
                  name="add-circle-outline"
                  size={20}
                  color={colors.primary}
                />
                <Text style={styles.addMoreText}>Add More</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.uploadBox}
              onPress={pickImages}
            >
              <Ionicons
                name="camera-outline"
                size={20}
                color={colors.textPrimary}
              />
              <View style={{ marginLeft: 8 }}>
                <Text style={styles.uploadTitle}>Add Photos</Text>
                <Text style={styles.uploadSub}>
                  Upload Photos of the equipment/site
                </Text>
              </View>
            </TouchableOpacity>
          )}
        </View>

        {/* ================= Submit Button ================= */}
        <TouchableOpacity style={styles.submitBtn} onPress={() => navigation.navigate('Description')}>
          <Text style={styles.submitText}>Submit Review</Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
    </MainView>
  );
};

export default RateExperience;

/* ================= Styles ================= */

const getStyles = (colors) =>
  StyleSheet.create({
    container: { padding: 16 },

    question: {
      fontSize: fs(14),
      fontFamily: FONTS.InterMedium,
      color: colors.textPrimary,
      marginBottom: 14,
    },

    vendorCard: {
      flexDirection: "row",
      backgroundColor: colors.surface,
      padding: 12,
      borderRadius: 12,
      marginBottom: 16,
    },

    vendorImage: {
      width: 60,
      height: 60,
      borderRadius: 10,
      marginRight: 10,
    },

    vendorName: {
      fontSize: fs(14),
      fontFamily: FONTS.InterSemiBold,
      color: colors.textPrimary,
    },

    vendorSub: {
      fontSize: fs(11),
      color: colors.textSecondary,
      marginTop: 2,
      fontFamily: FONTS.InterRegular,
    },

    vendorDate: {
      fontSize: fs(10),
      color: colors.textSecondary,
      marginTop: 4,
      fontFamily: FONTS.InterSemiBold,

    },

    ratingCard: {
      backgroundColor: colors.surface,
      padding: 14,
      borderRadius: 12,
      alignItems: "center",
      marginBottom: 16,
    },

    ratingText: {
      marginTop: 8,
      fontFamily: FONTS.InterSemiBold,
      color: colors.success,
    },

    tapText: {
      fontSize: fs(10),
      color: colors.textSecondary,
      marginTop: 2,
      fontFamily:FONTS.InterSemiBold
    },

    sectionTitle: {
      fontSize: fs(13),
      fontFamily: FONTS.InterSemiBold,
      color: colors.textPrimary,
      marginBottom: 6,
    },

    textArea: {
      backgroundColor: colors.surface,
      borderRadius: 10,
      padding: 12,
      height: 100,
      color: colors.textPrimary,
      marginBottom: 16,

    },

    categoryRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 12,
    },

    categoryText: {
      fontSize: fs(12),
      color: colors.textPrimary,
      fontFamily: FONTS.InterRegular,
    },

    addPhotosSection: {
      backgroundColor: colors.surface,
      padding: 14,
      borderRadius: 16,
      marginTop: 16,
    },

    addPhotosTitle: {
      fontSize: fs(13),
      fontFamily: FONTS.InterSemiBold,
      color: colors.textPrimary,
      marginBottom: 12,
    },

    selectedImagesList: { paddingBottom: 10 },

    imageWrapper: {
      position: "relative",
      marginRight: 10,
    },

    selectedImage: {
      width: 70,
      height: 70,
      borderRadius: 12,
    },

    removeBtn: {
      position: "absolute",
      top: -6,
      right: -6,
      backgroundColor: colors.primary,
      borderRadius: 12,
      padding: 4,
    },

    addMoreBtn: {
      flexDirection: "row",
      alignItems: "center",
      marginTop: 8,
    },

    addMoreText: {
      marginLeft: 6,
      color: colors.primary,
      fontFamily: FONTS.InterSemiBold,
    },

    uploadBox: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.background,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 12,
      padding: 14,
    },

    uploadTitle: {
      fontFamily: FONTS.InterSemiBold,
      color: colors.textPrimary,
      fontSize: fs(12),
    },

    uploadSub: {
      fontFamily: FONTS.InterRegular,
      color: colors.textSecondary,
      fontSize: fs(10),
    },

    submitBtn: {
      backgroundColor: colors.primary,
      paddingVertical: 14,
      borderRadius: 25,
      alignItems: "center",
      marginTop: 20,
    },

    submitText: {
      color: colors.background,
      fontFamily: FONTS.InterSemiBold,
      fontSize: fs(14),
    },
  });
