export function yee_ha(num) {
    if (num % 3 === 0 && num % 7 === 0) return "Yee Ha";
    if (num % 3 === 0) return "Yee";
    if (num % 7 === 0) return "Ha";
    return "Nada";
}

if (import.meta.main) {
    console.log(`yee_ha(21) = ${yee_ha(21)}`);
}
