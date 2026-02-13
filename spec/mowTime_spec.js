import { mowTime } from "../src/mowTime.js";

describe("Testing mowTime", function () {

    it("10x20 m lawn at 5 sqm/min", function () {
        expect(mowTime(10,20,5)).toBe(40);
    });

    it("15x15 m lawn at 10 sqm/min", function () {
        expect(mowTime(15,15,10)).toBe(22.5);
    });

    it("5x5 m lawn at 2 sqm/min", function () {
        expect(mowTime(5,5,2)).toBe(12.5);
    });

});
