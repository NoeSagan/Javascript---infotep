// Práctica 6: Sistema de calificaciones - Evaluar la nota con if/else if para asignar la letra correspondiente

let nota = 50;

let letra;

if (nota >= 90 && nota <= 100) {
    letra = "A";
} else if (nota >= 80 && nota <= 89) {
    letra = "B";
} else if (nota >= 70 && nota <= 79) {
    letra = "C";
} else if (nota >= 60 && nota <= 69) {
    letra = "D";
} else {
    letra = "F";
}

console.log("Nota: " + nota);
console.log("");
console.log("Resultado: " + letra);