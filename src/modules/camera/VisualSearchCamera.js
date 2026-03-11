import React, { useEffect, useState, useMemo, useRef, useCallback } from 'react'
import { StyleSheet, View, TouchableOpacity, Text, Vibration, Image, Platform, Alert, Animated as RNAnimated, Easing } from 'react-native'
import { Camera, useCameraDevice } from 'react-native-vision-camera'
import { useNavigation } from '@react-navigation/native'
import { FileImage, X, Zap, ZapOff, Aperture, Image as ImageIcon, ChevronLeft } from 'lucide-react-native'
import { fs, s, vs } from '../../shared/constant'
import { useTheme } from '../../shared/context/ThemeContext'
import MainView from '../../shared/components/layout/MainView'
import ImagePickerService from '../../shared/services/mediapicker/imagePickerService'
import { GestureDetector, Gesture, GestureHandlerRootView } from 'react-native-gesture-handler'
import Animated, {
    useSharedValue,
    useAnimatedProps,
    withSpring,
    runOnJS
} from 'react-native-reanimated'

const AnimatedCamera = Animated.createAnimatedComponent(Camera)

const VisualSearchCamera = ({ route }) => {
    const navigation = useNavigation()
    const { colors } = useTheme()
    const styles = useMemo(() => getStyles(colors), [colors])

    const [hasPermission, setHasPermission] = useState(false)
    const [flash, setFlash] = useState('off')
    const [isCapturing, setIsCapturing] = useState(false)
    const [isCameraActive, setIsCameraActive] = useState(true)

    const camera = useRef(null)
    const device = useCameraDevice('back')

    // Zoom Logic
    const zoom = useSharedValue(1)
    const startZoom = useSharedValue(1)
    const [activeZoom, setActiveZoom] = useState(1)

    const minZoom = device?.minZoom ?? 1
    const maxZoom = Math.min(device?.maxZoom ?? 10, 10)

    useEffect(() => {
        if (device?.neutralZoom) {
            zoom.value = device.neutralZoom
            setActiveZoom(device.neutralZoom)
        }
    }, [device])

    const animatedProps = useAnimatedProps(() => ({
        zoom: zoom.value
    }))

    const pinchGesture = Gesture.Pinch()
        .onStart(() => {
            startZoom.value = zoom.value
        })
        .onUpdate((event) => {
            const newZoom = startZoom.value * event.scale
            zoom.value = Math.max(minZoom, Math.min(newZoom, maxZoom))
        })

    const zoomLevels = useMemo(() => {
        const levels = [1, 2, 4]
        if (minZoom < 1) {
            levels.unshift(minZoom)
        } else if (!levels.includes(minZoom)) {
            levels.unshift(minZoom)
        }
        return [...new Set(levels)].sort((a, b) => a - b)
    }, [minZoom])

    const setZoom = useCallback((level) => {
        const clampedLevel = Math.max(minZoom, Math.min(level, maxZoom))
        zoom.value = withSpring(clampedLevel)
        setActiveZoom(clampedLevel)
    }, [minZoom, maxZoom, zoom])

    useEffect(() => {
        const checkPermissions = async () => {
            const status = await Camera.getCameraPermissionStatus()
            if (status === 'granted') {
                setHasPermission(true)
            } else {
                const result = await Camera.requestCameraPermission()
                setHasPermission(result === 'granted')
                if (result !== 'granted') {
                    navigation.goBack()
                }
            }
        }
        checkPermissions()
    }, [])

    const handleTakePhoto = async () => {
        if (camera.current && !isCapturing) {
            try {
                setIsCapturing(true)
                Vibration.vibrate(50)
                const photo = await camera.current.takePhoto({
                    flash: flash,
                    enableAutoRedEyeReduction: true
                })

                navigation.replace('Search', {
                    visualSearchImage: `file://${photo.path}`
                })
            } catch (error) {
                console.error('Failed to take photo:', error)
            } finally {
                setIsCapturing(false)
            }
        }
    }

    const handlePickImage = async () => {
        setIsCameraActive(false);
        setTimeout(async () => {
            const result = await ImagePickerService.pickImageFromGallery()
            if (result) {
                navigation.replace('Search', {
                    visualSearchImage: result.uri
                })
            } else {
                setIsCameraActive(true);
            }
        }, 100);
    }

    if (!hasPermission) return <MainView style={styles.center}><Text>No Permission</Text></MainView>
    if (!device) return <MainView style={styles.center}><Text>No Device Found</Text></MainView>

    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <View style={styles.container}>
                <GestureDetector gesture={pinchGesture}>
                    <Animated.View style={StyleSheet.absoluteFill}>
                        <AnimatedCamera
                            ref={camera}
                            style={StyleSheet.absoluteFill}
                            device={device}
                            isActive={isCameraActive}
                            photo={true}
                            torch={flash}
                            animatedProps={animatedProps}
                        />
                    </Animated.View>
                </GestureDetector>

                {/* TOP CONTROLS */}
                <View style={styles.topBar}>
                    <TouchableOpacity
                        style={styles.iconBtn}
                        onPress={() => navigation.goBack()}
                    >
                        <ChevronLeft color="#fff" size={30} />
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.iconBtn}
                        onPress={() => setFlash(flash === 'on' ? 'off' : 'on')}
                    >
                        {flash === 'on' ? <Zap color="#FFD700" size={24} /> : <ZapOff color="#fff" size={24} />}
                    </TouchableOpacity>
                </View>

                {/* OVERLAY / MODERN SCANNER UI */}
                <View style={styles.overlay} pointerEvents="none">
                    <View style={styles.scannerContainer}>
                        {/* Corners */}
                        <View style={[styles.corner, styles.topLeft]} />
                        <View style={[styles.corner, styles.topRight]} />
                        <View style={[styles.corner, styles.bottomLeft]} />
                        <View style={[styles.corner, styles.bottomRight]} />
                    </View>
                    <Text style={styles.hintText}>Point at a product to search</Text>
                </View>

                {/* ZOOM CONTROLS */}
                <View style={styles.zoomContainer}>
                    {zoomLevels.map((level) => (
                        <TouchableOpacity
                            key={level}
                            style={[
                                styles.zoomBtn,
                                activeZoom === level && styles.zoomBtnActive
                            ]}
                            onPress={() => setZoom(level)}
                        >
                            <Text style={[
                                styles.zoomText,
                                activeZoom === level && styles.zoomTextActive
                            ]}>
                                {level < 1 ? `.${Math.round(level * 10)}` : Math.round(level)}x
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* BOTTOM CONTROLS */}
                <View style={styles.bottomBar}>
                    <TouchableOpacity style={styles.galleryBtn} onPress={handlePickImage}>
                        <ImageIcon color="#fff" size={28} />
                        <Text style={styles.btnLabel}>Gallery</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.captureBtn}
                        onPress={handleTakePhoto}
                        disabled={isCapturing}
                    >
                        <View style={styles.captureInner} />
                    </TouchableOpacity>

                    <View style={styles.galleryBtn} />
                </View>
            </View>
        </GestureHandlerRootView>
    )
}

