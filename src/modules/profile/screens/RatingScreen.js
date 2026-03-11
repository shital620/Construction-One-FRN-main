import React, { useMemo, useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import LottieView from 'lottie-react-native';
import {
  Star,
  Camera,
  MapPin,
  Calendar,
  CheckCircle,
} from 'lucide-react-native';
import CustomHeader from '../../../shared/components/layout/CustomHeader';
import MainView from '../../../shared/components/layout/MainView';
import { Fonts, fs, s, vs } from '../../../shared/constant';
import { useTheme } from '../../../shared/context/ThemeContext';
import { dummyImage } from '../../../shared/constant/images';
import ImagePickerService from '../../../shared/services/mediapicker/imagePickerService';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Lottie Assets
const emojiHeartEyes = require('../../../assets/lottie/emoji_heart_eyes.json');
const emojiGrinning = require('../../../assets/lottie/emoji_grinning.json');
const emojiNeutral = require('../../../assets/lottie/emoji_neutral.json');
const emojiWorried = require('../../../assets/lottie/emoji_worried.json');
const emojiPouting = require('../../../assets/lottie/emoji_pouting.json');

const RatingScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const insets = useSafeAreaInsets();

  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [photos, setPhotos] = useState([]);

  const handlePickImage = async () => {
    const response = await ImagePickerService.pickImageFromGallery();
    if (response) {
      setPhotos([...photos, response]);
    }
  };

  // Detailed ratings state
  const [detailedRatings, setDetailedRatings] = useState({
    materialQuality: 4,
    serviceSupport: 5,
    onTimeDelivery: 4,
  });

  const getRatingLabel = (r) => {
    switch (r) {
      case 5: return 'Great';
      case 4: return 'Good';
      case 3: return 'Okay';
      case 2: return 'Bad';
      case 1: return 'Terrible';
      default: return '';
    }
  };

  const getEmojiAnimation = (r) => {
    switch (r) {
      case 5: return emojiHeartEyes;
      case 4: return emojiGrinning;
      case 3: return emojiNeutral;
      case 2: return emojiWorried;
      case 1: return emojiPouting;
      default: return emojiHeartEyes;
    }
  };

  const renderStars = (currentRating, onRate, size = 20, isInteractive = true, showLabels = false) => {
    return (
      <View style={[styles.starsRow, showLabels ? { width: '100%', justifyContent: 'space-between' } : { justifyContent: 'flex-end' }]}>
        {[1, 2, 3, 4, 5].map((star) => (
          <View key={star} style={styles.starItemContainer}>
            <TouchableOpacity
              onPress={() => isInteractive && onRate && onRate(star)}
              activeOpacity={isInteractive ? 0.7 : 1}
              disabled={!isInteractive}
              style={styles.starTouchArea}
            >
              <View style={[styles.starWrapper, { width: s(size), height: s(size) }]}>
                <Star
                  size={s(size)}
                  color={star <= currentRating ? '#FACC15' : colors.border}
                  fill={star <= currentRating ? '#FACC15' : 'transparent'}
                  strokeWidth={1.5}
                />
                {star === currentRating && isInteractive && (
                  <LottieView
                    source={getEmojiAnimation(currentRating)}
                    autoPlay
                    loop
                    style={[
                      styles.starEmojiOverlay,
                      {
                        width: s(size * 0.7),
                        height: s(size * 0.7),
                        top: s(size * 0.2),
                      }
                    ]}
                  />
                )}
              </View>
            </TouchableOpacity>
            {showLabels && (
              <Text style={[
                styles.individualLabel,
                { color: star === currentRating ? colors.textPrimary : colors.textMuted }
              ]}>
                {getRatingLabel(star)}
              </Text>
            )}
          </View>
        ))}
      </View>
    );
  };

  return (
    <MainView topSafe={true} bottomSafe={true} style={{ backgroundColor: colors.gray50 }}>
      <CustomHeader title="Rate your experience" showBack />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        <Text style={styles.questionText}>
          How was your experience with Rakesh Equipment Rentals?
        </Text>

        {/* VENDOR CARD */}
        <View style={styles.card}>
          <View style={styles.cardTop}>
            <Image
              source={dummyImage.cement}
              style={styles.vendorImage}
              resizeMode="cover"
            />
            <View style={styles.vendorInfo}>
              <Text style={styles.vendorName}>Golden Sands Co.</Text>

              <View style={styles.vendorRatingRow}>
                {/* Static small stars for vendor */}
                <View style={{ flexDirection: 'row', marginRight: s(6) }}>
                  {[1, 2, 3, 4, 5].map(i => (
                    <Star key={i} size={s(12)} fill={i <= 4 ? "#FACC15" : colors.gray200} color={i <= 4 ? "#FACC15" : colors.gray200} style={{ marginRight: 2 }} />
                  ))}
                </View>
                <Text style={styles.vendorRatingText}>4.6 <Text style={styles.reviewCount}>(120 reviews)</Text></Text>
              </View>

              <View style={styles.locationRow}>
                <MapPin size={s(12)} color={colors.danger} fill={colors.danger} />
                <Text style={styles.locationText}>Sector C, Noida</Text>
              </View>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.dateRow}>
            <Calendar size={s(14)} color={colors.textMuted} />
            <Text style={styles.dateText}>Fri, Apr 26 _ mon, Apr 29</Text>
          </View>
        </View>

        {/* MAIN RATING SECTION */}
        <View style={styles.mainRatingSection}>
          <View style={styles.centerStars}>
            {renderStars(rating, setRating, 42, true, true)}
          </View>
        </View>

        {/* LEAVE A REVIEW */}
        <Text style={styles.sectionLabel}>Leave a review</Text>
        <TextInput
          style={styles.textInput}
          placeholder="Share you feedback about the equipment and service.."
          placeholderTextColor={colors.textMuted}
          multiline
          value={reviewText}
          onChangeText={setReviewText}
          scrollEnabled={false} // Important for auto-growing inside ScrollView
        />

        {/* DETAILED RATINGS */}
        <View style={styles.detailContainer}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Material Quality</Text>
            {renderStars(detailedRatings.materialQuality, (r) => setDetailedRatings({ ...detailedRatings, materialQuality: r }), 24)}
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Service & Support</Text>
            {renderStars(detailedRatings.serviceSupport, (r) => setDetailedRatings({ ...detailedRatings, serviceSupport: r }), 24)}
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>On-Time Delivery</Text>
            {renderStars(detailedRatings.onTimeDelivery, (r) => setDetailedRatings({ ...detailedRatings, onTimeDelivery: r }), 24)}
          </View>
        </View>

        {/* ADD PHOTOS */}
        <View style={styles.photoSection}>
          <Text style={[styles.sectionLabel, { marginBottom: vs(0) }]}>Add Photos</Text>
          <View style={styles.photoRow}>
            {/* Thumbnails */}
            <View style={styles.thumbnailContainer}>
              {photos.map((photo, index) => (
                <Image key={index} source={{ uri: photo.uri }} style={styles.thumb} />
              ))}
              {/* Fallback to dummy if no photos selected yet, or remove this logic if strictly user uploaded */}
              {photos.length === 0 && (
                <>
                  <Image source={dummyImage.yourOrder01} style={styles.thumb} />
                  <Image source={dummyImage.cement} style={styles.thumb} />
                  <Image source={dummyImage.wood} style={styles.thumb} />
                </>
              )}
            </View>

            {/* Upload Button */}
            <TouchableOpacity style={styles.uploadBtn} onPress={handlePickImage}>
              <View style={styles.uploadTitleRow}>
                <Camera size={s(16)} color={colors.textPrimary} />
                <Text style={styles.uploadBtnTitle}>Add Photos</Text>
              </View>
              <Text style={styles.uploadBtnSub} numberOfLines={1} ellipsizeMode='tail'>Upload Photos of the equipment/site</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* SUBMIT BUTTON */}
        <TouchableOpacity style={styles.submitBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.submitBtnText}>Submit Review</Text>
        </TouchableOpacity>

      </ScrollView>
    </MainView >
  );
};

