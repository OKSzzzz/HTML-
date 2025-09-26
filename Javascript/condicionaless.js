/*
Condición simple: 
if(condición){
    //código a ejecutar
}

*/

let num=-1;

if(num<0){
    console.log(`${num} es menor que 0`)
}

//Condiciónción compuesta:

/*

if(condición)
//código a ejecutar
else
//código a ejecutar

*/

var num2=100;

if(num2 > 0){
    console.log(`${num2} es mayor que 0`)
}else{
    console.log(`${num2} es menor que 0`)
}

var numero=-10

if(numero<0){
    console.log(`${numero} es menor que 0`)
}else if(numero>0){
    console.log(`${numero} es mayor que 0 `)
}else{
    console.log(`${numero} es igual a 0`)
}

//Operadores lógicos

//and --> && 
//or --> || 

let z1=-4;
let z2=-3;

if (z1>0 || z2>0){
    console.log(`${z1} y ${z2} son mayores que 0`)
}

