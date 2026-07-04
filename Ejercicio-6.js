var compra = 25000;
var IVA = 0.19;
var descuento = 0.10;

let precioIVA = compra + (compra * IVA);

console.log("El precio con IVA es: " + "$" + precioIVA);
console.log("Pero, con descuento, el precio total es: " + "$" + precioIVA * (1 - descuento));

//
console.log();
//

function calcularPrecioTotal (compra, IVA, descuento){
    let precioIVA = compra + (compra * IVA);
    let precioTotal = precioIVA * (1 - descuento);
    return precioTotal;
}

console.log("$$$" + calcularPrecioTotal(25000, 0.19, 0.10));

// Utilizo "$$$" para separar el resultado de la función del resto de los console.log, para que se vea más claro.