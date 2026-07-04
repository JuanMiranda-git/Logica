var tiempo = "2 horas, 48 minutos y 30 segundos";

let tiempoEnSegundos = (2 * 3600) + (48 * 60) + 30;

console.log("El tiempo en segundos es: " + tiempoEnSegundos + " segundos");

//

function convertirTiempoEnSegundos(tiempo) {
    let [horas, minutos, segundos] = tiempo.split(", ");
    horas = parseInt(horas);
    minutos = parseInt(minutos);
    segundos = parseInt(segundos);

    return (horas * 3600) + (minutos * 60) + segundos;
}