import React from "react";
import { View, Text } from "react-native";
import { yee_ha } from "../yeeHa.js";

export default function YeeHaVisual() {
    const tests = [9, 14, 21, 5]; // covers all 4 branches

    return (
        <View style={{ marginBottom: 20 }}>
            <Text style={{ fontWeight: "bold" }}>Yee Ha Test</Text>
            {tests.map((n, i) => (
                <Text key={i}>
                    {n} → {yee_ha(n)}
                </Text>
            ))}
        </View>
    );
}
