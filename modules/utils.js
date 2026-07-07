export function roundToOneDecimal(number) {
    return Math.round(number * 10) / 10;
}

export function getRandomRgbValue() {
    return Math.floor(Math.random() * 256);
}
