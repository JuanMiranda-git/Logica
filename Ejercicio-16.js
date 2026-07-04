let gananciaRecaudada = 1000000;
var correspondeTaxista = gananciaRecaudada * 0.19;

console.log("La ganancia recaudada es de $" + gananciaRecaudada + " al taxista le corresponde $" + correspondeTaxista);

//

function calcularGananciaTaxista(gananciaRecaudada) {
    var correspondeTaxista = gananciaRecaudada * 0.19;
    return correspondeTaxista;
}