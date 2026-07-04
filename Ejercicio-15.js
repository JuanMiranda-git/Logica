let montoComprado = 150000;
var iva = 0.19;
let pagoBillete = 200000;

var ivaTotal = montoComprado * iva;
var totalCompra = montoComprado + ivaTotal;
var vuelto = pagoBillete - totalCompra;

console.log("El monto de la compra es de $" + montoComprado + " con un IVA de $" + ivaTotal);
console.log("\n El total de la compra es de $" + totalCompra + " y el vuelto es de $" + vuelto);

//

function registradoraTienda(montoComprado, iva, pagoBillete) {
    var ivaTotal = montoComprado * iva;
    var totalCompra = montoComprado + ivaTotal;
    var vuelto = pagoBillete - totalCompra;

    return ivaTotal, totalCompra, vuelto;
}