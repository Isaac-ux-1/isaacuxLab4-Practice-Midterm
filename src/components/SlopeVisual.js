import React from "react";
import { View, Text } from "react-native";
import { slp } from "../slope.js";

export default function SlopeVisual() {
    const tests = [
        [1,2,3,6],  // slope = 2
        [0,0,2,4],  // slope = 2
        [1,1,4,5]   // slope ≈ 1.3333
    ];

    return (
        <View style={{ marginBottom: 20 }}>
            <Text style={{ fontWeight: "bold" }}>Slope of Lines</Text>
            {tests.map(([x1,y1,x2,y2], i) => (
                <Text key={i}>
                    Line ({x1},{y1}) → ({x2},{y2}) slope = {slp(x1,y1,x2,y2)}
                </Text>
            ))}
        </View>
    );
}
