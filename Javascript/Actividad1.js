
// var permite redeclarar la misma variable dentro del mismo ámbito
var x = 10;
var x = 20;
console.log(x);

// let no nos permite redeclarar la misma variable en el mismo ámbito
let y = 15;
//let y = 18;
console.log(y);

//En el ejemplo si quitamos / nos dará error



//Calcular el area del cuadrado

var lado = 4

let cuadrado = lado * lado

console.log("Area del cuadrado =", cuadrado)

//Calcular area circulo

var radio = 2

let circulo = Math.PI * radio

console.log("Area del circulo =", circulo)

//Calcular volumen de la esfera

var radio = 3

let esfera = 3/4 * Math.PI * radio;

console.log("Volumen de una esfera = ", esfera)



//Propiedades Math

//Truncamiento
console.log(Math.trunc(6.9));

//Máximo
console.log(Math.max(1, 6, 9));

//Minimo
console.log(Math.min(1, 6, 9));

//Raíz cúbica
console.log(Math.cbrt(30));