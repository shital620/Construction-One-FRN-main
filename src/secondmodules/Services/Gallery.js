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
  const { colors } = useTheme()
  const styles = useMemo(() => getStyles(colors), [colors])

  const [selectedFiles, setSelectedFiles] = useState([])
  const [uploadedFiles, setUploadedFiles] = useState([])

  // 📌 Pick Images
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
        Alert.alert('Error picking images')
      }
    }
  }

  // 📌 Upload Images
  const handleUpload = () => {
    if (selectedFiles.length === 0) return

    setUploadedFiles(prev => [...prev, ...selectedFiles])
    setSelectedFiles([])
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Gallery</Text>

        {/* 🔹 If no images uploaded */}
        {uploadedFiles.length === 0 && selectedFiles.length === 0 && (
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

        {/* 🔹 Preview Before Upload */}
        {selectedFiles.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Img Preview</Text>

            <FlatList
              data={selectedFiles}
              keyExtractor={(item, index) => index.toString()}
              horizontal
              renderItem={({ item }) => (
                <Image
                  source={{ uri: item.path }}
                  style={styles.previewImage}
                />
              )}
              style={{ marginTop: vs(10) }}
            />

            <TouchableOpacity
              style={styles.finalUploadBtn}
              onPress={handleUpload}
            >
              <Text style={styles.finalUploadText}>
                Upload
              </Text>
            </TouchableOpacity>
          </>
        )}

        {/* 🔹 After Upload Show Gallery Grid */}
        {uploadedFiles.length > 0 && (
          <>
            <FlatList
              data={uploadedFiles}
              keyExtractor={(item, index) => index.toString()}
              numColumns={2}
              renderItem={({ item }) => (
                <Image
                  source={{ uri: item.path }}
                  style={styles.galleryImage}
                />
              )}
              contentContainerStyle={{ marginTop: vs(10) }}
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

    uploadBox: {
      borderWidth: 1.5,
      borderStyle: 'dashed',
      borderColor: colors.card,
      borderRadius: s(12),
      paddingVertical: vs(30),
      paddingHorizontal: s(16),
      alignItems: 'center',
    },

    uploadBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: colors.background,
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
       fontFamily: Fonts.InterRegular,
    },

    helperTextSmall: {
      fontSize: fs(10),
      color: colors.textSecondary,
      marginTop: 4,
      fontFamily: Fonts.InterRegular,
    },

    filePreview: {
      marginTop: vs(12),
      alignItems: 'center',
      width: '100%',
    },

    previewImage: {
      width: 120,
      height: 120,
      borderRadius: 8,
      marginBottom: 8,
    },

    fileName: {
      fontSize: fs(12),
      color: '#22C55E',
      fontFamily: Fonts.InterMedium,
      textAlign: 'center',
    },

    fileSize: {
      fontSize: fs(10),
      color: colors.textSecondary,
      marginTop: 4,
      fontFamily: Fonts.InterRegular,
    },
    previewImage: {
  width: 90,
  height: 90,
  borderRadius: 8,
  margin: 5,
},
sectionTitle: {
  marginTop: vs(10),
  fontSize: fs(14),
  fontFamily: Fonts.InterSemiBold,
},

previewImage: {
  width: 80,
  height: 80,
  borderRadius: 8,
  marginRight: 10,
},

galleryImage: {
  width: '48%',
  height: 120,
  borderRadius: 10,
  margin: 5,
},

finalUploadBtn: {
  backgroundColor: colors.primary,
  paddingVertical: vs(12),
  borderRadius: 25,
  marginTop: vs(15),
  alignItems: 'center',
},

finalUploadText: {
  color: colors.background,
  fontSize: fs(14),
  fontFamily: Fonts.InterSemiBold,
},

  })