const getStyles = (colors) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000'
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    topBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: s(20),
        paddingTop: vs(50),
        zIndex: 10
    },
    iconBtn: {
        width: s(44),
        height: s(44),
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.3)',
        borderRadius: 22
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center'
    },
    scannerContainer: {
        width: s(280),
        height: s(280),
        position: 'relative',
        justifyContent: 'center',
        alignItems: 'center',
    },
    corner: {
        position: 'absolute',
        width: s(30),
        height: s(30),
        borderColor: colors.primary, // Using theme color for premium feel
    },
    topLeft: {
        top: 0,
        left: 0,
        borderLeftWidth: 3,
        borderTopWidth: 3,
        borderTopLeftRadius: 15,
    },
    topRight: {
        top: 0,
        right: 0,
        borderRightWidth: 3,
        borderTopWidth: 3,
        borderTopRightRadius: 15,
    },
    bottomLeft: {
        bottom: 0,
        left: 0,
        borderLeftWidth: 3,
        borderBottomWidth: 3,
        borderBottomLeftRadius: 15,
    },
    bottomRight: {
        bottom: 0,
        right: 0,
        borderRightWidth: 3,
        borderBottomWidth: 3,
        borderBottomRightRadius: 15,
    },
    hintText: {
        color: '#fff',
        fontSize: fs(14),
        marginTop: vs(20),
        fontWeight: '600',
        textShadowColor: 'rgba(0,0,0,0.5)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 2
    },
    bottomBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: vs(150),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        paddingBottom: vs(30),
        backgroundColor: 'rgba(0,0,0,0.4)'
    },
    captureBtn: {
        width: s(76),
        height: s(76),
        borderRadius: 38,
        borderWidth: 4,
        borderColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center'
    },
    captureInner: {
        width: s(60),
        height: s(60),
        borderRadius: 30,
        backgroundColor: '#fff'
    },
    galleryBtn: {
        alignItems: 'center',
        width: s(60)
    },
    btnLabel: {
        color: '#fff',
        fontSize: fs(12),
        marginTop: vs(4),
        fontWeight: '500'
    },
    zoomContainer: {
        position: 'absolute',
        bottom: vs(160),
        alignSelf: 'center',
        flexDirection: 'row',
        backgroundColor: 'rgba(0,0,0,0.4)',
        borderRadius: 20,
        padding: 4,
    },
    zoomBtn: {
        width: s(40),
        height: s(40),
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 4,
    },
    zoomBtnActive: {
        backgroundColor: colors.primary,
    },
    zoomText: {
        color: '#fff',
        fontSize: fs(12),
        fontWeight: '700',
    },
    zoomTextActive: {
        color: '#fff',
    }
})

export default VisualSearchCamera
