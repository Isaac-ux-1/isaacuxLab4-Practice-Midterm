import { airQuality } from "../src/airQuality.js";

describe("Testing airQuality", function () {

    it("AQI 25 → Good", function () {
        expect(airQuality(25)).toBe("Good");
    });

    it("AQI 75 → Moderate", function () {
        expect(airQuality(75)).toBe("Moderate");
    });

    it("AQI 125 → Unhealthy for Sensitive Groups", function () {
        expect(airQuality(125)).toBe("Unhealthy for Sensitive Groups");
    });

    it("AQI 175 → Unhealthy", function () {
        expect(airQuality(175)).toBe("Unhealthy");
    });

    it("AQI 250 → Very Unhealthy", function () {
        expect(airQuality(250)).toBe("Very Unhealthy");
    });

    it("AQI 350 → Hazardous", function () {
        expect(airQuality(350)).toBe("Hazardous");
    });

});
