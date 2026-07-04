var alturaMontana = 7;
var tiempo = 5; 
var mitadBase = 3;

//

function calcularLadoInclinado(altura, base) {
  var lado = Math.sqrt((altura * altura) + (base * base));
  return lado;
}

var distanciaRecorrida = calcularLadoInclinado(alturaMontana, mitadBase);

var tiempoPorMetro = tiempo / distanciaRecorrida;

console.log("\n");
console.log("La altura de la montaña es: " + alturaMontana + " kilometros");
console.log("la distancia real recorrida es: " + Number(distanciaRecorrida.toFixed(2)) + " kilometros");
console.log("El tiempo por kilometro recorrido es: " + Number(tiempoPorMetro.toFixed(2)) + " horas/kilometro");

// 