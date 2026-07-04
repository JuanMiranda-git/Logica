let nombre = "Juan Miranda";
let programa = "Ingeniería en Sistemas";
let ficha = "21552121001";

let nota1 = 4.5;
let nota2 = 3.8;
let nota3 = 4.2;
let nota4 = 3.9;
let nota5 = 4.1;

// 

function mostrarInfoEstudiante(nombre, programa, ficha, nota1, nota2, nota3, nota4, nota5) {
    return {
        Nombre: nombre,
        Programa: programa,
        Ficha: ficha,
        Notas: [nota1, nota2, nota3, nota4, nota5]
    };
  console.log("\n");
  console.log("Nota 1: " + nota1);
  console.log("Nota 2: " + nota2);
  console.log("Nota 3: " + nota3);
  console.log("Nota 4: " + nota4);
  console.log("Nota 5: " + nota5);
  
    let promedio = (nota1 + nota2 + nota3 + nota4 + nota5) / 5;
  
  console.log("\n");
  console.log("Promedio: " + Number(promedio.toFixed(2)));

  if (promedio >= 3.0) {
    console.log("Estado: APROBADO");
  } else {
    console.log("Estado: REPROBADO");
  }
}
