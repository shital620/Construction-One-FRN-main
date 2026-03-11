import React, { useMemo, useRef, useState, useEffect } from 'react'
import {
    View,
    TextInput,
    FlatList,
    TouchableOpacity,
    StyleSheet,
    Image,
    ActivityIndicator,
    Animated,
    Easing,
    Keyboard
} from 'react-native'

import MainView from '../../../shared/components/layout/MainView'
import CustomHeader from '../../../shared/components/layout/CustomHeader'
import AppText from '../../../shared/components/ui/AppText'
import { useTheme } from '../../../shared/context/ThemeContext'
import { Search as SearchIcon, Mic, X, SlidersHorizontal, Image as ImageIcon } from 'lucide-react-native'
import { s, vs, fs } from '../../../shared/constant'
import ProductResultCard from '../../../shared/components/customCards/ProductCard'
import { dummyImage, Icon } from '../../../shared/constant/images'
import SearchFilterSheet from '../../../shared/components/bottomsheetmodal/SearchFilterSheet'
import { useNavigation, useRoute } from '@react-navigation/native'
import { Camera as CameraIcon } from 'lucide-react-native'

const RECENT_SEARCHES = [
    'Cement',
    'TMT Bar',
    'Wall Putty',
    'ACC Cement',
    'Asian Paint'
]

const SEARCH_RESULTS = [
    {
        id: '1',
        name: 'Ultra Marine Plus Cement',
        image: dummyImage.cement,
        rating: '4.0',
        vendor: 'Ramesh Hardware Store',
        weight: '50 Kg Bag',
        price: '400',
        oldPrice: '500',
        discount: 14
    },
    {
        id: '2',
        name: 'JK Super Cement',
        image: dummyImage.cement,
        rating: '4.0',
        vendor: 'Ramesh Hardware Store',
        weight: '50 Kg Bag',
        price: '400',
        oldPrice: '500',
        discount: 14
    },
    {
        id: '3',
        name: 'JK Super Cement',
        image: dummyImage.cement,
        rating: '4.0',
        vendor: 'Ramesh Hardware Store',
        weight: '50 Kg Bag',
        price: '400',
        oldPrice: '500',
        discount: 14
    },
    {
        id: '4',
        name: 'JK Super Cement',
        image: dummyImage.cement,
        rating: '4.0',
        vendor: 'Ramesh Hardware Store',
        weight: '50 Kg Bag',
        price: '400',
        oldPrice: '500',
        discount: 14
    }
]


