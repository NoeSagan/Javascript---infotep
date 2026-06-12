// Práctica 7: Día de la semana con switch - Usar switch para mostrar el nombre del día según un número del 1 al 7

let numeroDia = 7;

let nombreDia;

switch (numeroDia) {
    case 1:
        nombreDia = "Lunes";
        break;
    case 2:
        nombreDia = "Martes";
        break;
    case 3:
        nombreDia = "Miércoles";
        break;
    case 4:
        nombreDia = "Jueves";
        break;
    case 5:
        nombreDia = "Viernes";
        break;
    case 6:
        nombreDia = "Sábado";
        break;
    case 7:
        nombreDia = "Domingo";
        break;
    default:
        nombreDia = "Número inválido. Ingrese un número del 1 al 7.";
}

console.log("Número: " + numeroDia);
console.log("Día: " + nombreDia);