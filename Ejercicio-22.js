var baldeLitro = 1;
var tiempoBaldeLitro = 1.5;

var tiempoPorLitro = tiempoBaldeLitro / baldeLitro;

function calcularTiempoLlenado(litros) {
  var tiempo = litros * tiempoPorLitro;
  return tiempo;
}

var balde1 = 5;
var balde2 = 3;
var balde3 = 1;

console.log("\n");
console.log("El balde de " + balde1 + " litros tarda " + calcularTiempoLlenado(balde1) + " horas en llenarse.");
console.log("El balde de " + balde2 + " litros tarda " + calcularTiempoLlenado(balde2) + " horas en llenarse.");
console.log("El balde de " + balde3 + " litros tarda " + calcularTiempoLlenado(balde3) + " horas en llenarse.");