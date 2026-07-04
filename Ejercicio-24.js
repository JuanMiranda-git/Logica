var monto = 2000000; 
var tasaAnual = 0.05; 
var plazoAños = 5; 

//

function calcularInteresAnual(monto, tasa) {
  var interes = monto * tasa;
  return interes;
}

var interesAnual = calcularInteresAnual(monto, tasaAnual);

// 
function calcularInteresTrimestral(interesAnual) {
  var interesPorTrimestre = interesAnual / 4;
  return interesPorTrimestre;
}

var interesTercerTrimestre = calcularInteresTrimestral(interesAnual);

//
function calcularInteresMensual(interesAnual) {
  var interesPorMes = interesAnual / 12;
  return interesPorMes;
}

var interesPrimerMes = calcularInteresMensual(interesAnual);

//
function calcularTotalPrestamo(monto, interesAnual, plazoAños) {
  var interesTotal = interesAnual * plazoAños;
  var totalPagar = monto + interesTotal;
  return totalPagar;
}

var totalPagar = calcularTotalPrestamo(monto, interesAnual, plazoAños);

console.log("\n");
console.log("el Monto solicitado es: $" + monto);
console.log("La tasa de interés anual es: " + (tasaAnual * 100) + "%");
console.log("El plazo es: " + plazoAños + " años");

console.log("\n");
console.log("Interés pagado en un año: $" + interesAnual);
console.log("Interés pagado en el tercer trimestre: $" + interesTercerTrimestre);
console.log("Interés pagado en el primer mes: $" + Number(interesPrimerMes.toFixed(2)));
console.log("Total a pagar del préstamo es: $" + Number(totalPagar.toFixed(2)));