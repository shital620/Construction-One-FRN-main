import React, { useMemo, useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
  Alert,
  FlatList,
} from 'react-native'

import Ionicons from '@react-native-vector-icons/ionicons'
import MainView from '../../shared/components/layout/MainView'
import { useTheme } from '../../shared/context/ThemeContext'
import { Fonts, s, vs, fs } from '../../shared/constant'
import ImagePicker from 'react-native-image-crop-picker'

const ReviewsSection = ({ navigation }) => {
  const { colors } = useTheme()
  const styles = useMemo(() => getStyles(colors), [colors])

  const [selectedRating, setSelectedRating] = useState(0)
  const [reviewText, setReviewText] = useState('')
  const [selectedFiles, setSelectedFiles] = useState([])

  const renderStars = () => {
    const stars = []
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <TouchableOpacity
          key={i}
          onPress={() => setSelectedRating(i)}
          activeOpacity={0.7}
        >
          <Ionicons
            name={i <= selectedRating ? 'star' : 'star-outline'}
            size={32}
            color={i <= selectedRating ? '#F4B740' : colors.border || '#CBD5E1'}
          />
        </TouchableOpacity>
      )
    }
    return <View style={styles.starsContainer}>{stars}</View>
  }

  const pickImages = async () => {
    try {
      const result = await ImagePicker.openPicker({
        mediaType: 'photo',
        multiple: true,
        maxFiles: 5,
      })

      setSelectedFiles(result)

    } catch (err) {
      if (err.code !== 'E_PICKER_CANCELLED') {
        Alert.alert('Error', 'Failed to pick images')
      }
    }
  }

  const removeImage = (index) => {
    const updatedFiles = [...selectedFiles]
    updatedFiles.splice(index, 1)
    setSelectedFiles(updatedFiles)
  }

  const renderSelectedImage = ({ item, index }) => (
    <View style={styles.selectedImageContainer}>
      <Image source={{ uri: item.path }} style={styles.selectedImage} />
      <TouchableOpacity
        style={styles.removeImageBtn}
        onPress={() => removeImage(index)}
      >
        <Ionicons name="close-circle" size={22} color={colors.textPrimary} />
      </TouchableOpacity>
    </View>
  )

  return (
    <MainView>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Main Content */}
        <View style={styles.container}>
          {/* Share Experience Text */}
          <Text style={styles.shareText}>
            Share your experience with this architect
          </Text>

          {/* 7 Star Rating */}
          {renderStars()}

          {/* Selected Rating Display */}
          {selectedRating > 0 && (
            <Text style={styles.selectedRatingText}>
              You rated: {selectedRating} out of 7 stars
            </Text>
          )}

          {/* Write Review Input */}
          <View style={styles.writeReviewContainer}>
            <TextInput
              style={styles.writeReviewInput}
              placeholder="Write your review"
              placeholderTextColor={colors.textSecondary}
              value={reviewText}
              onChangeText={setReviewText}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>

          {/* Separator Line */}
          <View style={styles.separator} />

          {/* Add Photos Section */}
          <View style={styles.addPhotosSection}>
            <Text style={styles.addPhotosTitle}>Add Photos</Text>
            
            {/* Show selected images if any */}
            {selectedFiles.length > 0 ? (
              <View>
                <FlatList
                  data={selectedFiles}
                  renderItem={renderSelectedImage}
                  keyExtractor={(item, index) => index.toString()}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.selectedImagesList}
                />
                <TouchableOpacity
                  style={styles.addMoreBtn}
                  onPress={pickImages}
                >
                  <Ionicons name="add-circle-outline" size={20} color={colors.primary} />
                  <Text style={styles.addMoreText}>Add More</Text>
                </TouchableOpacity>
              </View>
            ) : (
              /* Upload box when no images selected */
              <View style={styles.uploadBox}>
                <TouchableOpacity
                  style={styles.uploadBtn}
                  onPress={pickImages}
                >
                  <Ionicons
                    name="cloud-upload-outline"
                    size={18}
                    color={colors.textPrimary}
                  />
                  <Text style={styles.uploadText}> Upload</Text>
                </TouchableOpacity>

                <Text style={styles.helperText}>
                  Choose img or drag & Drop it here
                </Text>
                <Text style={styles.helperTextSmall}>
                  JPG, JPEG, PNG. Max 20MB
                </Text>
              </View>
            )}
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            style={[
              styles.submitBtn,
              (!selectedRating || !reviewText.trim()) && styles.submitBtnDisabled
            ]}
            onPress={() => {
              // Handle submit
              console.log('Submit review', {
                rating: selectedRating,
                reviewText,
                photos: selectedFiles
              })
              Alert.alert('Success', 'Review submitted successfully!')
            }}
            disabled={!selectedRating || !reviewText.trim()}
          >
            <Text style={styles.submitBtnText}>Submit</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </MainView>
  )
}

