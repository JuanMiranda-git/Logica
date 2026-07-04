let cuota1 = 50000;
let cuota2 = 30000;
let cuota3 = 25000;
let cuota4 = 20000;

var cuotaPorcentaje1 = 0.4;
var cuotaPorcentaje2 = 0.25;
var cuotaPorcentaje3 = 0.2;
var cuotaPorcentaje4 = 0.15;

var precioCuota1 = cuota1 * cuotaPorcentaje1;
var precioCuota2 = cuota2 * cuotaPorcentaje2;
var precioCuota3 = cuota3 * cuotaPorcentaje3;
var precioCuota4 = cuota4 * cuotaPorcentaje4;

console.log("\n --- Informe de las cuotas ---");

console.log("La cuota 1 es de $" + cuota1 + " y su precio con el porcentaje aplicado es de $" + precioCuota1);
console.log("La cuota 2 es de $" + cuota2 + " y su precio con el porcentaje aplicado es de $" + precioCuota2);
console.log("La cuota 3 es de $" + cuota3 + " y su precio con el porcentaje aplicado es de $" + precioCuota3);
console.log("La cuota 4 es de $" + cuota4 + " y su precio con el porcentaje aplicado es de $" + precioCuota4);

//

function calcularPrecioCuota(cuota, cuotaPorcentaje) {
    var precioCuota = cuota * cuotaPorcentaje;
    return precioCuota;
}