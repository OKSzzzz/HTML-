/*Son fragmentos de código que escribimos para 
ejecutar una tarea y no volver a escribir el mismo 
código más de una vez. Las funciones deben realizar una sola tarea, 
de esta forma modularizamos el código */

/*function nombreFuncion()
    //código a ejecutar */

/*Pueden devolver valores y recibir parámetros
function nombreFuncion(parametro1, parametro2){
    return parámetro1 + parámetro2 */

/*function saludar(){
    console.log("Hola")
}*/

//saludar()

function numeroMayor(num1,num2){
    if (num1>num2){
        console.log(`${num1}`)
    }else{
        console.log(`${num2}`)
    }
}

numeroMayor(8,5);

//función que convierta celsius a farenheit

//multiplicar por 1.8 y sumar 32

function toFarenheit(celsius){
    return (celsius*1.8 + 32)
}

let valor = toFarenheit(10);

console.log(valor)

console.log(toFarenheit(20))


