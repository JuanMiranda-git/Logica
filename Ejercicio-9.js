var sueldo = 2000000;
comision = 0.1;
var ventas = 5000000;

var totalComision = ventas * comision;
console.log("El total, el trabajador recibira " + sueldo + " de sueldo y " + totalComision + " de comision, para un total de " + (sueldo + totalComision));

//

function calcularSueldo(sueldo, comision, ventas) {
    var totalComision = ventas * comision;
    return sueldo + totalComision;
}