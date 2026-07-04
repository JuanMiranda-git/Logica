var numero1 = 2;
var numero2 = parseInt(Math.random() * 10);
var numero3 = parseInt(Math.random() * 100);

var resultadoSuma = 0;
var resultadoResta = 0;
var resultadoMultiplicacion = 0;
var resultadoDivision = 0;

resultadoSuma = numero1 + numero2 + numero3;
resultadoResta = numero1 - numero2 - numero3;
resultadoMultiplicacion = numero1 * numero2 * numero3;
resultadoDivision = numero1 / (numero2 + 1) / (numero3 + 1);

console.log("El resultado de la suma es: " + resultadoSuma);
console.log("El resultado de la resta es: " + resultadoResta);
console.log("El resultado de la multiplicación es: " + resultadoMultiplicacion);
console.log("El resultado de la división es: " + resultadoDivision);

//

function operacionesAritmeticas(numero1, numero2, numero3) {
    return {
        suma: numero1 + numero2 + numero3,
        resta: numero1 - numero2 - numero3,
        multiplicacion: numero1 * numero2 * numero3,
        division: numero1 / (numero2 + 1) / (numero3 + 1)
    };
};