import React from "react";
import { View, Text } from "react-native";
import { sqft2acres } from "../sqft2acres.js";

export default function AcresVisual() {
    const tests = [43560, 87120, 21780]; // 1, 2, 0.5 acres
    return (
        <View style={{ marginBottom: 20 }}>
            <Text style={{ fontWeight: "bold" }}>Square Feet → Acres</Text>
            {tests.map((sqft, i) => (
                <Text key={i}>
                    {sqft} sqft = {sqft2acres(sqft)} acres
                </Text>
            ))}
        </View>
    );
}
