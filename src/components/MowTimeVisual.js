import React from "react";
import { View, Text } from "react-native";
import { mowTime } from "../mowTime.js";

export default function MowTimeVisual() {
    const tests = [
        { width: 10, length: 20, rate: 5 },    // 10x20 lawn at 5 sqm/min
        { width: 15, length: 15, rate: 10 },   // 15x15 at 10
        { width: 5, length: 5, rate: 2 }       // 5x5 at 2
    ];

    return (
        <View style={{ marginBottom: 20 }}>
            <Text style={{ fontWeight: "bold" }}>Lawn Mow Time (minutes)</Text>
            {tests.map((t, i) => (
                <Text key={i}>
                    Lawn {t.width}x{t.length} m at {t.rate} sqm/min = {mowTime(t.width, t.length, t.rate)} min
                </Text>
            ))}
        </View>
    );
}
