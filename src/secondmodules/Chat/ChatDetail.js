import React, { useMemo, useState, useRef, useEffect, useCallback } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  Alert,
  PermissionsAndroid,
  Linking,
  Modal,
} from 'react-native'

import MainView from '../../shared/components/layout/MainView'
import { useTheme } from '../../shared/context/ThemeContext'
import { Fonts, s, vs, fs } from '../../shared/constant'
import { dummyImage } from '../../shared/constant/images'
import Ionicons from '@react-native-vector-icons/ionicons'
import EmojiSelector from 'react-native-emoji-selector'
import BottomSheet, { BottomSheetView, BottomSheetBackdrop } from '@gorhom/bottom-sheet'
import ImagePicker from 'react-native-image-crop-picker'
import MapView, { Marker } from 'react-native-maps'
import Geolocation from '@react-native-community/geolocation'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { Icon } from '../../shared/constant/images'

const ChatDetail = ({ navigation, route }) => {
  const { colors } = useTheme()
  const styles = useMemo(() => getStyles(colors), [colors])

  const userName = route?.params?.userName || 'Aarav Sharma'
  const userImage = route?.params?.userImage || dummyImage.person1

  const [message, setMessage] = useState('')
  const [showEmoji, setShowEmoji] = useState(false)
  const [showLocationPicker, setShowLocationPicker] = useState(false)
  const [currentLocation, setCurrentLocation] = useState(null)
  const [selectedLocation, setSelectedLocation] = useState(null)
  
  const bottomSheetRef = useRef(null)
  const locationSheetRef = useRef(null)
  const snapPoints = useMemo(() => ['25%', '40%'], [])


  const [messages, setMessages] = useState([
    { 
      id: '1', 
      text: 'Payment Received Bro', 
      sender: 'other', 
      time: '23:00',
      date: '29 December 2025'
    },
    { 
      id: '2', 
      text: 'Can you tell the time bro', 
      sender: 'me', 
      time: '23:01',
      senderName: 'siddhant'
    },
    { 
      id: '3', 
      text: 'Around 11:30 AM', 
      sender: 'other', 
      time: '23:02',
      isSystem: true
    },
    { 
      id: '4', 
      text: 'Yeah Okay', 
      sender: 'me', 
      time: '23:03',
      date: '01/10'
    },
    { 
      id: '5', 
      text: 'Today', 
      sender: 'system', 
      time: '',
      isDateHeader: true
    },
    { 
      id: '6', 
      text: 'Hello Bro', 
      sender: 'me', 
      time: '02/10'
    },
    { 
      id: '7', 
      text: 'Yes Bro', 
      sender: 'other', 
      time: '02/10'
    },
    { 
      id: '8', 
      text: 'I want to rent the item', 
      sender: 'me', 
      time: '02/10'
    },
    { 
      id: '9', 
      text: 'Yeah sure bro you can collect it now', 
      sender: 'other', 
      time: '03/10'
    },
    { 
      id: '10', 
      text: 'Right Now?', 
      sender: 'me', 
      time: '03/10'
    },
  ])

  useEffect(() => {
    getCurrentLocation()
  }, [])

  const getCurrentLocation = () => {
    Geolocation.getCurrentPosition(
      position => {
        const location = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }
        setCurrentLocation(location)
        setSelectedLocation(location)
      },
      error => {
        console.log('Location error:', error)
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
    )
  }

  const requestCameraPermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.CAMERA,
          {
            title: 'Camera Permission',
            message: 'App needs camera permission to take photos',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          }
        )
        return granted === PermissionsAndroid.RESULTS.GRANTED
      } catch (err) {
        console.warn(err)
        return false
      }
    } else {
      return true
    }
  }

  const handleCamera = async () => {
    const hasPermission = await requestCameraPermission()
    if (hasPermission) {
      try {
        const image = await ImagePicker.openCamera({
          width: 2000,
          height: 2000,
          cropping: true,
          compressImageQuality: 0.8,
        })
        sendImageMessage(image.path)
        bottomSheetRef.current?.close()
      } catch (error) {
        if (error.code !== 'E_PICKER_CANCELLED') {
          Alert.alert('Error', 'Failed to take photo')
        }
      }
    } else {
      Alert.alert('Permission Denied', 'Camera permission is required')
    }
  }

  const handleGallery = async () => {
    try {
      const images = await ImagePicker.openPicker({
        multiple: true,
        maxFiles: 5,
        width: 2000,
        height: 2000,
        cropping: true,
        compressImageQuality: 0.8,
      })
      
      images.forEach(image => {
        sendImageMessage(image.path)
      })
      bottomSheetRef.current?.close()
    } catch (error) {
      if (error.code !== 'E_PICKER_CANCELLED') {
        Alert.alert('Error', 'Failed to pick images')
      }
    }
  }

  const sendImageMessage = (uri) => {
    const newMessage = {
      id: Date.now().toString() + Math.random(),
      image: uri,
      sender: 'me',
      time: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
      type: 'image'
    }

    setMessages(prev => [...prev, newMessage])
  }

  

  const sendMessage = () => {
    if (message.trim() === '') return

    const newMessage = {
      id: Date.now().toString() + Math.random(),
      text: message,
      sender: 'me',
      time: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    }

    setMessages(prev => [...prev, newMessage])
    setMessage('')
  }

  const renderBackdrop = useCallback(
    (props) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        opacity={0.5}
      />
    ),
    []
  )

  const renderMessageItem = ({ item }) => {
    if (item.isDateHeader) {
      return (
        <View style={styles.dateHeaderContainer}>
          <Text style={styles.dateHeaderText}>{item.text}</Text>
        </View>
      )
    }

    if (item.isSystem) {
      return (
        <View style={styles.systemMessageContainer}>
          <Text style={styles.systemMessageText}>{item.text}</Text>
        </View>
      )
    }

    if (item.type === 'image') {
      return (
        <View
          style={[
            styles.messageContainer,
            item.sender === 'me' ? styles.alignRight : styles.alignLeft,
          ]}
        >
          <View style={styles.imageBubble}>
            <Image source={{ uri: item.image }} style={styles.messageImage} />
            <Text style={styles.imageTimeText}>{item.time}</Text>
          </View>
        </View>
      )
    }

    if (item.type === 'location') {
      return (
        <View
          style={[
            styles.messageContainer,
            item.sender === 'me' ? styles.alignRight : styles.alignLeft,
          ]}
        >
          <View style={styles.locationBubble}>
            <MapView
              style={styles.locationMap}
              initialRegion={item.location}
              scrollEnabled={false}
              zoomEnabled={false}
              pitchEnabled={false}
              rotateEnabled={false}
            >
              <Marker coordinate={item.location} />
            </MapView>
            <View style={styles.locationFooter}>
              <Ionicons name="location" size={16} color="#EF4444" />
              <Text style={styles.locationText}>Live Location</Text>
              <Text style={styles.locationTime}>{item.time}</Text>
            </View>
          </View>
        </View>
      )
    }

    return (
      <View
        style={[
          styles.messageContainer,
          item.sender === 'me' ? styles.alignRight : styles.alignLeft,
        ]}
      >
        {item.sender === 'other' && item.senderName && (
          <Text style={styles.senderName}>{item.senderName}</Text>
        )}
        <View
          style={[
            styles.bubble,
            item.sender === 'me' ? styles.myBubble : styles.otherBubble,
          ]}
        >
          <Text style={styles.messageText}>{item.text}</Text>
          <Text style={styles.timeText}>{item.time}</Text>
        </View>
      </View>
    )
  }

 

  const renderAttachmentSheet = () => (
    <BottomSheet
      ref={bottomSheetRef}
      snapPoints={snapPoints}
      enablePanDownToClose={true}
      index={-1}
      backdropComponent={renderBackdrop}
      backgroundStyle={{ backgroundColor: colors.background }}
    >
      <BottomSheetView style={styles.sheetContent}>
        <Text style={[styles.sheetTitle, { color: colors.textPrimary }]}>
          Choose Option
        </Text>

        <TouchableOpacity 
          style={styles.sheetOption}
          onPress={() => {
            bottomSheetRef.current?.close()
            locationSheetRef.current?.expand()
          }}
        >
          <View style={[styles.sheetIcon, ]}>
                                   <Image source={Icon.location} style={styles.quickIconImg} />

          </View>
          <View style={styles.sheetOptionText}>
            <Text style={[styles.sheetOptionTitle, { color: colors.textPrimary }]}>
              Share you Live Location
            </Text>
            
          </View>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.sheetOption}
          onPress={handleGallery}
        >
          <View style={[styles.sheetIcon, ]}>
                        <Image source={Icon.Image} style={styles.quickIconImg} />

          </View>
          <View style={styles.sheetOptionText}>
            <Text style={[styles.sheetOptionTitle, { color: colors.textPrimary }]}>
              Send site Image
            </Text>
            
          </View>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.sheetOption}
          
        >
          <View style={[styles.sheetIcon, ]}>
                                    <Image source={Icon.costImg} style={styles.quickIconImg} />

          </View>
          <View style={styles.sheetOptionText}>
            <Text style={[styles.sheetOptionTitle, { color: colors.textPrimary }]}>
              Send Cost Update
            </Text>
           
          </View>
        </TouchableOpacity>

        

        
      </BottomSheetView>
    </BottomSheet>
  )

  

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <MainView topSafe bottomSafe>
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={22} color={colors.textPrimary} />
          </TouchableOpacity>

          <Image source={userImage} style={styles.profile} />

          <View style={styles.headerInfo}>
            <Text style={styles.headerName}>{userName}</Text>
            <Text style={styles.headerStatus}>Online</Text>
          </View>

          <View style={{ flex: 1 }} />

          <TouchableOpacity onPress={() => navigation.navigate('CallScreen')}>
            <Ionicons name="call-outline" size={22} color={colors.textPrimary} />
          </TouchableOpacity>
          
        </View>

      

        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
        >
          {/* CHAT LIST */}
          <FlatList
            data={messages}
            renderItem={renderMessageItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ 
              padding: s(14), 
              paddingBottom: vs(80) 
            }}
            showsVerticalScrollIndicator={false}
            // inverted
          />

          {/* EMOJI PANEL */}
          {showEmoji && (
            <View style={{ height: 300 }}>
              <EmojiSelector
                onEmojiSelected={(emoji) =>
                  setMessage(prev => prev + emoji)
                }
                showSearchBar={false}
                showTabs={true}
                showHistory={true}
                columns={8}
              />
              

              
            </View>
          )}

          {/* INPUT BAR */}
          <View style={styles.bottomWrapper}>
            <View style={styles.inputBox}>
              {/* EMOJI BUTTON */}
              <TouchableOpacity
                onPress={() => {
                  Keyboard.dismiss()
                  setShowEmoji(!showEmoji)
                }}
              >
                <Ionicons
                  name={showEmoji ? "close" : "happy-outline"}
                  size={22}
                  color={colors.textSecondary}
                />
              </TouchableOpacity>

              {/* TEXT INPUT */}
              <TextInput
                value={message}
                onFocus={() => {
                  setShowEmoji(false)
                }}
                onChangeText={setMessage}
                placeholder="Type a message..."
                placeholderTextColor={colors.textSecondary}
                style={styles.textInput}
                multiline
              />

              {/* ATTACH BUTTON - OPENS BOTTOM SHEET */}
              <TouchableOpacity 
                onPress={() => {
                  Keyboard.dismiss()
                  setShowEmoji(false)
                  bottomSheetRef.current?.expand()
                }}
              >
                <Ionicons
                  name="attach-outline"
                  size={22}
                  color={colors.textSecondary}
                />
              </TouchableOpacity>

               <TouchableOpacity 
                onPress={handleCamera}
              >
                <Ionicons
                  name="camera-outline"
                  size={22}
                  color={colors.textSecondary}
                />
              </TouchableOpacity>
            </View>

            {/* SEND BUTTON */}
            <TouchableOpacity
              style={[
                styles.sendButton,
                { backgroundColor: message.trim() ? '#22C55E' : colors.surface }
              ]}
              onPress={sendMessage}
              disabled={!message.trim()}
            >
              <Ionicons 
                name="send" 
                size={20} 
                color={message.trim() ? '#fff' : colors.textSecondary} 
              />
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>

        {/* BOTTOM SHEETS */}
        {renderAttachmentSheet()}
       
      </MainView>
    </GestureHandlerRootView>
  )
}

