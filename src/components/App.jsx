import React from "react";
import { ScrollView, View, Text } from "react-native";

// Existing components
import { Hello } from './Hello.jsx';
import { SnowRemoval } from './SnowRemoval.jsx';

// Visual test components
import AcresVisual from "./components/AcresVisual";
import MowTimeVisual from "./components/MowTimeVisual";
import AirQualityVisual from "./components/AirQualityVisual";
import YeeHaVisual from "./components/YeeHaVisual";
import SlopeVisual from "./components/SlopeVisual";

export default function App() {
  return (
    <ScrollView style={{ padding: 20 }}>
      
      {/* Your existing Hello components */}
      <View style={{ marginBottom: 20 }}>
        <Text style={{ fontWeight: "bold" }}>Hello Components</Text>
        <Hello name="Rich" />
        <Hello />
        <Hello name="Biff" />
      </View>

      {/* Your existing SnowRemoval component */}
      <View style={{ marginBottom: 20 }}>
        <Text style={{ fontWeight: "bold" }}>Snow Removal Test</Text>
        <SnowRemoval cm={3} />
      </View>

      {/* Visual tests for UX308-Midterm functions */}
      <AcresVisual />
      <MowTimeVisual />
      <AirQualityVisual />
      <YeeHaVisual />
      <SlopeVisual />
      
    </ScrollView>
  );
}