const Search = () => {

    const { colors } = useTheme()
    const styles = useMemo(() => createStyles(colors), [colors])

    const filterRef = useRef(null)
    const navigation = useNavigation()
    const route = useRoute()
    const [query, setQuery] = useState('')
    const [selectedImage, setSelectedImage] = useState(route.params?.visualSearchImage || null)
    const [isSearching, setIsSearching] = useState(false)
    const [shouldFocus, setShouldFocus] = useState(!route.params?.visualSearchImage && !route.params?.voiceQuery)
    const [searchStatus, setSearchStatus] = useState('')
    const scanAnim = useRef(new Animated.Value(0)).current

    useEffect(() => {
        if (route.params?.visualSearchImage) {
            handleVisualSearch(route.params.visualSearchImage)
            // Clear param to avoid re-triggering
            navigation.setParams({ visualSearchImage: undefined })
        }
        if (route.params?.voiceQuery) {
            setQuery(route.params.voiceQuery)
            // Clear param to avoid re-triggering
            navigation.setParams({ voiceQuery: undefined })
        }
    }, [route.params?.visualSearchImage, route.params?.voiceQuery])

    const startScanning = () => {
        scanAnim.setValue(0)
        Animated.loop(
            Animated.sequence([
                Animated.timing(scanAnim, {
                    toValue: 1,
                    duration: 1500,
                    easing: Easing.linear,
                    useNativeDriver: true,
                }),
                Animated.timing(scanAnim, {
                    toValue: 0,
                    duration: 1500,
                    easing: Easing.linear,
                    useNativeDriver: true,
                })
            ])
        ).start()
    }

    const handleVisualSearch = async (imageUri) => {
        Keyboard.dismiss()
        setSelectedImage(imageUri)
        setIsSearching(true)
        setSearchStatus('Processing image...')
        startScanning()

        // Phase 1: Analyzing
        setTimeout(() => setSearchStatus('Analyzing shapes...'), 800)

        // Phase 2: Identification
        setTimeout(() => setSearchStatus('Identifying texture & brand...'), 1600)

        // Phase 3: Completion
        setTimeout(() => {
            setIsSearching(false)
            setSearchStatus('')
            setQuery('Cement') // Pre-filling based on "recognition"
            setShouldFocus(true) // Open keyboard after visual search completes
            scanAnim.stopAnimation()
        }, 3000)
    }

    const showResults = query.trim().length > 0

    const renderRecentItem = ({ item }) => (
        <View style={styles.recentItem}>
            <SearchIcon size={16} color={colors.textSecondary} />
            <AppText style={styles.recentText}>{item}</AppText>
            <TouchableOpacity>
                <X size={16} color={colors.textSecondary} />
            </TouchableOpacity>
        </View>
    )

    const renderResultItem = ({ item }) => (
        <ProductResultCard item={item} onPress={() =>
            navigation.navigate('ProductDetail', { product: item })
        } />
    )

    return (
        <MainView topSafe bottomSafe>

            <CustomHeader title="Search" noShadow={true} />

            <View style={styles.container}>

                {/* SEARCH INPUT */}
                <View style={styles.searchBox}>
                    <SearchIcon size={18} color={colors.textSecondary} />

                    <TextInput
                        value={query}
                        onChangeText={setQuery}
                        placeholder="Search cement, pipes"
                        placeholderTextColor={colors.textSecondary}
                        style={styles.input}
                        autoFocus={shouldFocus}
                        editable={!isSearching}
                        onFocus={() => {
                            filterRef.current?.close()
                        }}
                    />

                    {!!selectedImage && (
                        <View style={styles.visualSearchPreview}>
                            <Image
                                source={{ uri: selectedImage }}
                                style={styles.previewImage}
                            />
                            <TouchableOpacity
                                style={styles.removePreview}
                                onPress={() => setSelectedImage(null)}
                            >
                                <X size={12} color={colors.background} />
                            </TouchableOpacity>
                        </View>
                    )}

                    {query.length > 0 && (
                        <TouchableOpacity onPress={() => setQuery('')}>
                            <X size={18} color={colors.textSecondary} />
                        </TouchableOpacity>
                    )}

                    <TouchableOpacity
                        style={[styles.cameraBtn, !!selectedImage && styles.cameraBtnActive]}
                        onPress={() => {
                            Keyboard.dismiss()
                            navigation.replace('VisualSearchCamera', { from: 'Search' })
                        }}
                    >
                        <CameraIcon size={20} color={selectedImage ? colors.background : colors.primary} />
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={async () => {
                            Keyboard.dismiss()
                            const { startVoiceSearch } = require('../../../shared/services/voiceSearchService');
                            const text = await startVoiceSearch();
                            if (text) {
                                setQuery(text);
                            }
                        }}
                    >
                        <Image
                            source={Icon.mic}
                            style={{ width: s(18), height: s(18), tintColor: colors.textSecondary }}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => {
                        Keyboard.dismiss()
                        filterRef.current?.expand()

                    }}>
                        <SlidersHorizontal
                            size={18}
                            color={colors.textSecondary}
                        />
                    </TouchableOpacity>

                </View>

                {/* CONTENT */}
                {showResults ? (
                    <FlatList
                        key="results"
                        data={SEARCH_RESULTS}
                        renderItem={renderResultItem}
                        keyExtractor={(item) => item.id}
                        numColumns={2}
                        columnWrapperStyle={styles.columnWrapper}
                    />
                ) : (
                    <FlatList
                        key="recent"
                        data={RECENT_SEARCHES}
                        renderItem={renderRecentItem}
                        keyExtractor={(item, index) => index.toString()}
                    />
                )}

                {/* CONTENT OVERLAY LOADER */}
                {isSearching && (
                    <View style={styles.overlayLoader}>
                        <View style={styles.scannerWrapper}>
                            {/* CORNER ACCENTS */}
                            <View style={[styles.corner, styles.topLeft]} />
                            <View style={[styles.corner, styles.topRight]} />
                            <View style={[styles.corner, styles.bottomLeft]} />
                            <View style={[styles.corner, styles.bottomRight]} />

                            <Image
                                source={{ uri: selectedImage }}
                                style={styles.scanningImage}
                                resizeMode="cover"
                            />
                            <Animated.View
                                style={[
                                    styles.scanLine,
                                    {
                                        transform: [{
                                            translateY: scanAnim.interpolate({
                                                inputRange: [0, 1],
                                                outputRange: [0, vs(260)]
                                            })
                                        }]
                                    }
                                ]}
                            />
                        </View>
                        <ActivityIndicator size="small" color={colors.primary} style={{ marginTop: vs(30) }} />
                        <AppText style={styles.loaderText}>{searchStatus}</AppText>
                    </View>
                )}

            </View>
            <SearchFilterSheet
                ref={filterRef}
                onApply={(data) => console.log(data)}
            />
        </MainView>
    )
}

