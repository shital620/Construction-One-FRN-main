import React, { useState, useMemo } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet, ImageBackground, Pressable } from "react-native";
import { useTheme } from '../../../shared/context/ThemeContext';
import { s, vs, fs, Fonts, Images } from "../../../shared/constant";
import { Icon } from "../../../shared/constant/images";
import { Heart, Plus, Minus, HeartHandshake } from "lucide-react-native";

const TrendingCards = ({ item, onAdd, onFav, onPress}) => {
    const [qty, setQty] = useState(0);
    const { colors } = useTheme();
    const styles = useMemo(() => getStyles(colors), [colors]);

    const savePercent =
        item?.oldPrice && item?.price
            ? Math.round(((item.oldPrice - item.price) / item.oldPrice) * 100)
            : item?.discount;

    const handleAddFirst = () => {
        setQty(1);
        onAdd && onAdd(item, 1, "add");
    };

    const handleIncrease = () => {
        setQty(prev => prev + 1);
        onAdd && onAdd(item, qty + 1, "add");
    };

    const handleDecrease = () => {
        const newQty = qty - 1;
        setQty(newQty);

        if (newQty === 0) {
            onAdd && onAdd(item, 0, "remove");
        } else {
            onAdd && onAdd(item, newQty, "add");
        }
    };

    return (
        <Pressable style={styles.card} onPress={onPress}>
            <View style={styles.imageSection}>
                {item?.isTrending && (
                    <ImageBackground source={Images.rectangle} style={styles.trendingTag} resizeMode="stretch">
                        <Text style={styles.trendingText}>Trending</Text>
                    </ImageBackground>
                )}

                {/* Use Lucide Icon or Image for Heart */}
                <TouchableOpacity style={styles.heartBtn} onPress={() => onFav?.(item)}>
                    <Heart size={fs(18)} color={colors.error || "#FF4D4F"} />
                </TouchableOpacity>

                <Image source={item?.image} style={styles.productImage} resizeMode="contain" />

                {qty === 0 ? (
                    <TouchableOpacity style={styles.addBtn} onPress={handleAddFirst}>
                        <Text style={styles.addText}>Add</Text>
                        <Plus size={fs(12)} color={colors.white || "#fff"} style={{ marginLeft: 2 }} />
                    </TouchableOpacity>
                ) : (
                    <View style={styles.qtyContainer}>
                        <TouchableOpacity style={styles.qtyBtn} onPress={handleDecrease}>
                            <Minus size={fs(12)} color={colors.white || "#fff"} />
                        </TouchableOpacity>

                        <Text style={styles.qtyNumber}>{qty}</Text>

                        <TouchableOpacity style={styles.qtyBtn} onPress={handleIncrease}>
                            <Plus size={fs(12)} color={colors.white || "#fff"} />
                        </TouchableOpacity>
                    </View>
                )}
            </View>

            <View style={styles.details}>
                <View style={styles.titleRow}>
                    <Text style={styles.title} numberOfLines={2} ellipsizeMode="tail">
                        {item?.title || item?.name}
                    </Text>

                    {item?.rating && (
                        <View style={styles.ratingBox}>
                            <Text style={styles.ratingText}>{item?.rating}</Text>
                        </View>
                    )}
                </View>

                {item?.weight && <Text style={styles.weight}>{item?.weight}</Text>}

                <View style={styles.priceRow}>
                    <View style={styles.priceLeft}>
                        <Text style={styles.price}>₹{item?.price}</Text>
                        {item?.oldPrice && <Text style={styles.oldPrice}>₹{item.oldPrice}</Text>}
                    </View>

                    {savePercent && (
                        <View style={styles.discountTag}>
                            <Text style={styles.discountText}>Save {savePercent}%</Text>
                        </View>
                    )}
                </View>

                {/* Seller info is commented out in original logic or used? Used in last view. */}
                {item?.seller && <Text style={styles.seller} numberOfLines={1}>{item?.seller}</Text>}
            </View>
        </Pressable>
    );
};

