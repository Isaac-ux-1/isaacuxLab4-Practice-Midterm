import { slp } from "../src/slope.js";

describe("Testing slp", function () {

    it("line 1,2 → 3,6", function () {
        expect(slp(1,2,3,6)).toBe(2);
    });

    it("line 0,0 → 2,4", function () {
        expect(slp(0,0,2,4)).toBe(2);
    });

    it("line 1,1 → 4,5", function () {
        expect(slp(1,1,4,5)).toBeCloseTo(1.3333, 4);
    });

});
