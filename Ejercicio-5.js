var distancia = 100;
var tiempo = 20;
var velocidad = distancia / tiempo;

console.log("La velocidad es: " + velocidad + " kilometros por hora.");

//

function calcularVelocidad (distancia, tiempo){
    let velocidad = distancia / tiempo;
    return velocidad;
}