function calcularDefinitiva (nota1, nota2, nota3,){
    let totalnota1 = nota1 * 0.3;
    let totalnota2 = nota2 * 0.3;
    let totalnota3 = nota3 * 0.4;
    return totalnota1 + totalnota2 + totalnota3;
}

console.log("La nota definitiva es: " + calcularDefinitiva(1.9, 2.4, 5, 3.4));
