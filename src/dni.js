const dniNumber = parseInt(prompt("Introduce el número de tu DNI"));
const indicatedLetter = prompt("Introduce la letra de tu DNI").trim().toUpperCase();

const minDniNumber = 0;
const maxDniNumber = 99999999;

const letters = [
    "T", "R", "W", "A", "G", "M", "Y", "F", "P", "D",
    "X", "B", "N", "J", "Z", "S", "Q", "V", "H", "L",
    "C", "K", "E", "T"
];

if (dniNumber < minDniNumber || dniNumber > maxDniNumber || isNaN(dniNumber)) {
    console.log("El número de DNI no es válido.");
} else {
    const remainder = dniNumber % 23;
    const calculatedLetter = letters[remainder];

    console.log(`DNI: ${dniNumber} · Letra indicada: ${indicatedLetter}`);
    console.log(`Resto de la división: ${remainder}`);
    console.log(`Letra calculada: ${calculatedLetter}`);

    if (indicatedLetter === calculatedLetter) {
        console.log("El número y la letra del DNI son correctos.");
    } else {
        console.log("La letra indicada no es correcta.");
    }
}