const getStyles = (colors) =>
  StyleSheet.create({
    scrollContent: {
      flexGrow: 1,
    },
    container: {
      flex: 1,
      padding: s(20),
      backgroundColor: colors.backgroundColor,
    },
    shareText: {
      fontSize: fs(16),
      color: colors.textSecondary,
      fontFamily: Fonts.InterMedium,
      textAlign: 'center',
      marginBottom: vs(24),
    },
    starsContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: vs(16),
      gap: s(4),
    },
    selectedRatingText: {
      fontSize: fs(14),
      color: colors.primary,
      fontFamily: Fonts.InterSemiBold,
      textAlign: 'center',
      marginBottom: vs(24),
    },
    writeReviewContainer: {
      backgroundColor: colors.surface || colors.background,
      borderRadius: s(16),
      borderWidth: 1,
      borderColor: colors.border || colors.background,
      marginBottom: vs(24),
    },
    writeReviewInput: {
      fontSize: fs(15),
      color: colors.textPrimary,
      fontFamily: Fonts.InterRegular,
      padding: s(16),
      minHeight: vs(100),
    },
    separator: {
      height: 1,
      backgroundColor: colors.border || colors.background,
      marginVertical: vs(24),
    },
    addPhotosSection: {
      marginBottom: vs(32),
    },
    addPhotosTitle: {
      fontSize: fs(18),
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
      marginBottom: vs(16),
    },
    uploadBox: {
      backgroundColor: colors.surface || colors.background,
      borderRadius: s(12),
      borderWidth: 1,
      borderColor: colors.border || colors.background,
      borderStyle: 'dashed',
      padding: s(20),
      alignItems: 'center',
    },
    uploadBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.primary + '20', // 20% opacity
      paddingHorizontal: s(16),
      paddingVertical: vs(8),
      borderRadius: s(8),
      marginBottom: vs(8),
    },
    uploadText: {
      fontSize: fs(14),
      color: colors.textPrimary,
      fontFamily: Fonts.InterMedium,
      marginLeft: s(4),
    },
    helperText: {
      fontSize: fs(14),
      color: colors.textSecondary,
      fontFamily: Fonts.InterRegular,
      textAlign: 'center',
      marginBottom: vs(4),
    },
    helperTextSmall: {
      fontSize: fs(12),
      color: colors.textSecondary + '80', // 50% opacity
      fontFamily: Fonts.InterRegular,
      textAlign: 'center',
    },
    selectedImagesList: {
      paddingVertical: vs(8),
      gap: s(12),
    },
    selectedImageContainer: {
      position: 'relative',
      marginRight: s(12),
    },
    selectedImage: {
      width: s(100),
      height: s(100),
      borderRadius: s(8),
      borderWidth: 1,
      borderColor: colors.border || colors.background,
    },
    removeImageBtn: {
      position: 'absolute',
      top: -8,
      right: -8,
      backgroundColor: colors.backgroundColor,
      borderRadius: s(12),
    },
    addMoreBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: vs(12),
      padding: vs(8),
      backgroundColor: colors.surface || '#F8FAFD',
      borderRadius: s(8),
      borderWidth: 1,
      borderColor: colors.border || '#D9E2EC',
      gap: s(8),
    },
    addMoreText: {
      fontSize: fs(14),
      color: colors.primary,
      fontFamily: Fonts.InterMedium,
    },
    submitBtn: {
      backgroundColor: colors.primary,
      paddingVertical: vs(16),
      borderRadius: s(25),
      alignItems: 'center',
      marginTop: vs(16),
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 8,
      elevation: 4,
    },
    submitBtnDisabled: {
      backgroundColor: colors.border || '#CBD5E1',
      shadowOpacity: 0,
    },
    submitBtnText: {
      color: colors.backgroundColor,
      fontSize: fs(16),
      fontFamily: Fonts.InterSemiBold,
    },
  })

export default ReviewsSection