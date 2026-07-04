var inversion = 1000000;
var interes = 0.02;

console.log("El interés generado por la inversión es: " + "$" + (inversion * interes) + " tras el primer mes");

//

function calcularInteres() {
    return inversion * interes;
}