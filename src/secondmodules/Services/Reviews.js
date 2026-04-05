import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
  Alert,
} from "react-native";

import Ionicons from "@react-native-vector-icons/ionicons";
import MainView from "../../shared/components/layout/MainView";
import { useTheme } from "../../shared/context/ThemeContext";
import { Fonts, s, vs, fs } from "../../shared/constant";
import ImagePicker from "react-native-image-crop-picker";

const ReviewsSection = () => {
  const { colors } = useTheme();
  colors.border = colors.border || "#CBD5E1";

  const styles = useMemo(() => getStyles(colors), [colors]);

  const [selectedRating, setSelectedRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [showReviews, setShowReviews] = useState(false);
  const [activeTab, setActiveTab] = useState("All");

  // ⭐ Submit Review
  const submitReview = () => {
    const newReview = {
      id: Date.now(),
      name: "Shreyansh Mishra",
      date: "12 Feb 2025",
      rating: selectedRating,
      text: reviewText,
      photos: selectedFiles,
    };

    setReviews([newReview, ...reviews]);
    setSelectedRating(0);
    setReviewText("");
    setSelectedFiles([]);
    setShowReviews(true);
  };

  // ⭐ Stars
  const renderStars = (rating = selectedRating, size = 32, interactive = true) => {
    return (
      <View style={styles.starsContainer}>
        {[1, 2, 3, 4, 5].map((i) => (
          <TouchableOpacity 
            key={i} 
            onPress={() => interactive && setSelectedRating(i)}
            disabled={!interactive}
          >
            <Ionicons
              name={i <= rating ? "star" : "star-outline"}
              size={size}
              color={i <= rating ? "#F4B740" : colors.border}
            />
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  // ⭐ Pick Images
  const pickImages = async () => {
    try {
      const result = await ImagePicker.openPicker({
        mediaType: "photo",
        multiple: true,
        maxFiles: 4, // Changed to 4 as per image
      });

      setSelectedFiles(result);
    } catch (err) {}
  };

  // Remove image
  const removeImage = (index) => {
    const updatedFiles = [...selectedFiles];
    updatedFiles.splice(index, 1);
    setSelectedFiles(updatedFiles);
  };

  // Filter reviews
  const getFilteredReviews = () => {
    switch(activeTab) {
      case "Verified":
        return reviews.filter(review => true);
      case "With Photos":
        return reviews.filter(review => review.photos && review.photos.length > 0);
      case "Latest":
        return [...reviews].sort((a, b) => b.id - a.id);
      default:
        return reviews;
    }
  };

  // ⭐ Review Card
  const renderReviewCard = (item) => {
    return (
      <View key={item.id} style={styles.reviewCard}>
        <View style={styles.reviewHeader}>
          <Image
            source={{
              uri: "https://randomuser.me/api/portraits/men/32.jpg",
            }}
            style={styles.profile}
          />

          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{item.name}</Text>

            <View style={{ flexDirection: "row" }}>
              {[1, 2, 3, 4, 5].map((i) => (
                <Ionicons
                  key={i}
                  name={i <= item.rating ? "star" : "star-outline"}
                  size={14}
                  color="#F4B740"
                />
              ))}
            </View>
          </View>

          <Text style={styles.date}>{item.date}</Text>
        </View>

        <Text style={styles.reviewText}>{item.text}</Text>

        {item.photos?.length > 0 && (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.photoScroll}>
            {item.photos.map((img, index) => (
              <Image
                key={index}
                source={{ uri: img.path }}
                style={styles.reviewImage}
              />
            ))}
          </ScrollView>
        )}

        <View style={styles.verifiedBox}>
  <Ionicons name="checkmark-circle" size={16} color="#FFFFFF" />
  <Text style={styles.verifiedText}>Verified</Text>
</View>
      </View>
    );
  };

  const filteredReviews = getFilteredReviews();

  return (
    <MainView>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* ⭐ REVIEW FORM */}
        {!showReviews && (
          <View style={styles.container}>
            <Text style={styles.heading}>Reviews</Text>

            <Text style={styles.shareText}>
              Share your experience with this architect
            </Text>

            {renderStars()}

            <View style={styles.writeReviewContainer}>
              <TextInput
                style={styles.writeReviewInput}
                placeholder="Write your review"
                placeholderTextColor={colors.textSecondary}
                value={reviewText}
                onChangeText={setReviewText}
                multiline
              />
            </View>

            <View style={styles.divider} />

            {/* Add Photos Section */}
            <View style={styles.addPhotosSection}>
              <Text style={styles.addPhotosTitle}>Add Photos</Text>
              
              <TouchableOpacity style={styles.photoUploadBox} onPress={pickImages}>
                <Ionicons name="cloud-upload-outline" size={24} color={colors.primary} />
                <Text style={styles.photoUploadText}>Upload up to 4 photos</Text>
              </TouchableOpacity>

              {/* Selected Images Preview */}
              {selectedFiles.length > 0 && (
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.selectedPhotos}>
                  {selectedFiles.map((file, index) => (
                    <View key={index} style={styles.selectedImageWrapper}>
                      <Image source={{ uri: file.path }} style={styles.selectedImage} />
                      <TouchableOpacity 
                        style={styles.removeImageBtn}
                        onPress={() => removeImage(index)}
                      >
                        <Ionicons name="close-circle" size={20} color="#FF3B30" />
                      </TouchableOpacity>
                    </View>
                  ))}
                </ScrollView>
              )}
            </View>

            <TouchableOpacity
              style={[
                styles.submitBtn,
                (!selectedRating || !reviewText) && styles.submitBtnDisabled,
              ]}
              disabled={!selectedRating || !reviewText}
              onPress={submitReview}
            >
              <Text style={styles.submitBtnText}>Submit</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* ⭐ REVIEWS LIST */}
        {showReviews && (
          <View style={styles.container}>

            <View style={styles.headerRow}>
              <Text style={styles.heading}>Reviews</Text>

              <TouchableOpacity
                style={styles.addReviewBtn}
                onPress={() => setShowReviews(false)}
              >
                <Ionicons name="create-outline" size={14} color={colors.textPrimary} />
                <Text style={styles.addReviewText}>Add Reviews</Text>
              </TouchableOpacity>
            </View>

            {/* Tabs */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabScroll}>
              <View style={styles.filterRow}>
                {["All", "Verified", "With Photos", "Latest"].map((tab) => (
                  <TouchableOpacity
                    key={tab}
                    onPress={() => setActiveTab(tab)}
                    style={[
                      styles.tab,
                      activeTab === tab && styles.activeTab
                    ]}
                  >
                    <Text style={[
                      styles.tabText,
                      activeTab === tab && styles.activeTabText
                    ]}>
                      {tab}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>

            {/* Reviews List */}
            {filteredReviews.length > 0 ? (
              filteredReviews.map((item) => renderReviewCard(item))
            ) : (
              <View style={styles.noReviews}>
                <Ionicons name="chatbubbles-outline" size={48} color={colors.textSecondary} />
                <Text style={styles.noReviewsText}>No reviews found</Text>
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </MainView>
  );
};

const getStyles = (colors) =>
  StyleSheet.create({
    container: {
      padding: s(20),
    },

    heading: {
      fontSize: fs(20),
      fontFamily: Fonts.InterBold,
      color: colors.textPrimary,
      marginBottom: vs(15),
    },

    shareText: {
      textAlign: "center",
      marginBottom: vs(20),
      color: colors.textSecondary,
      fontFamily: Fonts.InterRegular,
      fontSize: fs(14),
    },

    starsContainer: {
      flexDirection: "row",
      justifyContent: "center",
      marginBottom: vs(20),
    },

    writeReviewContainer: {
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: s(12),
      marginBottom: vs(15),
      backgroundColor: colors.background,
    },

    writeReviewInput: {
      padding: s(15),
      minHeight: vs(100),
      color: colors.textPrimary,
      fontFamily: Fonts.InterRegular,
      fontSize: fs(14),
    },

    divider: {
      height: 1,
      backgroundColor: colors.border,
      marginVertical: vs(15),
    },

    addPhotosSection: {
      marginBottom: vs(20),
    },

    addPhotosTitle: {
      fontSize: fs(16),
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
      marginBottom: vs(10),
    },

    photoUploadBox: {
      borderWidth: 1,
      borderColor: colors.border,
      borderStyle: 'dashed',
      borderRadius: s(12),
      paddingVertical: vs(20),
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.background,
    },

    photoUploadText: {
      marginTop: vs(8),
      color: colors.primary,
      fontFamily: Fonts.InterMedium,
      fontSize: fs(14),
    },

    selectedPhotos: {
      marginTop: vs(10),
    },

    selectedImageWrapper: {
      position: 'relative',
      marginRight: s(10),
    },

    selectedImage: {
      width: s(80),
      height: s(80),
      borderRadius: s(8),
    },

    removeImageBtn: {
      position: 'absolute',
      top: -5,
      right: -5,
      backgroundColor: 'white',
      borderRadius: s(10),
    },

    submitBtn: {
      backgroundColor: colors.primary,
      paddingVertical: vs(16),
      borderRadius: s(25),
      alignItems: "center",
      marginBottom:vs(60)
    },

    submitBtnDisabled: {
      backgroundColor: colors.border,
    },

    submitBtnText: {
      color: colors.card,
      fontSize: fs(16),
      fontFamily: Fonts.InterSemiBold,
    },

    reviewCard: {
      padding: s(14),
      borderRadius: s(12),
      borderWidth: 1,
      borderColor: colors.border,
      marginTop: vs(10),
      backgroundColor: colors.background,
      marginBottom:vs(90)
    },

    reviewHeader: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: vs(8),
    },

    profile: {
      width: s(40),
      height: s(40),
      borderRadius: s(20),
      marginRight: s(8),
    },

    name: {
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
      fontSize: fs(14),
      marginBottom: vs(2),
    },

    date: {
      fontSize: fs(11),
      color: colors.textSecondary,
      fontFamily: Fonts.InterRegular,
    },

    reviewText: {
      marginVertical: vs(6),
      color: colors.textPrimary,
      fontFamily: Fonts.InterRegular,
      fontSize: fs(14),
      lineHeight: vs(20),
    },

    photoScroll: {
      marginVertical: vs(8),
    },

    reviewImage: {
      width: s(80),
      height: s(80),
      borderRadius: s(8),
      marginRight: s(8),
    },

    verifiedBox: {
      flexDirection: "row",
      alignItems: "center",
      marginTop: vs(6),
    },

    verifiedText: {
      marginLeft: s(4),
      color:colors.success,
      fontFamily: Fonts.InterMedium,
      fontSize: fs(12),
    },

    headerRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: vs(15),
    },

    addReviewBtn: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.background,
      borderWidth: 1,
      borderColor: colors.border,
      paddingHorizontal: s(10),
      paddingVertical: vs(6),
      borderRadius: s(8),
    },

    addReviewText: {
      marginLeft: s(4),
      color: colors.textPrimary,
      fontFamily: Fonts.InterMedium,
      fontSize: fs(12),
    },

    tabScroll: {
      marginBottom: vs(10),
    },

    filterRow: {
      flexDirection: "row",
      marginBottom: vs(10),
    },

    tab: {
      paddingHorizontal: s(16),
      paddingVertical: vs(8),
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: s(20),
      marginRight: s(8),
      backgroundColor: colors.background,
    },

    activeTab: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },

    tabText: {
      color: colors.textSecondary,
      fontFamily: Fonts.InterMedium,
      fontSize: fs(12),
    },

    activeTabText: {
      color: "#fff",
      fontFamily: Fonts.InterSemiBold,
    },

    noReviews: {
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: vs(40),
    },

    noReviewsText: {
      marginTop: vs(12),
      color: colors.textSecondary,
      fontFamily: Fonts.InterRegular,
      fontSize: fs(16),
    },
    verifiedBox: {
  flexDirection: "row",
  alignItems: "center",
  backgroundColor: "#22C55E",
  paddingHorizontal: 10,
  paddingVertical: 4,
  borderRadius: 6,
  alignSelf: "flex-start",
  marginTop: 6
},

verifiedText: {
  fontSize: 12,
  color: "#FFFFFF",
  marginLeft: 4,
  fontWeight: "600"
},
  });

export default ReviewsSection;