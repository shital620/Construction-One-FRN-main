import React, { useMemo, useState, useEffect } from 'react'
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from 'react-native'

import { useTheme } from '../../shared/context/ThemeContext'
import { Fonts, s, vs, fs } from '../../shared/constant'
import { dummyImage } from '../../shared/constant/images'
import Ionicons from '@react-native-vector-icons/ionicons'
import MainView from '../../shared/components/layout/MainView'


const CallScreen = ({ navigation }) => {
  const theme = useTheme()
  const { colors = {} } = theme || {}
  const styles = useMemo(() => getStyles(colors), [colors])

  const [seconds, setSeconds] = useState(42) // demo timer

  // ⏱ Simple Call Timer
  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(prev => prev + 1)
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const formatTime = () => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `00:${mins < 10 ? '0' + mins : mins}:${secs < 10 ? '0' + secs : secs}`
  }

  return (
    <MainView topSafe bottomSafe>
    <View style={styles.container}>

      {/* TOP STATUS */}
      <Text style={styles.status}>Ongoing Call</Text>

      {/* CENTER CONTENT */}
      <View style={styles.centerSection}>
        <Image source={dummyImage.person1} style={styles.avatar} />
        <Text style={styles.name}>Aarav Sharma</Text>
        <Text style={styles.timer}>{formatTime()}</Text>
      </View>

      {/* BOTTOM BUTTONS */}
      <View style={styles.bottomRow}>

        {/* MUTE */}
        <TouchableOpacity style={styles.grayBtn}>
          <Ionicons name="mic-off-outline" size={22} color="#fff" />
        </TouchableOpacity>

        {/* END CALL */}
        <TouchableOpacity
          style={styles.endBtn}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="call" size={24} color="#fff" />
        </TouchableOpacity>

        {/* SPEAKER */}
        <TouchableOpacity style={styles.grayBtn}>
          <Ionicons name="volume-high-outline" size={22} color="#fff" />
        </TouchableOpacity>

      </View>

    </View>
   </MainView>
  )
}

export default CallScreen
const getStyles = (colors) =>
  StyleSheet.create({

    container: {
      flex: 1,
      backgroundColor: colors.background,
      paddingTop: vs(60),
      paddingBottom: vs(50),
      justifyContent: 'space-between',
      alignItems: 'center',
    },

    status: {
      fontSize: fs(12),
      fontFamily: Fonts.InterMedium,
      color: colors.textSecondary,
    },

    centerSection: {
      alignItems: 'center',
    },

    avatar: {
      width: s(140),
      height: s(140),
      borderRadius: s(70),
      marginBottom: vs(20),
    },

    name: {
      fontSize: fs(18),
      fontFamily: Fonts.InterSemiBold,
      color: colors.textPrimary,
    },

    timer: {
      fontSize: fs(12),
      fontFamily: Fonts.InterRegular,
      color: colors.textSecondary,
      marginTop: vs(6),
    },

    bottomRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '70%',
      alignItems: 'center',
    },

    grayBtn: {
      width: s(55),
      height: s(55),
      borderRadius: s(30),
      backgroundColor: '#BDBDBD',
      justifyContent: 'center',
      alignItems: 'center',
    },

    endBtn: {
      width: s(65),
      height: s(65),
      borderRadius: s(35),
      backgroundColor:colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
    },

  })