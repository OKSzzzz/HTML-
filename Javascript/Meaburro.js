
const numero = 1
function repetirSuma(veces, numero) {
    let suma = 0;
    for (let i = 0; i < veces; i++) {
        suma += numero;
    } 
    return suma;
}

let resultado = repetirSuma(5, 300);

console.log(resultado)