const getStyles = (colors) => StyleSheet.create({
  headerContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: s(4), // Match user snippet
  },
  menuButton: {
    position: 'absolute',
    right: s(20),
    top: vs(16), // Match user snippet
    zIndex: 20,
  },
  scrollContainer: {
    paddingHorizontal: s(20),
    paddingBottom: vs(40),
  },
  questionText: {
    fontSize: fs(14),
    fontFamily: Fonts.InterMedium,
    color: colors.textPrimary,
    marginBottom: vs(16),
    marginTop: vs(10),
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: s(12),
    padding: s(10),
    marginBottom: vs(20),
    borderWidth: 0.4,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardTop: {
    flexDirection: 'row',
  },
  vendorImage: {
    width: s(80),
    height: s(60),
    borderRadius: s(8),
    marginRight: s(10),
    backgroundColor: '#f5f5f5',
  },
  vendorInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  vendorName: {
    fontSize: fs(14),
    fontFamily: Fonts.InterBold,
    color: colors.textPrimary,
    marginBottom: vs(2),
  },
  vendorRatingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: vs(2),
  },
  vendorRatingText: {
    fontSize: fs(11),
    fontFamily: Fonts.InterSemiBold,
    color: colors.textPrimary,
  },
  reviewCount: {
    fontSize: fs(11),
    fontFamily: Fonts.InterRegular,
    color: colors.textSecondary,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: vs(2),
  },
  locationText: {
    fontSize: fs(11),
    color: colors.textSecondary,
    fontFamily: Fonts.InterRegular,
    marginLeft: s(4),
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: vs(10),
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateText: {
    fontSize: fs(11),
    color: colors.textMuted,
    fontFamily: Fonts.InterRegular,
    marginLeft: s(8),
  },
  // MAIN RATING
  mainRatingSection: {
    backgroundColor: colors.card,
    borderRadius: s(12),
    padding: s(20),
    alignItems: 'center',
    marginBottom: vs(20),
    // borderWidth: 1,
    borderColor: colors.border,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  centerStars: {
    marginBottom: vs(8),
  },
  ratingStatusRow: {
    flexDirection: 'column',
    alignItems: 'center',
    marginVertical: vs(10),
  },
  ratingStatusText: {
    fontSize: fs(24),
    fontFamily: Fonts.InterBold,
    color: colors.textPrimary,
    marginTop: vs(4),
  },
  starTouchArea: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  starItemContainer: {
    alignItems: 'center',
    marginHorizontal: s(2),
  },
  starWrapper: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  starEmojiOverlay: {
    position: 'absolute',
    alignSelf: 'center',
  },
  individualLabel: {
    fontSize: fs(10),
    fontFamily: Fonts.InterSemiBold,
    marginTop: vs(2),
  },
  tapToRateText: {
    fontSize: fs(11),
    color: colors.textMuted,
    fontFamily: Fonts.InterRegular,
  },
  // INPUT
  sectionLabel: {
    fontSize: fs(14),
    fontFamily: Fonts.InterSemiBold,
    color: colors.textPrimary,
    marginBottom: vs(6),
  },
  textInput: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: s(8),
    padding: s(12),
    minHeight: vs(50), // Changed from height to minHeight
    textAlignVertical: 'top', // Changed to top for auto-expand
    fontFamily: Fonts.InterRegular,
    fontSize: fs(12),
    color: colors.textPrimary,
    marginBottom: vs(20),
  },
  // DETAILS
  detailContainer: {
    marginBottom: vs(20),
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: vs(16),
  },
  detailLabel: {
    fontSize: fs(13),
    color: colors.textPrimary,
    fontFamily: Fonts.InterMedium,
    flex: 1,
  },
  // PHOTOS
  photoSection: {
    marginBottom: vs(14),
    backgroundColor: colors.card,
    borderRadius: s(10),
    paddingVertical: s(6),
    paddingHorizontal: s(10),
    borderWidth: 1,
    borderColor: colors.border,
    elevation: 1,
  },
  photoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  thumbnailContainer: {
    flexDirection: 'row',
    marginRight: s(10),
  },
  thumb: {
    width: s(40),
    height: s(40),
    borderRadius: s(6),
    marginRight: s(6),
    backgroundColor: colors.gray50,
  },
  uploadBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: s(8),
    paddingVertical: vs(10),
    paddingLeft: s(8),
    alignItems: 'flex-start',
    justifyContent: 'center',
    marginLeft: s(4),
  },
  uploadTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: vs(4),
  },
  uploadBtnTitle: {
    fontSize: fs(12),
    fontFamily: Fonts.InterSemiBold,
    color: colors.textPrimary,
    marginLeft: s(6),
  },
  uploadBtnSub: {
    fontSize: fs(9),
    color: colors.textMuted,
    fontFamily: Fonts.InterRegular,
    textAlign: 'center',
  },
  submitBtn: {
    backgroundColor: colors.primary,
    borderRadius: s(30),
    paddingVertical: vs(12),
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
    width: '50%',
    alignSelf: 'flex-end',
  },
  submitBtnText: {
    fontSize: fs(15),
    fontFamily: Fonts.InterBold,
    color: '#fff',
  },
  starsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  }
});

export default RatingScreen;