export default TrendingCards;

const getStyles = (colors) => StyleSheet.create({
    card: {
        width: s(160),
        // padding: s(2),
        marginRight: s(12),
        borderRadius: s(8),
        // borderWidth: 1,
        // borderColor: colors.border,
        backgroundColor: colors.card,
        gap: vs(4),
    },

    imageSection: {
        height: vs(120),
        borderRadius: s(8),
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
        position: 'relative',
        backgroundColor: colors.surfaceLight || colors.background, // Fallback if surfaceLight undefined
    },

    productImage: {
        width: "70%",
        height: "70%",
    },
    trendingTag: {
        position: "absolute",
        top: 0,
        left: 0,
        paddingHorizontal: s(12),
        paddingVertical: vs(2),
        borderBottomRightRadius: s(6),
        zIndex: 3,
        justifyContent: 'center',
        alignItems: 'center',
        resizeMode: 'contain',
    },
    trendingText: {
        color: colors.white || '#fff',
        fontSize: fs(10),
        fontFamily: Fonts.PoppinsMedium
    },

    heartBtn: {
        position: "absolute",
        top: vs(6),
        right: s(6),
        zIndex: 3,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: s(20),
        padding: s(4)
    },

    addBtn: {
        position: "absolute",
        right: s(6),
        bottom: vs(6),
        paddingHorizontal: s(8),
        paddingVertical: vs(4),
        borderRadius: s(6),
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.primary,
    },

    addText: {
        color: colors.white || "#fff",
        fontSize: fs(12),
        fontFamily: Fonts.InterMedium,
    },

    qtyContainer: {
        position: "absolute",
        right: s(6),
        bottom: vs(6),
        flexDirection: "row",
        alignItems: "center",
        borderRadius: s(6),
        paddingHorizontal: s(6),
        paddingVertical: vs(4),
        backgroundColor: colors.primary,
    },
    qtyBtn: { paddingHorizontal: s(4) },
    qtyNumber: {
        color: colors.white || "#fff",
        fontSize: fs(12),
        fontFamily: Fonts.InterSemiBold,
        marginHorizontal: s(4),
    },
    details: { gap: vs(2), marginTop: vs(2), paddingHorizontal: s(2) },
    titleRow: { flexDirection: "row", alignItems: "center", justifyContent: 'space-between' },
    title: {
        flex: 1,
        fontSize: fs(14),
        fontFamily: Fonts.InterSemiBold,
        // marginBottom: vs(2),
        color: colors.textPrimary,
    },

    ratingBox: {
        borderWidth: 1,
        borderColor: colors.border,
        paddingHorizontal: s(4),
        paddingVertical: vs(1),
        borderRadius: s(4),
        marginLeft: s(4),
    },

    ratingText: {
        fontSize: fs(10),
        fontFamily: Fonts.InterMedium,
        color: colors.textPrimary,
    },

    weight: {
        fontSize: fs(11),
        fontFamily: Fonts.InterRegular,
        color: colors.textSecondary,
    },

    priceRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: vs(2)
    },
    priceLeft: { flexDirection: "row", alignItems: "center" },
    price: {
        fontSize: fs(14),
        fontFamily: Fonts.InterSemiBold,
        color: colors.textPrimary,
    },
    oldPrice: {
        fontSize: fs(11),
        fontFamily: Fonts.InterRegular,
        color: colors.textSecondary || '#999',
        textDecorationLine: "line-through",
        marginLeft: s(6),
    },

    discountTag: {
        paddingHorizontal: s(6),
        paddingVertical: vs(2),
        borderRadius: s(4),
        backgroundColor: colors.primary,
    },

    discountText: {
        color: colors.white || "#fff",
        fontSize: fs(9),
        fontFamily: Fonts.InterMedium,
    },

    seller: {
        fontSize: fs(11),
        fontFamily: Fonts.InterRegular,
        // marginTop: vs(2),
        color: colors.textSecondary,
    },
});
