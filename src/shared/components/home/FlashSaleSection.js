import React, { useMemo, useCallback } from "react";
import { View, FlatList, StyleSheet } from "react-native";
import AppText from "../ui/AppText";
import { useTheme } from "../../context/ThemeContext";
import { s, vs, fs } from "../../constant";
import FlashSaleCard from "../customCards/FlashSaleCard";

const FlashSaleSection = ({ data = [], onAdd, onPress }) => {
    const { colors } = useTheme();
    const styles = useMemo(() => createStyles(colors), [colors]);

    const renderItem = useCallback(
        ({ item }) => (
            <FlashSaleCard
                item={item}
                onAdd={onAdd}
                onPress={() => onPress?.(item)}
            />
        ),
        [onAdd, onPress]
    );
    return (
        <View style={styles.container}>
            <AppText style={styles.header}>Flash Sale</AppText>

            <FlatList
                horizontal
                data={data}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderItem}
                showsHorizontalScrollIndicator={false}
            />
        </View>
    );
};

export default React.memo(FlashSaleSection);

const createStyles = (colors) =>
    StyleSheet.create({
        container: {
            paddingHorizontal: s(16),
            marginTop: vs(16),
        },
        header: {
            fontSize: fs(18),
            fontWeight: "700",
            color: colors.textPrimary,
            marginBottom: vs(12),
        },
    });
