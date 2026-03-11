import { ChevronRight } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { Image, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDispatch } from 'react-redux';
import { setAuthenticated } from '../../../modules/auth/store/authSlice';
import Button from '../../../shared/components/common/Button';
import CustomHeader from '../../../shared/components/layout/CustomHeader';
import MainView from '../../../shared/components/layout/MainView';
import { Fonts, fs, s, vs } from '../../../shared/constant';
import { useTheme } from '../../../shared/context/ThemeContext';
import Images, { Icon } from '../../../shared/constant/images';

import { BlurView } from '@react-native-community/blur';
import Animated, {
    Extrapolation,
    interpolate,
    useAnimatedScrollHandler,
    useAnimatedStyle,
    useSharedValue
} from 'react-native-reanimated';

const ProfileScreen = ({ navigation }) => {
    const dispatch = useDispatch();
    const insets = useSafeAreaInsets();
    const { colors } = useTheme();
    const styles = useMemo(() => getStyles(colors), [colors]);
    const [logoutVisible, setLogoutVisible] = useState(false);

    const scrollY = useSharedValue(0);

    const scrollHandler = useAnimatedScrollHandler((event) => {
        scrollY.value = event.contentOffset.y;
    });

    const headerAnimatedStyle = useAnimatedStyle(() => {
        const opacity = interpolate(
            scrollY.value,
            [0, 40],
            [0, 1],
            Extrapolation.CLAMP
        );
        return {
            opacity,
        };
    });

    const handleLogout = () => {
        setLogoutVisible(true);
    };

    const confirmLogout = async () => {
        setLogoutVisible(false);
        // Add a small delay if needed or directly dispatch
        dispatch(setAuthenticated(false));
    };

    const MenuItem = ({ icon, title, onPress, showArrow = true, isDestructive = false }) => (
        <TouchableOpacity style={styles.menuItem} onPress={onPress}>
            <View style={styles.menuItemLeft}>
                <Image source={icon} style={[styles.menuIcon, { tintColor: isDestructive ? colors.error || '#FF3B30' : undefined }]} resizeMode="contain" />
                <Text style={[styles.menuText, isDestructive && styles.destructiveText]}>{title}</Text>
            </View>
            {showArrow && <ChevronRight size={s(16)} color={colors.textSecondary} />}
        </TouchableOpacity>
    );

    const QuickLink = ({ icon, title, onPress }) => (
        <TouchableOpacity style={styles.quickLinkItem} onPress={onPress}>
            <Image source={icon} style={styles.quickLinkIcon} resizeMode="contain" />
            <Text style={styles.quickLinkText}>{title}</Text>
        </TouchableOpacity>
    );

    return (
        <MainView topSafe={false} backgroundColor={colors.background}>
            {/* Sticky Back Button */}
            <View style={[styles.stickyHeader, { top: insets.top }]}>
                <CustomHeader showTitle={false} transparent={true} />
            </View>

            {/* Blur Header Overlay */}
            <Animated.View
                style={[
                    styles.blurContainer,
                    {
                        height: insets.top + vs(45),
                        paddingTop: insets.top,
                    },
                    headerAnimatedStyle
                ]}
                pointerEvents="none"
            >
                <BlurView
                    style={StyleSheet.absoluteFill}
                    blurType={colors.theme === 'dark' ? "dark" : "light"}
                    blurAmount={4}
                    reducedTransparencyFallbackColor={colors.background}
                />
            </Animated.View>

            <Animated.ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: vs(20) }}
                onScroll={scrollHandler}
                scrollEventThrottle={16}
            >
                <LinearGradient
                    colors={[colors.secondary, colors.background]}
                    style={[styles.headerGradient, { paddingTop: insets.top }]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 0, y: 1 }}
                >
                    <View style={{ height: vs(44) }} />

                    <View style={styles.profileInfo}>
                        <View style={styles.avatarContainer}>
                            <Image source={Icon.emptyProfile} style={styles.avatar} />
                        </View>
                        <Text style={styles.userName}>Your account</Text>
                        <Text style={styles.userPhone}>9876543021</Text>
                    </View>
                </LinearGradient>

                {/* Quick Links Row */}
                <View style={styles.quickLinksContainer}>
                    <QuickLink icon={Icon.yourOrder} title="Your Orders" onPress={() => navigation.navigate('YourOrder')} />
                    <QuickLink icon={Icon.yourWallet} title="Your Wallet" onPress={() => navigation.navigate('Wallet')} />
                    <QuickLink icon={Icon.needHelp} title="Need Help?" onPress={() => navigation.navigate('NeedHelp')} />
                </View>

                {/* Orders and Activity */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>Orders and activity</Text>
                    {/* <MenuItem icon={Icon.orderHistory} title="Order History" onPress={() => navigation.navigate('OrderHistory')} /> */}
                    <MenuItem icon={Icon.wishlist} title="Wishlist" onPress={() => navigation.navigate('WishlistScreen')} />
                    <MenuItem icon={Icon.delivery} title="Primary Delivery address" onPress={() => navigation.navigate('SaveAddress')} />
                    <MenuItem icon={Icon.reorder} title="Reorder Material" onPress={() => navigation.navigate('Reorder')} />
                </View>

                {/* Billing & Payments */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>Billing & Payments</Text>
                    <MenuItem icon={Icon.profilePayment} title="Payment method" onPress={() => navigation.navigate('Wallet')} />
                    <MenuItem icon={Icon.billing} title="Billing address" onPress={() => navigation.navigate('BillingAddress')} />
                </View>

                {/* Support & Account Settings */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>Support & account settings</Text>
                    <MenuItem icon={Icon.faq} title="FAQ" onPress={() => navigation.navigate('Faqs')} />
                    <MenuItem icon={Icon.editProfile} title="Edit profile" onPress={() => navigation.navigate('EditProfile')} />
                    <MenuItem icon={Icon.profileLogout} title="Logout" onPress={handleLogout} isDestructive showArrow={false} />
                </View>
            </Animated.ScrollView>


            {/* LOGOUT MODAL */}
            <Modal
                transparent
                visible={logoutVisible}
                animationType="fade"
                onRequestClose={() => setLogoutVisible(false)}
                statusBarTranslucent={true}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalCard}>
                        <Image
                            source={Images.modalLogout}
                            style={styles.modalImage}
                            resizeMode="contain"
                        />
                        <Text style={styles.modalTitle}>Logout</Text>
                        <Text style={styles.modalText}>Are you sure you want to logout?</Text>

                        <Button
                            title="Logout"
                            onPress={confirmLogout}
                            style={styles.logoutBtn}
                            textStyle={styles.logoutText}
                        />

                        <TouchableOpacity
                            onPress={() => setLogoutVisible(false)}
                            style={styles.cancelBtn}
                        >
                            <Text style={styles.cancelText}>Cancel</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </MainView >
    );
};