export default Search


const createStyles = (colors) =>
    StyleSheet.create({

        container: {
            flex: 1,
            paddingHorizontal: s(16),
            paddingTop: vs(10),
        },

        searchBox: {
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: s(14),
            height: vs(48),
            borderRadius: 14,
            backgroundColor: colors.surface,
            marginBottom: vs(20),
            gap: 8
        },

        input: {
            flex: 1,
            fontSize: fs(14),
            color: colors.textPrimary,
            paddingVertical: 0
        },

        visualSearchPreview: {
            width: s(36),
            height: s(36),
            borderRadius: 8,
            overflow: 'hidden',
            marginRight: s(4),
            position: 'relative',
            borderWidth: 1,
            borderColor: colors.border
        },

        previewImage: {
            width: '100%',
            height: '100%',
        },

        removePreview: {
            position: 'absolute',
            top: -2,
            right: -2,
            backgroundColor: colors.danger,
            borderRadius: 10,
            padding: 2
        },

        cameraBtn: {
            width: s(36),
            height: s(36),
            borderRadius: 18,
            backgroundColor: colors.primary + '10',
            justifyContent: 'center',
            alignItems: 'center',
        },

        cameraBtnActive: {
            backgroundColor: colors.primary,
        },

        sectionTitle: {
            fontSize: fs(16),
            fontWeight: '700',
            marginBottom: vs(12),
            color: colors.textPrimary
        },

        columnWrapper: {
            justifyContent: 'space-between'
        },

        listContent: {
            paddingBottom: vs(20)
        },

        recentItem: {
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: vs(14),
        },

        recentText: {
            flex: 1,
            marginLeft: s(10),
            fontSize: fs(14),
            color: colors.textPrimary
        },

        overlayLoader: {
            ...StyleSheet.absoluteFillObject,
            backgroundColor: 'rgba(255,255,255,0.7)',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 10
        },

        loaderText: {
            marginTop: vs(8),
            fontSize: fs(14),
            color: colors.primary,
            fontWeight: '600'
        },

        scannerWrapper: {
            width: s(260),
            height: vs(260),
            borderRadius: 20,
            overflow: 'hidden',
            backgroundColor: colors.surface,
            position: 'relative'
        },

        corner: {
            position: 'absolute',
            width: s(25),
            height: s(25),
            borderColor: colors.primary,
            zIndex: 5
        },
        topLeft: {
            top: 0,
            left: 0,
            borderLeftWidth: 3,
            borderTopWidth: 3,
            borderTopLeftRadius: 20
        },
        topRight: {
            top: 0,
            right: 0,
            borderRightWidth: 3,
            borderTopWidth: 3,
            borderTopRightRadius: 20
        },
        bottomLeft: {
            bottom: 0,
            left: 0,
            borderLeftWidth: 3,
            borderBottomWidth: 3,
            borderBottomLeftRadius: 20
        },
        bottomRight: {
            bottom: 0,
            right: 0,
            borderRightWidth: 3,
            borderBottomWidth: 3,
            borderBottomRightRadius: 20
        },

        scanningImage: {
            width: '100%',
            height: '100%',
            opacity: 0.5
        },

        scanLine: {
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 4,
            backgroundColor: colors.primary,
            shadowColor: colors.primary,
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.8,
            shadowRadius: 10,
            elevation: 10,
            zIndex: 4
        }

    })