export default ChatDetail

const getStyles = (colors) =>
  StyleSheet.create({
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: s(14),
      paddingVertical: vs(10),
      borderBottomWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.background,
    },

    profile: {
      width: s(40),
      height: s(40),
      borderRadius: s(20),
      marginHorizontal: s(10),
    },

    headerInfo: {
      justifyContent: 'center',
    },

    headerName: {
      fontSize: fs(16),
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
    },

    headerStatus: {
      fontSize: fs(12),
      fontFamily: Fonts.InterRegular,
      color: colors.success,
    },

    messageContainer: {
      marginBottom: vs(8),
    },

    alignRight: { alignItems: 'flex-end' },
    alignLeft: { alignItems: 'flex-start' },

    senderName: {
      fontSize: fs(11),
      fontFamily: Fonts.InterMedium,
      color: colors.textSecondary,
      marginBottom: vs(2),
      marginLeft: s(4),
    },

    bubble: {
      maxWidth: '75%',
      padding: s(10),
      borderRadius: s(16),
    },

    myBubble: {
      backgroundColor: colors.surface,
      borderBottomRightRadius: s(4),
    },

    otherBubble: {
      backgroundColor: colors.background,
      borderBottomLeftRadius: s(4),
    },

    messageText: {
      fontSize: fs(14),
      fontFamily: Fonts.InterRegular,
      color: colors.textPrimary,
    },

    timeText: {
      fontSize: fs(10),
      marginTop: 4,
      color: colors.textSecondary,
      alignSelf: 'flex-end',
    },

    dateHeaderContainer: {
      alignItems: 'center',
      marginVertical: vs(12),
    },

    dateHeaderText: {
      fontSize: fs(12),
      fontFamily: Fonts.InterMedium,
      color: colors.textSecondary,
      backgroundColor: colors.surface,
      paddingHorizontal: s(12),
      paddingVertical: vs(4),
      borderRadius: s(12),
    },

    systemMessageContainer: {
      alignItems: 'center',
      marginVertical: vs(8),
    },

    systemMessageText: {
      fontSize: fs(11),
      fontFamily: Fonts.InterItalic,
      color: colors.textSecondary,
    },

    imageBubble: {
      maxWidth: '70%',
      borderRadius: s(16),
      overflow: 'hidden',
      backgroundColor: colors.surface,
    },

    messageImage: {
      width: s(200),
      height: s(200),
      resizeMode: 'cover',
    },

    imageTimeText: {
      fontSize: fs(10),
      color: colors.textSecondary,
      padding: s(6),
      alignSelf: 'flex-end',
    },

    locationBubble: {
      width: s(250),
      borderRadius: s(16),
      overflow: 'hidden',
      backgroundColor: colors.surface,
    },

    locationMap: {
      width: '100%',
      height: s(150),
    },

    locationFooter: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: s(8),
    },

    locationText: {
      fontSize: fs(12),
      fontFamily: Fonts.InterMedium,
      color: colors.textPrimary,
      marginLeft: s(4),
      flex: 1,
    },

    locationTime: {
      fontSize: fs(10),
      color: colors.textSecondary,
    },

    sheetContent: {
      padding: s(16),
    },

    sheetTitle: {
      fontSize: fs(18),
      fontFamily: Fonts.InterSemiBold,
      marginBottom: vs(16),
      textAlign: 'center',
    },

    sheetOption: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: vs(12),
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },

    sheetIcon: {
      width: s(48),
      height: s(48),
      borderRadius: s(24),
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: s(12),
    },

    sheetOptionText: { flex: 1 },

    sheetOptionTitle: {
      fontSize: fs(16),
      fontFamily: Fonts.InterSemiBold,
    },

    bottomWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: s(12),
      paddingVertical: vs(8),
      borderTopWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.background,
    },

    inputBox: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.surface,
      borderRadius: s(25),
      paddingHorizontal: s(12),
      minHeight: vs(48),
      maxHeight: vs(120),
    },

    textInput: {
      flex: 1,
      marginHorizontal: s(8),
      fontSize: fs(14),
      fontFamily: Fonts.InterRegular,
      color: colors.textPrimary,
      paddingVertical: vs(8),
    },

    sendButton: {
      width: s(48),
      height: s(48),
      borderRadius: s(24),
      justifyContent: 'center',
      alignItems: 'center',
      marginLeft: s(10),
      elevation: 3,
    },

    quickIconImg: {
      width: s(20),
      height: s(20),
      resizeMode: 'contain',
    },
  })