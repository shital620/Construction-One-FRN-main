import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Modal,
    TouchableWithoutFeedback
} from 'react-native';
import { Camera, Image as ImageIcon } from 'lucide-react-native';
import { useTheme } from '../../context/ThemeContext';
import { fs, s, vs } from '../../constant';

const CameraSelectionModal = ({ isVisible, onClose, onCameraPress, onGalleryPress }) => {
    const { colors } = useTheme();
    const styles = createStyles(colors);

    return (
        <Modal
            visible={isVisible}
            transparent={true}
            animationType="fade"
            onRequestClose={onClose}
        >
            <TouchableWithoutFeedback onPress={onClose}>
                <View style={styles.overlay}>
                    <TouchableWithoutFeedback>
                        <View style={styles.modalContainer}>
                            <Text style={styles.title}>Select Source</Text>

                            <View style={styles.optionsRow}>
                                <TouchableOpacity
                                    style={styles.option}
                                    onPress={() => {
                                        onCameraPress();
                                        onClose();
                                    }}
                                >
                                    <View style={[styles.iconContainer, { backgroundColor: colors.primary + '15' }]}>
                                        <Camera size={s(24)} color={colors.primary} />
                                    </View>
                                    <Text style={styles.optionText}>Camera</Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    style={styles.option}
                                    onPress={() => {
                                        onGalleryPress();
                                        onClose();
                                    }}
                                >
                                    <View style={[styles.iconContainer, { backgroundColor: colors.primary + '15' }]}>
                                        <ImageIcon size={s(24)} color={colors.primary} />
                                    </View>
                                    <Text style={styles.optionText}>Gallery</Text>
                                </TouchableOpacity>
                            </View>

                            <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
                                <Text style={styles.cancelText}>Cancel</Text>
                            </TouchableOpacity>
                        </View>
                    </TouchableWithoutFeedback>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    );
};

const createStyles = (colors) => StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: s(20)
    },
    modalContainer: {
        width: '100%',
        backgroundColor: colors.background,
        borderRadius: 20,
        padding: s(20),
        alignItems: 'center'
    },
    title: {
        fontSize: fs(18),
        fontWeight: 'bold',
        color: colors.textPrimary,
        marginBottom: vs(20)
    },
    optionsRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
        marginBottom: vs(20)
    },
    option: {
        alignItems: 'center',
        gap: vs(8)
    },
    iconContainer: {
        width: s(60),
        height: s(60),
        borderRadius: s(30),
        justifyContent: 'center',
        alignItems: 'center'
    },
    optionText: {
        fontSize: fs(14),
        color: colors.textPrimary,
        fontWeight: '500'
    },
    cancelBtn: {
        marginTop: vs(10),
        width: '100%',
        height: vs(45),
        justifyContent: 'center',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: colors.border + '50'
    },
    cancelText: {
        fontSize: fs(16),
        color: colors.danger,
        fontWeight: '600'
    }
});

export default CameraSelectionModal;
