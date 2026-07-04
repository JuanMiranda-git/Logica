var compra = 25000;
var cantidadCompra = 3;
var IVA = 0.19;
var descuento = 0.10;

let precioIVA = compra + (compra * IVA);

console.log("El precio con IVA es: " + "$" + precioIVA);
console.log("Pero, con descuento, el precio total es: " + "$" + precioIVA * (1 - descuento));

//
console.log("\n");
//

function calcularPrecioFinal(compra, cantidadCompra, descuento) {
  console.log("Precio unitario: $" + compra);
  console.log("Cantidad: " + cantidadCompra);
  console.log("Descuento: $" + descuento);
  
  let subtotal = (compra * cantidadCompra) - descuento;
  console.log("\nSubtotal: $" + subtotal);

  let iva = subtotal * 0.19;
  console.log("IVA (19%): $" + Number(iva.toFixed(2)));

  let precioNeto = subtotal + iva;
  console.log("Precio Neto: $" + Number(precioNeto.toFixed(2)));
}