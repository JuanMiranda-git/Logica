let precioObjeto1 = 1500; 
let precioObjeto2 = 12000; 
let precioObjeto3 = 5000;
let precioObjeto4 = 80000;

let numeroObjeto1 = 4;
let numeroObjeto2 = 2;
let numeroObjeto3 = 1;
let numeroObjeto4 = 1;

var IVA = 0.19;

var totalCompra =   (precioObjeto1 * numeroObjeto1) + 
                    (precioObjeto2 * numeroObjeto2) + 
                    (precioObjeto3 * numeroObjeto3) + 
                    (precioObjeto4 * numeroObjeto4);

console.log("El precio de la coompra es de $" + totalCompra + " con un IVA de " + (totalCompra * IVA));
console.log("\n El precio total de la compra es de $" + (totalCompra + (totalCompra * IVA)));

//

function calcularPrecioTotal(){
    let conjuntoPrecios = [precioObjeto1, precioObjeto2, precioObjeto3, precioObjeto4];
    let conjuntoNumeros = [numeroObjeto1, numeroObjeto2, numeroObjeto3, numeroObjeto4];
    return totalCompra + (totalCompra * IVA);
}