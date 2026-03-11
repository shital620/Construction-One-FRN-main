import React, {
    useMemo,
    forwardRef,
    useCallback,
    useState,
} from 'react'
import {
    View,
    TouchableOpacity,
    StyleSheet,
    TextInput,
    ActivityIndicator,
} from 'react-native'
import {
    BottomSheetModal,
    BottomSheetBackdrop,
    BottomSheetFlatList,
} from '@gorhom/bottom-sheet'
import { LocateFixed, Plus, Search } from 'lucide-react-native'

import AppText from '../../../shared/components/ui/AppText'
import { useTheme } from '../../../shared/context/ThemeContext'
import { s, vs, fs, FONTS } from '../../../shared/constant'
import SavedAddressCard from './SavedAddressCard'
import DeleteAddressModal from './DeleteAddressModal'

const GOOGLE_API_KEY = 'YOUR_APAIzaSyCtM1jo8qzhEn2XZ8SVCoboULcondCjZioI_KEY'

const INITIAL_ADDRESSES = [
    {
        id: '1',
        name: 'Home',
        address: 'Vijay Nagar, Indore',
        phone: '9876543210',
    },
    {
        id: '2',
        name: 'Work',
        address: 'Scheme 78, Indore',
        phone: '9876543210',
    },
]

const SelectLocationBottomSheet = forwardRef(
    ({ onUseCurrent, onAddAddress, onLocationSelect }, ref) => {

        const { colors } = useTheme()
        const styles = useMemo(() => createStyles(colors), [colors])
        const snapPoints = useMemo(() => ['80%', '90%'], [])

        const [search, setSearch] = useState('')
        const [results, setResults] = useState([])
        const [loading, setLoading] = useState(false)
        const [selectedId, setSelectedId] = useState(null)
        const [addresses, setAddresses] = useState(INITIAL_ADDRESSES)
        const [deleteId, setDeleteId] = useState(null)

        const isSearching = search.trim().length > 0

        /* ---------------- SEARCH LOCATION ---------------- */

        const handleSearch = async (text) => {
            setSearch(text)

            if (!text.trim()) {
                setResults([])
                return
            }

            try {
                setLoading(true)

                const response = await fetch(
                    `https://maps.googleapis.com/maps/api/geocode/json?address=${text}&key=${GOOGLE_API_KEY}&components=country:in`
                )

                const data = await response.json()

                const formatted =
                    data?.results?.map(item => ({
                        id: item.place_id,
                        address: item.formatted_address,
                        latitude: item.geometry.location.lat,
                        longitude: item.geometry.location.lng,
                    })) || []

                setResults(formatted)

            } catch (error) {
                console.log('Search error:', error)
            } finally {
                setLoading(false)
            }
        }

        /* ---------------- DELETE ADDRESS ---------------- */

        const confirmDelete = () => {
            setAddresses(prev =>
                prev.filter(item => item.id !== deleteId)
            )
            setDeleteId(null)
        }

        /* ---------------- BACKDROP ---------------- */

        const renderBackdrop = useCallback(
            (props) => (
                <BottomSheetBackdrop
                    {...props}
                    appearsOnIndex={0}
                    disappearsOnIndex={-1}
                    opacity={0.5}
                />
            ),
            []
        )

        const data = isSearching ? results : addresses

        return (
            <>
                <BottomSheetModal
                    ref={ref}
                    index={0}
                    snapPoints={snapPoints}
                    enablePanDownToClose
                    backdropComponent={renderBackdrop}
                    backgroundStyle={styles.sheetBackground}
                    keyboardBehavior="interactive"
                    android_keyboardInputMode="adjustResize"
                >
                    <BottomSheetFlatList
                        data={data}
                        keyExtractor={(item) => item.id}
                        showsVerticalScrollIndicator={false}
                        keyboardShouldPersistTaps="handled"
                        contentContainerStyle={styles.listContainer}
                        ListHeaderComponent={
                            <>
                                <AppText style={styles.heading}>
                                    Select Location
                                </AppText>

                                <View style={styles.searchBox}>
                                    <Search size={16} color={colors.textSecondary} />
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Search by pincode or area"
                                        placeholderTextColor={colors.textSecondary}
                                        value={search}
                                        onChangeText={handleSearch}
                                    />
                                    {loading && (
                                        <ActivityIndicator
                                            size="small"
                                            color={colors.primary}
                                        />
                                    )}
                                </View>

                                {!isSearching && (
                                    <>
                                        <TouchableOpacity
                                            style={styles.optionRow}
                                            onPress={() => {
                                                ref?.current?.dismiss()
                                                onUseCurrent?.()
                                            }}
                                        >
                                            <LocateFixed size={18} color={colors.primary} />
                                            <AppText style={styles.optionText}>
                                                Use Current Location
                                            </AppText>
                                        </TouchableOpacity>

                                        <TouchableOpacity
                                            style={styles.optionRow}
                                            // onPress={onAddAddress}
                                            onPress={() => {
                                                ref?.current?.dismiss()
                                                onAddAddress?.()
                                            }}
                                        >
                                            <Plus size={18} color={colors.success} />
                                            <AppText style={styles.optionText}>
                                                Add New Address
                                            </AppText>
                                        </TouchableOpacity>

                                        <View style={styles.divider} />
                                    </>
                                )}
                            </>
                        }
                        renderItem={({ item }) =>
                            isSearching ? (
                                <TouchableOpacity
                                    style={styles.resultItem}
                                    onPress={() => {
                                        onLocationSelect?.(item)
                                        ref?.current?.dismiss()
                                    }}
                                >
                                    <AppText style={styles.resultText}>
                                        {item.address}
                                    </AppText>
                                </TouchableOpacity>
                            ) : (
                                <SavedAddressCard
                                    name={item.name}
                                    address={item.address}
                                    phone={item.phone}
                                    selected={selectedId === item.id}
                                    onSelect={() => setSelectedId(item.id)}
                                    onEdit={() => console.log('Edit')}
                                    onDelete={() => setDeleteId(item.id)}
                                />
                            )
                        }
                    />
                </BottomSheetModal>

                <DeleteAddressModal
                    visible={!!deleteId}
                    onCancel={() => setDeleteId(null)}
                    onConfirm={confirmDelete}
                />
            </>
        )
    }
)