const getStyles = (colors) => StyleSheet.create({
    headerGradient: {
        width: '100%',
        paddingBottom: vs(30),
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: 0,
    },
    blurContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 9, // Below stickyHeader (10)
        overflow: 'hidden',
    },
    stickyHeader: {
        position: 'absolute',
        width: '100%',
        zIndex: 10,
        paddingBottom: vs(10),
    },
    headerTop: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: s(20),
        paddingTop: vs(8),
    },
    backButton: {
        padding: s(5),
    },
    profileInfo: {
        alignItems: 'center',
        marginTop: vs(8),
    },
    avatarContainer: {
        width: s(80),
        height: s(80),
        borderRadius: s(40),
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: vs(6),
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    avatar: {
        width: s(80),
        height: s(80),
        borderRadius: s(40),
    },
    userName: {
        fontSize: fs(20),
        fontFamily: Fonts.InterBold,
        color: colors.textPrimary || '#333',
        marginBottom: vs(1),
    },
    userPhone: {
        fontSize: fs(14),
        fontFamily: Fonts.InterRegular,
        color: colors.textSecondary || '#666',
    },
    quickLinksContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: s(20),
        marginTop: vs(4),
        marginBottom: vs(20),
    },
    quickLinkItem: {
        backgroundColor: colors.surface || '#fff',
        width: '30%',
        paddingVertical: vs(8),
        borderRadius: s(12),
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    quickLinkIcon: {
        width: s(32),
        height: s(32),
        marginBottom: vs(5),
    },
    quickLinkText: {
        fontSize: fs(14),
        fontFamily: Fonts.InterMedium,
        color: colors.textPrimary || '#333',
    },
    sectionContainer: {
        backgroundColor: colors.card || '#fff',
        marginHorizontal: s(18),
        marginBottom: vs(14),
        borderRadius: s(12),
        paddingVertical: vs(8),
        paddingHorizontal: s(15),
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
    },
    sectionTitle: {
        fontSize: fs(15),
        fontFamily: Fonts.MontserratSemiBold,
        color: colors.textPrimary || '#333',
        // marginBottom: vs(8),
        letterSpacing: 0.5,
        marginLeft: s(2),
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: vs(6),
        borderBottomWidth: 0,
    },
    menuItemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    menuIcon: {
        width: s(20),
        height: s(20),
        marginRight: s(15),
    },
    menuText: {
        fontSize: fs(14),
        fontFamily: Fonts.InterRegular,
        color: colors.textSecondary || '#555',
    },
    destructiveText: {
        color: colors.error || '#FF3B30',
    },
    // LOGOUT MODAL STYLES
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.6)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    modalCard: {
        width: '85%',
        backgroundColor: colors.card || '#fff',
        borderRadius: s(18),
        paddingVertical: vs(24),
        paddingHorizontal: s(16),
        alignItems: 'center',
    },
    modalImage: {
        width: s(120),
        height: s(120),
        marginBottom: vs(14),
        alignSelf: 'center',
    },
    modalTitle: {
        fontSize: fs(20),
        fontFamily: Fonts.PoppinsM || Fonts.InterBold,
        color: colors.textPrimary,
        marginTop: vs(6),
    },
    modalText: {
        fontSize: fs(14),
        color: colors.textSecondary || colors.textMuted,
        textAlign: 'center',
        marginBottom: vs(20),
        fontFamily: Fonts.PoppinsR || Fonts.InterRegular,
    },
    logoutBtn: {
        width: '100%',
        backgroundColor: colors.primary,
        borderRadius: s(10),
        marginBottom: vs(14),
        height: vs(45),
    },
    logoutText: {
        color: colors.background,
        fontSize: fs(16),
        fontFamily: Fonts.PoppinsM || Fonts.InterMedium,
    },
    cancelBtn: {
        width: '100%',
        marginTop: vs(2),
        height: vs(20),
        alignItems: 'center',
        justifyContent: 'center',
    },
    cancelText: {
        fontSize: fs(14),
        color: colors.textSecondary || colors.textMuted,
        fontFamily: Fonts.PoppinsM || Fonts.InterMedium,
    },
});

export default ProfileScreen;