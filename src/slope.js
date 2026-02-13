export function slp(x1,y1,x2,y2) {
    return (y2 - y1) / (x2 - x1);
}

if (import.meta.main) {
    console.log(`slp(1,2,3,6) = ${slp(1,2,3,6)}`);
}
