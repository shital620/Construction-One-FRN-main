import React, { useMemo, useState, useRef, useEffect } from 'react'
import {
    Modal,
    View,
    StyleSheet,
    TouchableOpacity,
    TouchableWithoutFeedback,
    Image,
    Animated,
} from 'react-native'
import { X, Check } from 'lucide-react-native'
import AppText from '../../../shared/components/ui/AppText'
import { useTheme } from '../../../shared/context/ThemeContext'
import { s, vs, fs, FONTS } from '../../../shared/constant'
import { Icon } from '../../../shared/constant/images'

const DOCS = [
    { id: '1', name: 'Prism Cement Product Datesheet' },
    { id: '2', name: 'Prism Cement Load Tables' },
    { id: '3', name: 'Prism Cement Test Certificate' },
    { id: '4', name: 'Prism Cement IS Code Compliance' },
    { id: '5', name: 'Prism Cement Installation Guide' },
]

/* ── Single doc row ── */
const DocRow = ({ doc, colors, isDark, styles }) => {
    const [status, setStatus] = useState('idle') // 'idle' | 'loading' | 'done'
    const spinAnim = useRef(new Animated.Value(0)).current
    const spinLoop = useRef(null)

    useEffect(() => {
        if (status === 'loading') {
            spinLoop.current = Animated.loop(
                Animated.timing(spinAnim, {
                    toValue: 1,
                    duration: 800,
                    useNativeDriver: true,
                })
            )
            spinLoop.current.start()
        } else {
            spinLoop.current?.stop()
            spinAnim.setValue(0)
        }
        return () => spinLoop.current?.stop()
    }, [status])

    const handleDownload = () => {
        if (status !== 'idle') return
        setStatus('loading')
        setTimeout(() => {
            setStatus('done')
        }, 2500)
    }

    const spin = spinAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    })

    return (
        <View style={styles.docRow}>
            {/* PDF icon */}
            <Image source={Icon.pdfIcon} style={styles.pdfIcon} />

            {/* Name */}
            <AppText style={styles.docName} numberOfLines={1}>{doc.name}</AppText>

            {/* Action */}
            {status === 'idle' && (
                <TouchableOpacity
                    onPress={handleDownload}
                    style={styles.downloadBtn}
                    activeOpacity={0.8}
                >
                    <Image source={Icon.download} style={styles.downloadIcon} />
                </TouchableOpacity>
            )}

            {status === 'loading' && (
                <Animated.View style={[styles.spinnerWrapper, { transform: [{ rotate: spin }] }]}>
                    <View style={styles.spinnerArc} />
                </Animated.View>
            )}

            {status === 'done' && (
                <View style={styles.doneBtn}>
                    <Check size={s(20)} color="#fff" strokeWidth={3} />
                </View>
            )}
        </View>
    )
}

/* ── Main Modal ── */
const TechnicalDocsModal = ({ visible, onClose }) => {
    const { colors, isDark } = useTheme()
    const styles = useMemo(() => getStyles(colors, isDark), [colors, isDark])

    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={onClose}
            statusBarTranslucent
        >
            <TouchableWithoutFeedback onPress={onClose}>
                <View style={styles.overlay}>
                    <TouchableWithoutFeedback>
                        <View style={styles.sheet}>

                            {/* DRAG HANDLE */}
                            <View style={styles.dragHandle} />

                            {/* HEADER */}
                            <View style={styles.header}>
                                <View style={styles.headerTextBlock}>
                                    <AppText style={styles.headerTitle}>Prism Cement Technical Documents</AppText>
                                    <AppText style={styles.headerSub}>
                                        Download the latest technical documents related to prism cement
                                    </AppText>
                                </View>
                                <TouchableOpacity onPress={onClose} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                                    <X size={18} color={colors.textSecondary} />
                                </TouchableOpacity>
                            </View>

                            <View style={styles.divider} />

                            {/* DOC ROWS */}
                            {DOCS.map((doc, index) => (
                                <React.Fragment key={doc.id}>
                                    <DocRow doc={doc} colors={colors} isDark={isDark} styles={styles} />
                                    {index < DOCS.length - 1 && <View style={styles.rowDivider} />}
                                </React.Fragment>
                            ))}

                            <View style={{ height: vs(16) }} />
                        </View>
                    </TouchableWithoutFeedback>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    )
}

export default TechnicalDocsModal

/* ── STYLES ── */
const getStyles = (colors, isDark) =>
    StyleSheet.create({
        overlay: {
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.4)',
            justifyContent: 'flex-end',
        },

        sheet: {
            backgroundColor: colors.surface,
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            paddingHorizontal: s(20),
            paddingTop: vs(12),
            paddingBottom: vs(10),
        },

        dragHandle: {
            width: s(40),
            height: 4,
            borderRadius: 2,
            backgroundColor: colors.border,
            alignSelf: 'center',
            marginBottom: vs(16),
        },

        header: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: s(12),
            marginBottom: vs(14),
        },

        headerTextBlock: {
            flex: 1,
        },

        headerTitle: {
            fontSize: fs(16),
            fontWeight: '700',
            color: colors.textPrimary,
            fontFamily: FONTS.PoppinsBold,
            marginBottom: vs(2),
        },

        headerSub: {
            fontSize: fs(12),
            fontFamily: FONTS.PoppinsRegular,
            color: colors.textSecondary,
        },

        divider: {
            height: 1,
            backgroundColor: colors.border,
            marginBottom: vs(4),
        },

        rowDivider: {
            height: 1,
            backgroundColor: colors.border,
            marginLeft: s(40),
        },

        /* DOC ROW */
        docRow: {
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: vs(12),
            gap: s(10),
        },

        pdfIcon: {
            width: s(24),
            height: s(24),
            resizeMode: 'contain',
        },

        docName: {
            flex: 1,
            fontSize: fs(13),
            color: colors.textPrimary,
            fontFamily: FONTS.PoppinsMedium,
        },

        // /* DOWNLOAD BUTTON */
        // downloadBtn: {
        //     width: 36,
        //     height: 36,
        //     borderRadius: 10,
        //     backgroundColor: '#3b82f6',
        //     alignItems: 'center',
        //     justifyContent: 'center',
        // },

        downloadIcon: {
            width: s(26),
            height: s(26),
            resizeMode: 'contain',
            // tintColor: '#fff',
        },

        /* SPINNER */
        spinnerWrapper: {
            width: s(26),
            height: s(26),
            borderRadius: s(20),
            alignItems: 'center',
            justifyContent: 'center',
        },

        spinnerArc: {
            width: s(28),
            height: s(28),
            borderRadius: s(14),
            borderWidth: 3,
            borderColor: '#3b82f6',
            borderTopColor: 'transparent',
        },

        /* DONE BUTTON */
        doneBtn: {
            width: s(26),
            height: s(26),
            borderRadius: s(16),
            backgroundColor: '#22C55E',
            alignItems: 'center',
            justifyContent: 'center',
        },
    })