export default SelectLocationBottomSheet

/* ---------------- STYLES ---------------- */

const createStyles = (colors) =>
    StyleSheet.create({

        sheetBackground: {
            backgroundColor: colors.surface,
            borderTopLeftRadius: 28,
            borderTopRightRadius: 28,
        },

        listContainer: {
            paddingHorizontal: s(20),
            paddingBottom: vs(40),
        },

        heading: {
            fontSize: fs(20),
            fontFamily: FONTS.MontserratSemiBold,
            marginBottom: vs(20),
            color: colors.textPrimary,
        },

        searchBox: {
            flexDirection: 'row',
            alignItems: 'center',
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: 30,
            paddingHorizontal: s(16),
            height: vs(48),
            marginBottom: vs(18),
            backgroundColor: colors.background,
        },

        input: {
            flex: 1,
            marginHorizontal: s(10),
            fontSize: fs(14),
            color: colors.textPrimary,
        },

        optionRow: {
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: vs(14),
        },

        optionText: {
            marginLeft: s(12),
            fontSize: fs(15),
            fontFamily: FONTS.MontserratSemiBold,
            color: colors.textPrimary,
        },

        divider: {
            height: 1,
            backgroundColor: colors.border,
            marginVertical: vs(10),
        },

        resultItem: {
            paddingVertical: vs(14),
            borderBottomWidth: 1,
            borderBottomColor: colors.border,
        },

        resultText: {
            fontSize: fs(14),
            color: colors.textPrimary,
        },
    })