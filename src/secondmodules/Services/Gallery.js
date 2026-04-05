import React, { useMemo, useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Image,
  FlatList,
} from 'react-native'

import Ionicons from '@react-native-vector-icons/ionicons'
import ImagePicker from 'react-native-image-crop-picker'
import { useTheme } from '../../shared/context/ThemeContext'
import { Fonts, s, vs, fs } from '../../shared/constant'

const Gallery = () => {
 const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors])

  const [selectedFiles, setSelectedFiles] = useState([])
  const [uploadedFiles, setUploadedFiles] = useState([])

  // 📌 Pick Images
  const pickImages = async () => {
    try {
      const images = await ImagePicker.openPicker({
        multiple: true,
        mediaType: "photo",
        compressImageQuality: 0.8,
        maxFiles: 5,
      });

      // Filter out duplicates based on path
      const newImages = images.filter(newImg => 
        !selectedFiles.some(existingImg => existingImg.path === newImg.path) &&
        !uploadedFiles.some(existingImg => existingImg.path === newImg.path)
      );

      if (newImages.length === 0) {
        Alert.alert('Info', 'These images have already been selected or uploaded');
        return;
      }

      setSelectedFiles((prev) => [...prev, ...newImages]);
    } catch (error) {
      if (error.code !== 'E_PICKER_CANCELLED') {
        Alert.alert('Error', 'Failed to pick images');
      }
    }
  }

  /* ================= Remove Image from Selected ================= */
  const removeImage = (index) => {
    Alert.alert(
      'Remove Image',
      'Are you sure you want to remove this image from selection?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Remove', 
          onPress: () => {
            setSelectedFiles((prev) =>
              prev.filter((_, i) => i !== index)
            );
          },
          style: 'destructive'
        },
      ]
    );
  };

  /* ================= Remove Image from Uploaded ================= */
  const removeUploadedImage = (index) => {
    Alert.alert(
      'Remove Image',
      'Are you sure you want to remove this uploaded image?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Remove', 
          onPress: () => {
            setUploadedFiles(prev => prev.filter((_, i) => i !== index));
          },
          style: 'destructive'
        },
      ]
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

  const renderUploadedImage = ({ item, index }) => (
    <View style={styles.uploadedImageWrapper}>
      <Image
        source={{ uri: item.path }}
        style={styles.galleryImage}
      />
      <TouchableOpacity
        style={styles.removeUploadedBtn}
        onPress={() => removeUploadedImage(index)}
      >
        <Ionicons name="close" size={14} color="#fff" />
      </TouchableOpacity>
    </View>
  );

  // 📌 Upload Images
  const handleUpload = () => {
    if (selectedFiles.length === 0) return

    setUploadedFiles(prev => [...prev, ...selectedFiles])
    setSelectedFiles([])
    Alert.alert('Success', `${selectedFiles.length} image(s) uploaded successfully!`);
  }

  // 📌 Clear all selected images
  const clearAllSelected = () => {
    if (selectedFiles.length === 0) return;
    
    Alert.alert(
      'Clear Selection',
      'Are you sure you want to clear all selected images?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Clear All', 
          onPress: () => setSelectedFiles([]),
          style: 'destructive'
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {/* <Text style={styles.title}>Gallery</Text> */}

        {/* 🔹 If no images uploaded and no images selected - Initial State */}
        {uploadedFiles.length === 0 && selectedFiles.length === 0 && (
          <View style={styles.initialUploadBox}>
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

        {/* 🔹 Add Photos Section - Shown when there are uploaded files */}
        {(uploadedFiles.length >0 || selectedFiles.length > 0) && (
          <View style={styles.addPhotosSection}>
            <View style={styles.headerRow}>
              <Text style={styles.addPhotosTitle}>Add Photos</Text>
              {uploadedFiles.length > 0 && (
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
              )}
            </View>

            {selectedFiles.length > 0 ? (
              <View>
                <View style={styles.selectedHeader}>
                  <Text style={styles.selectedCount}>
                    {selectedFiles.length} image(s) selected
                  </Text>
                  <TouchableOpacity onPress={clearAllSelected}>
                    <Text style={styles.clearAllText}>Clear All</Text>
                  </TouchableOpacity>
                </View>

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
              uploadedFiles.length <0 && (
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
              )
            )}
          </View>
        )}

        {/* 🔹 Upload Button (shown when images are selected) */}
        {selectedFiles.length > 0 && (
          <TouchableOpacity
            style={styles.finalUploadBtn}
            onPress={handleUpload}
          >
            <Text style={styles.finalUploadText}>
              Upload {selectedFiles.length} {selectedFiles.length === 1 ? 'Image' : 'Images'}
            </Text>
          </TouchableOpacity>
        )}

        {/* 🔹 After Upload Show Gallery Grid */}
        {uploadedFiles.length > 0 && (
          <>
            <View style={styles.uploadedHeader}>
              <Text style={styles.sectionTitle}>Uploaded Photos</Text>
              <Text style={styles.uploadedCount}>{uploadedFiles.length} total</Text>
            </View>
            <FlatList
              data={uploadedFiles}
              keyExtractor={(item, index) => index.toString()}
              numColumns={2}
              renderItem={renderUploadedImage}
              contentContainerStyle={styles.galleryGrid}
              ListFooterComponent={
                uploadedFiles.length < 0 && (
                  <TouchableOpacity 
                    style={styles.addMoreCard}
                    onPress={pickImages}
                  >
                    <Ionicons name="add-circle-outline" size={40} color={colors.primary} />
                    <Text style={styles.addMoreCardText}>Add More</Text>
                  </TouchableOpacity>
                )
              }
            />
          </>
        )}

      </View>
    </View>
  )
}

export default Gallery

const getStyles = (colors) =>
  StyleSheet.create({

    container: {
      flex: 1,
      backgroundColor: colors.background,
      padding: s(16),
    },

    card: {
      flex: 1,
      backgroundColor: colors.card,
      borderRadius: 20,
      padding: s(16),
    },

    title: {
      fontSize: fs(16),
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
      marginBottom: vs(16),
    },

    // Initial upload box styles (from first version)
    initialUploadBox: {
      // borderWidth: 1.5,
      // borderStyle: 'dashed',
      // borderColor: colors.border || '#E0E0E0',
      borderRadius: s(12),
      paddingVertical: vs(30),
      paddingHorizontal: s(16),
      alignItems: 'center',
      backgroundColor: colors.background + '40',
    },

    uploadBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: colors.border || '#E0E0E0',
      paddingHorizontal: s(16),
      paddingVertical: vs(8),
      borderRadius: s(8),
      marginBottom: vs(12),
    },

    uploadText: {
      fontSize: fs(12),
      color: colors.textPrimary,
      marginLeft: 4,
      fontFamily: Fonts.InterSemiBold,
    },

    helperText: {
      fontSize: fs(12),
      color: colors.textSecondary,
      fontFamily: Fonts.InterSemiBold,
    },

    helperTextSmall: {
      fontSize: fs(10),
      color: colors.textSecondary,
      marginTop: 4,
      fontFamily: Fonts.InterRegular,
    },

    // Add Photos Section styles (from second version)
    addPhotosSection: {
      marginBottom: vs(20),
    },

    headerRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: vs(10),
    },

    addPhotosTitle: {
      fontSize: fs(14),
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
    },

    smallAddButton: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.background + '80',
      paddingHorizontal: s(10),
      paddingVertical: vs(4),
      borderRadius: 15,
      borderWidth: 1,
      borderColor: colors.primary + '40',
    },

    smallAddText: {
      fontSize: fs(12),
      fontFamily: Fonts.InterMedium,
      color: colors.primary,
      marginLeft: 2,
    },

    uploadBox: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1.5,
      borderStyle: 'dashed',
      borderColor: colors.border || '#E0E0E0',
      borderRadius: s(12),
      paddingVertical: vs(20),
      paddingHorizontal: s(16),
      backgroundColor: colors.background + '40',
    },

    uploadTitle: {
      fontSize: fs(14),
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
    },

    uploadSub: {
      fontSize: fs(12),
      fontFamily: Fonts.InterRegular,
      color: colors.textSecondary,
      marginTop: 2,
    },

    selectedHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: vs(8),
      paddingHorizontal: s(4),
    },

    selectedCount: {
      fontSize: fs(12),
      fontFamily: Fonts.InterMedium,
      color: colors.textSecondary,
    },

    clearAllText: {
      fontSize: fs(12),
      fontFamily: Fonts.InterMedium,
      color: '#FF3B30',
    },

    selectedImagesList: {
      paddingVertical: vs(8),
    },

    imageWrapper: {
      position: 'relative',
      marginRight: 12,
    },

    selectedImage: {
      width: 100,
      height: 100,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: colors.border || '#E0E0E0',
    },

    removeBtn: {
      position: 'absolute',
      top: -5,
      right: -5,
      backgroundColor: 'rgba(0,0,0,0.7)',
      borderRadius: 12,
      width: 22,
      height: 22,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: '#fff',
    },

    addMoreBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: vs(12),
      paddingVertical: vs(8),
      paddingHorizontal: s(12),
      alignSelf: 'flex-start',
      borderRadius: 20,
      borderWidth: 1,
      borderColor: colors.primary,
    },

    addMoreText: {
      marginLeft: 6,
      fontSize: fs(12),
      fontFamily: Fonts.InterMedium,
      color: colors.primary,
    },

    // Uploaded section styles
    uploadedHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: vs(20),
      marginBottom: vs(8),
    },

    sectionTitle: {
      fontSize: fs(14),
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
    },

    uploadedCount: {
      fontSize: fs(12),
      fontFamily: Fonts.InterMedium,
      color: colors.textSecondary,
    },

    galleryGrid: {
      marginTop: vs(10),
    },

    uploadedImageWrapper: {
      position: 'relative',
      flex: 1,
      margin: 5,
      maxWidth: '48%',
      aspectRatio: 1,
    },

    galleryImage: {
      flex: 1,
      width: '100%',
      height: '100%',
      borderRadius: 10,
    },

    removeUploadedBtn: {
      position: 'absolute',
      top: -5,
      right: -5,
      backgroundColor: 'rgba(255,0,0,0.7)',
      borderRadius: 12,
      width: 22,
      height: 22,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: '#fff',
    },

    finalUploadBtn: {
      backgroundColor: colors.primary,
      paddingVertical: vs(12),
      borderRadius: 25,
      marginTop: vs(15),
      marginBottom: vs(50),
      alignItems: 'center',
    },

    finalUploadText: {
      color: '#fff',
      fontSize: fs(14),
      fontFamily: Fonts.InterSemiBold,
    },

    addMoreCard: {
      width: '48%',
      aspectRatio: 1,
      borderRadius: 10,
      margin: 5,
      borderWidth: 2,
      borderStyle: 'dashed',
      borderColor: colors.primary + '80',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors.background + '40',
    },

    addMoreCardText: {
      fontSize: fs(12),
      fontFamily: Fonts.InterMedium,
      color: colors.primary,
      marginTop: 4,
    },

  })