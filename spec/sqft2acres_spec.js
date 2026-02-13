import { sqft2acres } from "../src/sqft2acres.js";

describe("Testing sqft2acres", function () {

    it("43,560 sqft = 1 acre", function () {
        expect(sqft2acres(43560)).toBe(1);
    });

    it("87,120 sqft = 2 acres", function () {
        expect(sqft2acres(87120)).toBe(2);
    });

    it("21,780 sqft = 0.5 acre", function () {
        expect(sqft2acres(21780)).toBe(0.5);
    });

});
