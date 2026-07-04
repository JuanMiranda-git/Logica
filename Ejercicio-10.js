compraBase = 500000;
descueno = 0.15;

var totalDescuento = compraBase * descueno;
console.log("El total, el cliente recibira un descuento de " + totalDescuento + " en su compra, para un total de " + (compraBase - totalDescuento));

//

function calcularDescuento(compraBase, descueno) {
    var totalDescuento = compraBase * descueno;
    return compraBase - totalDescuento;
}