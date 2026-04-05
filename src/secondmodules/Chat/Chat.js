import React, { useMemo, useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  TextInput,
} from 'react-native'

import Ionicons from '@react-native-vector-icons/ionicons'
import MainView from '../../shared/components/layout/MainView'
import CustomHeader from '../../shared/components/layout/CustomHeader'
import { useTheme } from '../../shared/context/ThemeContext'
import { Fonts, s, vs, fs } from '../../shared/constant'
import { dummyImage } from '../../shared/constant/images'

const Chat = ({ navigation }) => {
  const theme = useTheme()
  const { colors = {} } = theme || {}
  const styles = useMemo(() => getStyles(colors), [colors])

  const [search, setSearch] = useState('')

  
  const chats = [
    { id: '1', name: 'Aarav Sharma', msg: 'Can we finalize the site visit tomorrow?', time: '08:30 AM', image: dummyImage.person1 },
    { id: '2', name: 'BuildRight Constructions', msg: 'Cost estimate has been shared.', time: '10:30 AM', image: dummyImage.person2 },
    { id: '3', name: 'Rohit Mehta', msg: 'Can you please reduce the cost?', time: '10:30 AM', image: dummyImage.person3 },
    { id: '4', name: 'SteelFrame Engineers', msg: 'Where are you located?', time: '12:30 PM', image: dummyImage.person4 },
    { id: '5', name: 'PrimeBuild Contractors', msg: 'We can start work next week.', time: '04:30 PM', image: dummyImage.person5 },
    { id: '6', name: 'GreenScape Solutions', msg: 'Please check the updated design.', time: '05:34 PM', image: dummyImage.person6 },
    { id: '7', name: 'RK Plumbing Works', msg: 'Material delivered at site.', time: '10:30 AM', image: dummyImage.person7 },
    { id: '8', name: 'SkyHigh Elevators', msg: 'Inspection scheduled for Friday.', time: '08:30 AM', image: dummyImage.person4 },
    { id: '9', name: 'Deepak Operator', msg: 'Machine is ready for dispatch.', time: '10:30 AM', image: dummyImage.person5 },
    { id: '10', name: 'SafeNest Waterproofing', msg: 'Work completed successfully.', time: '10:30 AM', image: dummyImage.person1 },
    { id: '11', name: 'Rajul Accessories Provider', msg: 'Where are you located?', time: '12:30 PM', image: dummyImage.person1 },
    { id: '12', name: 'Rock Operators', msg: 'Can you please confirm the schedule?', time: '09:15 AM', image: dummyImage.person2 },
    { id: '13', name: 'BrightSpark Electricals', msg: 'Quotation shared via email.', time: '07:45 AM', image: dummyImage.person3 },
    { id: '14', name: 'Urban Interior Studio', msg: 'Let’s finalize the flooring design.', time: 'Yesterday', image: dummyImage.person4 },
    { id: '15', name: 'MaxBuild Suppliers', msg: 'Cement stock available.', time: 'Yesterday', image: dummyImage.person5 },
  ]

  // ✅ WORKING SEARCH FILTER
  const filteredChats = useMemo(() => {
    if (!search.trim()) return chats

    return chats.filter(chat =>
      chat.name.toLowerCase().includes(search.toLowerCase()) ||
      chat.msg.toLowerCase().includes(search.toLowerCase())
    )
  }, [search, chats])

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.chatItem}
      onPress={() => navigation.navigate('ChatDetail', { userName: item.name })}
    >
      <Image source={item.image} style={styles.avatar} />

      <View style={styles.textContainer}>
        <Text style={styles.name}>{item.name}</Text>

        <View style={styles.messageRow}>
          <Ionicons
            name="checkmark-done"
            size={14}
            color="#4FC3F7"
          />
          <Text style={styles.message} numberOfLines={1}>
            {item.msg}
          </Text>
        </View>
      </View>

      <Text style={styles.time}>{item.time}</Text>
    </TouchableOpacity>
  )

  return (
    <MainView topSafe bottomSafe>
      <CustomHeader title="Chat" />

      {/* SEARCH BAR */}
      <View style={styles.searchContainer}>
        <Ionicons
          name="search"
          size={18}
          color={colors.textSecondary}
        />

        <TextInput
          placeholder="Search"
          placeholderTextColor={colors.textSecondary}
          style={styles.searchInput}
          value={search}
          onChangeText={setSearch}
        />

        {/* Clear button */}
        {search.length > 0 ? (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Ionicons
              name="close-circle"
              size={18}
              color={colors.textSecondary}
            />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={() => alert('Mic Clicked')}>
            <Ionicons
              name="mic-outline"
              size={18}
              color={colors.textSecondary}
            />
          </TouchableOpacity>
        )}
      </View>

      {/* CHAT LIST */}
      <FlatList
        data={filteredChats}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: vs(20) }}
        ItemSeparatorComponent={() => (
          <View style={styles.divider} />
        )}
        keyboardShouldPersistTaps="handled"
      />
    </MainView>
  )
}

export default Chat

const getStyles = (colors) =>
  StyleSheet.create({
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.background,
      marginHorizontal: s(14),
      marginVertical: vs(10),
      borderRadius: s(12),
      paddingHorizontal: s(12),
      paddingVertical: vs(8),
      borderColor:colors.border,
      borderWidth:1
    },

    searchInput: {
      flex: 1,
      marginHorizontal: s(8),
      fontFamily: Fonts.InterRegular,
      fontSize: fs(13),
      color: colors.textPrimary,
    },

    chatItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: s(14),
      paddingVertical: vs(10),
    },

    avatar: {
      width: s(50),
      height: s(50),
      borderRadius: s(25),
      marginRight: s(12),
    },

    textContainer: {
      flex: 1,
    },

    name: {
      fontSize: fs(14),
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
      marginBottom: vs(4),
    },

    messageRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },

    message: {
      fontSize: fs(12),
      fontFamily: Fonts.InterRegular,
      color: colors.textSecondary,
      marginLeft: s(4),
      flex: 1,
    },

    time: {
      fontSize: fs(11),
      color: colors.textSecondary,
      fontFamily: Fonts.InterRegular,
    },

    divider: {
      height: 1,
      backgroundColor: colors.border,
      marginLeft: s(76),
    },
  })