export function mowTime(widthM, lengthM, sqmPerMinute) {
    const area = widthM * lengthM;
    return area / sqmPerMinute;
}

if (import.meta.main) {
    console.log(`mowTime(10,20,5) = ${mowTime(10,20,5)} minutes`);
}
