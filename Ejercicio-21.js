let nombre = "Carlos López";
let añoNacimiento = 2005;
let direccion = "Calle 45 #123-45, Medellín";

// 

function mostrarInfoAprendiz(nombre, año, direccion) {
  console.log("\n");
  console.log("Nombre: " + nombre);
  console.log("Dirección: " + direccion);
  console.log("Año de nacimiento: " + año);
  
  let añoActual = 2026;
  let edad = añoActual - año;
  
  console.log("\n");
  console.log("Año actual: " + añoActual);
  console.log("Edad: " + edad + " años");
  
  console.log("\n");
  console.log("Nombre: " + nombre);
  console.log("Edad: " + edad + " años");
  console.log("Año de nacimiento: " + año);
  console.log("Dirección: " + direccion);
  
  if (edad >= 18) {
    console.log("Estado: Mayor de edad ✓");
  } else {
    console.log("Estado: Menor de edad");
  }
}