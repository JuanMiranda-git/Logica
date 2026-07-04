let salarioEmpleado = 2000000;
let VHM = 41000;
var EPS = salarioEmpleado * 0.125;
var pension = salarioEmpleado * 0.16;
var salarioNeto = salarioEmpleado - EPS - pension - VHM;

console.log("\n --- Informe del empleado ---");

console.log("El salario del empleado es de $" + salarioEmpleado);
console.log("El valor de la EPS es de $" + EPS);
console.log("El valor de la pensión es de $" + pension);
console.log("El valor del VHM es de $" + VHM);
console.log("El salario neto del empleado es de $" + salarioNeto);

//

function calcularSalarioNeto(salarioEmpleado, VHM) {
    var EPS = salarioEmpleado * 0.125;
    var pension = salarioEmpleado * 0.16;
    var salarioNeto = salarioEmpleado - EPS - pension - VHM;
    return salarioNeto;
}