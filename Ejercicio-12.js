let numeroEstudiantesTotales = 40;
let numeroEstudiantesMasculinos = 25;
let numeroEstudiantesFemeninos = 15;

let porcentajeEstudiantesMasculinos = (numeroEstudiantesMasculinos / numeroEstudiantesTotales) * 100;
let porcentajeEstudiantesFemeninos = (numeroEstudiantesFemeninos / numeroEstudiantesTotales) * 100;

console.log("Porcentaje de estudiantes masculinos: " + porcentajeEstudiantesMasculinos + "%");
console.log("\n Porcentaje de estudiantes femeninos: " + porcentajeEstudiantesFemeninos + "%");

//

function calcularPorcentajeEstudiantes(numeroEstudiantesTotales, numeroEstudiantesMasculinos, numeroEstudiantesFemeninos) {
    let porcentajeEstudiantesMasculinos = (numeroEstudiantesMasculinos / numeroEstudiantesTotales) * 100;
    let porcentajeEstudiantesFemeninos = (numeroEstudiantesFemeninos / numeroEstudiantesTotales) * 100;
    return { porcentajeEstudiantesMasculinos, porcentajeEstudiantesFemeninos };
}