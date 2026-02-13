import React from "react";
import { View, Text } from "react-native";
import { airQuality } from "../airQuality.js";

export default function AirQualityVisual() {
    const tests = [25, 75, 125, 175, 250, 350];

    return (
        <View style={{ marginBottom: 20 }}>
            <Text style={{ fontWeight: "bold" }}>Air Quality Index</Text>
            {tests.map((aqi, i) => (
                <Text key={i}>
                    AQI {aqi} = {airQuality(aqi)}
                </Text>
            ))}
        </View>
    );
}
