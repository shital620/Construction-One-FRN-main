import React, { useMemo } from "react";
import {
    View,
    Text,
    Image,
    TouchableOpacity,
    StyleSheet,
    ImageBackground,
} from "react-native";
import { useTheme } from "../../../shared/context/ThemeContext";
import { s, vs, fs, Fonts, Images } from "../../../shared/constant";
import { Clock4, Plus } from "lucide-react-native";

const FlashSaleCard = ({ item, onAdd, onPress }) => {
    const { colors } = useTheme();
    const styles = useMemo(() => getStyles(colors), [colors]);

    const price = Number(item?.price);
    const oldPrice = Number(item?.oldPrice);

    const savePercent =
        oldPrice && price
            ? Math.round(((oldPrice - price) / oldPrice) * 100)
            : null;

    return (
        <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => onPress?.(item)}
        >
            <View style={styles.card}>
                {/* IMAGE SECTION */}
                <View style={styles.imageSection}>

                    {item?.discountValue && (
                        <ImageBackground
                            source={Images.rectangle}
                            resizeMode="stretch"
                            style={styles.ribbonImage}
                        >
                            <Text style={styles.ribbonText}>
                                {item.discountValue}% Off
                            </Text>
                        </ImageBackground>
                    )}

                    <View style={styles.timerRow}>
                        <Clock4
                            size={fs(14)}
                            color="#F97316"
                            strokeWidth={2.5}
                        />
                        <Text style={styles.timerText}>
                            02:15:22 Left
                        </Text>
                    </View>

                    <Image
                        source={item?.image}
                        style={styles.image}
                        resizeMode="contain"
                    />

                    {/* Add Button (stop propagation style handling) */}
                    <TouchableOpacity
                        activeOpacity={0.8}
                        style={styles.addBtn}
                        onPress={(e) => {
                            e.stopPropagation?.();   // 🔥 Important
                            onAdd?.(item);
                        }}
                    >
                        <Text style={styles.addText}>Add +</Text>
                    </TouchableOpacity>

                </View>

                {/* DETAILS */}
                <View style={styles.details}>
                    <Text style={styles.title} numberOfLines={1}>
                        {item?.title}
                    </Text>

                    <View style={styles.metaRow}>
                        <Text style={styles.weight}>{item?.weight}</Text>
                        {item?.rating && (
                            <Text style={styles.rating}>
                                ({item.rating})
                            </Text>
                        )}
                    </View>

                    <View style={styles.priceRow}>
                        <View style={styles.priceLeft}>
                            <Text style={styles.price}>₹{price}</Text>

                            {oldPrice && (
                                <Text style={styles.oldPrice}>₹{oldPrice}</Text>
                            )}
                        </View>

                        {savePercent && (
                            <View style={styles.saveBadge}>
                                <Text style={styles.saveText}>
                                    Save {savePercent}%
                                </Text>
                            </View>
                        )}
                    </View>

                    {item?.seller && (
                        <Text style={styles.seller} numberOfLines={1}>
                            {item.seller}
                        </Text>
                    )}
                </View>
            </View>
        </TouchableOpacity>
    );
};

export default React.memo(FlashSaleCard);
const getStyles = (colors) =>
    StyleSheet.create({
        card: {
            width: s(240),
            marginRight: s(18),
        },

        imageSection: {
            height: vs(150),
            backgroundColor: "#E8DCD0",
            borderRadius: s(16),
            justifyContent: "center",
            alignItems: "center",
            position: "relative",
            padding: s(10),
            overflow: "hidden",
        },

        image: {
            width: "65%",
            height: "65%",
        },

        /* Ribbon */

        ribbonImage: {
            position: "absolute",
            top: 0,
            left: 0,
            width: s(95),
            height: vs(24),
            justifyContent: "center",
            paddingLeft: s(12),
            zIndex: 10,
        },

        ribbonText: {
            color: "#fff",
            fontSize: fs(12),
            fontFamily: Fonts?.InterSemiBold,
        },

        /* Timer */

        timer: {
            position: "absolute",
            top: vs(8),
            right: s(10),
            fontSize: fs(11),
            color: "#F97316",
        },

        /* Add */

        addBtn: {
            position: "absolute",
            bottom: vs(10),
            right: s(12),
            backgroundColor: "#F97316",
            paddingHorizontal: s(12),
            paddingVertical: vs(5),
            borderRadius: s(6),
        },

        addText: {
            color: "#fff",
            fontSize: fs(12),
            fontWeight: "600",
        },

        /* Details */

        details: {
            marginTop: vs(10),
        },

        title: {
            fontSize: fs(18),
            fontWeight: "700",
            color: colors.textPrimary,
        },

        metaRow: {
            flexDirection: "row",
            justifyContent: "space-between",
            marginTop: vs(2),
        },

        weight: {
            fontSize: fs(14),
            color: colors.textSecondary,
        },

        rating: {
            fontSize: fs(14),
            color: colors.textSecondary,
        },

        priceRow: {
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: vs(6),
        },

        priceLeft: {
            flexDirection: "row",
            alignItems: "center",
        },

        price: {
            fontSize: fs(16),
            fontWeight: "700",
            color: colors.textPrimary,
        },

        oldPrice: {
            fontSize: fs(13),
            textDecorationLine: "line-through",
            color: "#9CA3AF",
            marginLeft: s(6),
        },

        saveBadge: {
            backgroundColor: "#F97316",
            paddingHorizontal: s(6),
            paddingVertical: vs(2),
            borderRadius: s(4),
        },

        saveText: {
            color: "#fff",
            fontSize: fs(11),
            fontWeight: "600",
        },

        seller: {
            fontSize: fs(14),
            color: colors.textSecondary,
            marginTop: vs(4),
        },

        timerRow: {
            position: "absolute",
            top: vs(8),
            right: s(10),
            flexDirection: "row",
            alignItems: "center",
        },

        timerText: {
            fontSize: fs(12),
            color: "#F97316",
            marginLeft: s(4),
            fontWeight: "600",
        },

    });
