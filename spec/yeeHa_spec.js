import { yee_ha } from "../src/yeeHa.js";

describe("Testing yee_ha", function () {

    it("Divisible by 3 → Yee", function () {
        expect(yee_ha(9)).toBe("Yee");
    });

    it("Divisible by 7 → Ha", function () {
        expect(yee_ha(14)).toBe("Ha");
    });

    it("Divisible by 3 and 7 → Yee Ha", function () {
        expect(yee_ha(21)).toBe("Yee Ha");
    });

    it("Not divisible by 3 or 7 → Nada", function () {
        expect(yee_ha(5)).toBe("Nada");
    });

});
