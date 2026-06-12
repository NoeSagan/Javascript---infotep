// Práctica 12: Promedio de notas con arreglo - Declarar un arreglo de 5 notas, calcula el promedio y determina si el estudiante aprueba o reprueba

let notas = [66, 60, 70, 70, 50];

// Sumar todas las notas con un ciclo
let suma = 0;
for (let i = 0; i < notas.length; i++) {
    suma += notas[i];
}

let promedio = suma / notas.length;

// Determinar estado según promedio
let estado = promedio >= 70 ? "APROBADO" : "REPROBADO";

// Mostrar resultados
console.log("Notas:");
for (let i = 0; i < notas.length; i++) {
    console.log(notas[i]);
}

console.log("");
console.log("Promedio:");
console.log(promedio);

console.log("");
console.log("Estado:");
console.log(estado);