let calificacion1 = 3.5;
let calificacion2 = 4.0;
let calificacion3 = 2.8;

var calificacionExamenFinal = 4.2;
var calificacionTrabajoFinal = 5;

let promedioParciales = (calificacion1 + calificacion2 + calificacion3) / 3;

var parcialesPorcentaje = promedioParciales * 0.55;
var examenPorcentaje = calificacionExamenFinal * 0.30;
var trabajoPorcentaje = calificacionTrabajoFinal * 0.15;

console.log("55% promedio parciales: " + Number(parcialesPorcentaje.toFixed(2)));
console.log("30% examen final: " + Number(examenPorcentaje.toFixed(2)));
console.log("15% trabajo final: " + Number(trabajoPorcentaje.toFixed(2)));

let calificacionFinal = parcialesPorcentaje + examenPorcentaje + trabajoPorcentaje;

console.log("\n");
console.log("La calificación final es: " + Number(calificacionFinal.toFixed(2)));


//

function calcularCalificacionFinal(
    calificacion1,
     calificacion2,
      calificacion3,
       calificacionExamenFinal,
        calificacionTrabajoFinal)
{
    let promedioParciales = (calificacion1 + calificacion2 + calificacion3) / 3;
    var parcialesPorcentaje = promedioParciales * 0.55;
    var examenPorcentaje = calificacionExamenFinal * 0.30;
    var trabajoPorcentaje = calificacionTrabajoFinal * 0.15;

    let calificacionFinal = parcialesPorcentaje + examenPorcentaje + trabajoPorcentaje;

    return Number(calificacionFinal.toFixed(2));
}