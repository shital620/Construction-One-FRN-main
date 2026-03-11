import React, { useState, useRef, useCallback, useMemo } from 'react'
import {
  FlatList,
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  Animated,
} from 'react-native'
import MainView from '../../../shared/components/layout/MainView'
import CustomHeader from '../../../shared/components/layout/CustomHeader'
import FavoriteCard from '../../../shared/components/common/FavoriteCard'
import { dummyImage } from '../../../shared/constant/images'
import { s, vs, fs, Fonts } from '../../../shared/constant'
import Ionicons from '@react-native-vector-icons/ionicons'
import { useTheme } from '../../../shared/context/ThemeContext'

const INITIAL_WISHLIST = [
  { id: '1', title: 'OPC 43 Cement', description: 'High-strength cement for durable construction.', price: '350/kg', image: dummyImage.cement },
  { id: '2', title: 'UltraTech Cement', description: 'High-strength cement for durable construction.', price: '410/kg', image: dummyImage.cement2 || dummyImage.cement },
  { id: '3', title: 'Ambuja Cement', description: 'High-strength cement for durable construction.', price: '400/kg', image: dummyImage.bundlebucket || dummyImage.cement },
  { id: '4', title: 'JK Super Cement', description: 'High-strength cement for durable construction.', price: '390/kg', image: dummyImage.matrial || dummyImage.cement },
]

const TOAST_HEIGHT = vs(76)
const MAX_TOAST_IMAGES = 3

const WishlistScreen = ({ navigation }) => {
  const { colors } = useTheme()

  const [favSet, setFavSet] = useState(
    () => new Set(INITIAL_WISHLIST.map(i => i.id))
  )

  // Map of itemId -> quantity
  const [qtyMap, setQtyMap] = useState(new Map())

  const toastY = useRef(new Animated.Value(TOAST_HEIGHT)).current
  const isToastVisible = useRef(false)

  // Items with qty > 0
  const cartItems = useMemo(
    () => INITIAL_WISHLIST.filter(i => (qtyMap.get(i.id) ?? 0) > 0),
    [qtyMap]
  )

  const totalItems = useMemo(
    () => [...qtyMap.values()].reduce((s, v) => s + v, 0),
    [qtyMap]
  )

  const slideUp = () => {
    if (isToastVisible.current) return
    isToastVisible.current = true
    Animated.spring(toastY, { toValue: 0, useNativeDriver: true, speed: 20, bounciness: 6 }).start()
  }

  const slideDown = () => {
    isToastVisible.current = false
    Animated.timing(toastY, { toValue: TOAST_HEIGHT, duration: 220, useNativeDriver: true }).start()
  }

  const toggleFav = (item) => {
    setFavSet(prev => {
      const next = new Set(prev)
      next.has(item.id) ? next.delete(item.id) : next.add(item.id)
      return next
    })
  }

  const handleAddToCart = useCallback((item) => {
    setQtyMap(prev => {
      const next = new Map(prev)
      next.set(item.id, 1)
      return next
    })
    slideUp()
  }, [])

  const handleIncrement = useCallback((item) => {
    setQtyMap(prev => {
      const next = new Map(prev)
      next.set(item.id, (next.get(item.id) ?? 0) + 1)
      return next
    })
    slideUp()
  }, [])

  const handleDecrement = useCallback((item) => {
    setQtyMap(prev => {
      const next = new Map(prev)
      const newQty = (next.get(item.id) ?? 1) - 1
      if (newQty <= 0) {
        next.delete(item.id)
        // hide toast if cart is now empty
        setTimeout(() => {
          setQtyMap(current => {
            if (current.size === 0) slideDown()
            return current
          })
        }, 0)
      } else {
        next.set(item.id, newQty)
      }
      return next
    })
  }, [])

  const handleToastPress = () => {
    slideDown()
    navigation.navigate('Checkout')
  }

  const toastImages = cartItems.slice(0, MAX_TOAST_IMAGES)
  const extraCount = cartItems.length - MAX_TOAST_IMAGES

  return (
    <MainView topSafe bottomSafe>
      <CustomHeader title="Wishlist" />

      <FlatList
        data={INITIAL_WISHLIST}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <FavoriteCard
            item={item}
            isFav={favSet.has(item.id)}
            qty={qtyMap.get(item.id) ?? 0}
            onToggleFav={toggleFav}
            onAddToCart={handleAddToCart}
            onIncrement={handleIncrement}
            onDecrement={handleDecrement}
          />
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />

      {/* ── Blinkit-style green multi-item cart toast ── */}
      <Animated.View
        style={[styles.toast, { transform: [{ translateY: toastY }] }]}
        pointerEvents={cartItems.length > 0 ? 'auto' : 'none'}
      >
        <TouchableOpacity
          style={styles.toastInner}
          activeOpacity={0.92}
          onPress={handleToastPress}
        >
          {/* Stacked product images — max 3 */}
          <View style={styles.imagesRow}>
            {toastImages.map((item, idx) => (
              <View
                key={item.id}
                style={[
                  styles.toastImageWrapper,
                  idx > 0 && { marginLeft: -s(10) },
                  { zIndex: MAX_TOAST_IMAGES - idx },
                ]}
              >
                <Image source={item.image} style={styles.toastImage} resizeMode="cover" />
              </View>
            ))}
            {extraCount > 0 && (
              <View style={[styles.toastImageWrapper, styles.extraBadge, { marginLeft: -s(10) }]}>
                <Text style={styles.extraText}>+{extraCount}</Text>
              </View>
            )}
          </View>

          {/* Text */}
          <View style={styles.toastTextCol}>
            <Text style={styles.toastTitle}>
              {totalItems} item{totalItems > 1 ? 's' : ''} in cart
            </Text>
            <Text style={styles.toastSub}>Tap to go to checkout →</Text>
          </View>

          <Ionicons name="chevron-forward" size={s(22)} color="#fff" />
        </TouchableOpacity>
      </Animated.View>
    </MainView>
  )
}

export default WishlistScreen

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: s(16),
    paddingTop: vs(12),
    paddingBottom: vs(110),
  },

  /* ── TOAST ── */
  toast: {
    position: 'absolute',
    bottom: vs(16),
    left: s(16),
    right: s(16),
    borderRadius: s(16),
    overflow: 'hidden',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: vs(4) },
    shadowOpacity: 0.25,
    shadowRadius: s(8),
  },
  toastInner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A9E3F',
    paddingVertical: vs(12),
    paddingHorizontal: s(14),
    gap: s(12),
  },
  imagesRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  toastImageWrapper: {
    width: s(42),
    height: s(42),
    borderRadius: s(10),
    overflow: 'hidden',
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#1A9E3F',
  },
  toastImage: {
    width: '100%',
    height: '100%',
  },
  extraBadge: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  extraText: {
    color: '#fff',
    fontSize: fs(12),
    fontFamily: Fonts.PoppinsSemiBold,
  },
  toastTextCol: {
    flex: 1,
  },
  toastTitle: {
    fontSize: fs(14),
    fontFamily: Fonts.PoppinsSemiBold,
    color: '#fff',
    marginBottom: vs(1),
  },
  toastSub: {
    fontSize: fs(11),
    fontFamily: Fonts.PoppinsRegular,
    color: 'rgba(255,255,255,0.85)',
  },
})