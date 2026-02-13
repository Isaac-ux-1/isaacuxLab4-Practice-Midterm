export function sqft2acres(squareFeet) {
    return squareFeet / 43560;
}

// Developer console test
if (import.meta.main) {
    console.log(`sqft2acres(87120) = ${sqft2acres(87120)}`); // should be 2
}
