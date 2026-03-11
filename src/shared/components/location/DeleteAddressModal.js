import React, { useMemo } from 'react'
import {
    View,
    Modal,
    StyleSheet,
    TouchableOpacity,
    Pressable,
} from 'react-native'
import AppText from '../../../shared/components/ui/AppText'
import { useTheme } from '../../../shared/context/ThemeContext'
import { s, vs, fs, FONTS } from '../../../shared/constant'

const DeleteAddressModal = ({ visible, onCancel, onConfirm }) => {
    const { colors } = useTheme()
    const styles = useMemo(() => createStyles(colors), [colors])

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            statusBarTranslucent
            onRequestClose={onCancel}   // 🔥 Android back button fix
        >
            <View style={styles.overlay}>

                {/* Click outside to close */}
                <Pressable style={StyleSheet.absoluteFill} onPress={onCancel} />

                <View style={styles.card}>
                    <AppText style={styles.title}>
                        Delete Address
                    </AppText>

                    <AppText style={styles.message}>
                        Are you sure you want to delete this address?
                        {'\n'}
                        This action can not be undone
                    </AppText>

                    <View style={styles.row}>
                        <TouchableOpacity
                            style={styles.cancelBtn}
                            onPress={onCancel}
                            activeOpacity={0.8}
                        >
                            <AppText style={styles.cancelText}>Cancel</AppText>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.deleteBtn}
                            onPress={onConfirm}
                            activeOpacity={0.85}
                        >
                            <AppText style={styles.deleteText}>Delete</AppText>
                        </TouchableOpacity>
                    </View>
                </View>

            </View>
        </Modal>
    )
}

export default DeleteAddressModal

const createStyles = (colors) =>
    StyleSheet.create({

        overlay: {
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.5)',
            justifyContent: 'center',
            alignItems: 'center',
            paddingHorizontal: s(24),
        },

        card: {
            width: '100%',
            backgroundColor: colors.card,
            borderRadius: 24,
            paddingVertical: vs(24),
            paddingHorizontal: s(20),
            elevation: 10,
        },

        title: {
            fontSize: fs(20),
            fontFamily: FONTS.MontserratSemiBold,
            textAlign: 'center',
            marginBottom: vs(8),
            color: colors.textPrimary,
        },

        message: {
            fontSize: fs(14),
            textAlign: 'center',
            color: colors.textSecondary,
            marginBottom: vs(22),
            lineHeight: 20,
        },

        row: {
            flexDirection: 'row',
            justifyContent: 'space-between',
        },

        cancelBtn: {
            flex: 1,
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: 16,
            paddingVertical: vs(14),
            alignItems: 'center',
            marginRight: s(10),
        },

        cancelText: {
            fontSize: fs(15),
            fontFamily: FONTS.MontserratSemiBold,
            color: colors.textPrimary,
        },

        deleteBtn: {
            flex: 1,
            backgroundColor: '#F97316',
            borderRadius: 16,
            paddingVertical: vs(14),
            alignItems: 'center',
            marginLeft: s(10),
        },

        deleteText: {
            fontSize: fs(15),
            fontFamily: FONTS.MontserratSemiBold,
            color: '#fff',
        },
    })