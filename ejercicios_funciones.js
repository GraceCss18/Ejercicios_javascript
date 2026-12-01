/**
 * Saludo personalizado
Crea una función llamada saludarUsuario que reciba como parámetro el nombre de una
persona y muestre un mensaje como:
Hola, [nombre]. ¡Bienvenido(a)!
 */

const console = require("node:console")

function saludoPersonal(saludarConNombre){
    console.log(`Hola, ¡${saludarConNombre} bienvenido a esta consola!`)
}
saludoPersonal("Cronos")
saludoPersonal("Grace")

console.log("--------------------")
/**
 * Suma de dos números
Crea una función llamada sumar que reciba dos números y retorne la suma. Luego,
muestra el resultado en consola.
 */

function sumaNumero(numUno, numDos){
    return numUno + numDos
}
console.log(`La suma da como resultado: ${sumaNumero(2000, 30000)}`)

console.log("--------------------")

/**
 * Área de un triángulo
Escribe una función calcularAreaTriangulo que reciba la base y la altura de un triángulo y
devuelva su área.
Fórmula: área = (base * altura) / 2
 */

function calcularAreaTriangulo(base, altura){
    return base * altura / 2
}
console.log(`El area de un triangulo: ${calcularAreaTriangulo(30,40)}`)

console.log("--------------------")

/**
 * Convertir grados Celsius a Fahrenheit
Crea una función llamada convertirCelsiusAFahrenheit que reciba un número en grados
Celsius y retorne su equivalente en Fahrenheit.
Fórmula: F = C * 1.8 + 32
 */

function convertirCelsiusAFahrenheit(grados){
    return grados * 1.8 + 32
}
console.log(`El equivalente en grados Fahrenheit es: ${convertirCelsiusAFahrenheit(20)}`)

console.log("--------------------")

/**
 * Número par o impar
Crea una función llamada esPar que reciba un número y retorne true si es par y false si es
impar.
 */

function esPar(nume){
    if (nume % 2 === 0){
        return true
    }else{
        return false
    }
}
console.log(esPar(10))
console.log(esPar(7))

console.log("--------------------")

/**
 * Precio con IVA
Crea una función calcularPrecioConIVA que reciba un precio y un porcentaje de IVA, y
retorne el precio total con IVA incluido.
 */

function calcularPrecioConIVA(precio, porcentaje){
    let iva = precio * porcentaje / 100
    return precio + iva 
}
console.log(calcularPrecioConIVA(23000,19))

console.log("--------------------")

/**
 *  Generar tabla de multiplicar
Crea una función tablaMultiplicar que reciba un número y muestre su tabla de multiplicar
del 1 al 10.
 */

function tablaMultiplicar(numeroCinco){
    for(i = 1; i <= 10; i++){
        console.log(`${numeroCinco} * ${i} = ${numeroCinco * i}`)
    }
}
console.log(`La tabla de multiplicar es ${tablaMultiplicar(6)}`)

console.log("--------------------")

/**
 * 8Contar vocales
Escribe una función llamada contarVocales que reciba una palabra o frase y retorne
cuántas vocales tiene.
 */
function contarVocales(frase){
    let contador = 0
    for ( letra of frase.toLocaleLowerCase()){
        if( letra === "a" || letra === "e" || letra === "i" || letra === "o" || letra === "u"){
            contador++
        }
    }
    return contador
}
console.log(contarVocales("cronos es traicionera"))

console.log("--------------------")

/**
 *  Validar contraseña segura
Crea una función esContraseñaSegura que reciba una cadena y verifique que:
• Tenga al menos 8 caracteres
• Tenga al menos una mayúscula
• Tenga al menos un número
Retorna true si cumple todo, false si
 */

function esContraseñaSegura(contraseña){
    let tieneMayuscula = false
    let tieneNumero = false

    for (letra of contraseña){
        if(letra === letra.toUpperCase() && letra !== letra.toLocaleLowerCase()){
            tieneMayuscula = true
        }
        if (letra >= "0" && letra <= "9"){
            tieneNumero = true
        }
    }
    return contraseña.length >= 8 && tieneMayuscula && tieneMumero
}

console.log(esContraseñaSegura("cronosesgato"))
console.log(esContraseñaSegura("Cronosgato"))
console.log(esContraseñaSegura("Cronosesgato123"))

console.log("--------------------")

/**
 * Simular lanzamiento de dado
Crea una función llamada lanzarDado que simule el lanzamiento de un dado (número
aleatorio entre 1 y 6) y devuelva el resultado.
 */

function lanzarDado(){
    return Math.floor(Math.random() * 6 ) + 1
}
console.log(lanzarDado())

console.log("--------------------")

/**
 * BONUS:
Mini sistema de descuentos:
Crea una función calcularDescuento que reciba:
• el precio original,
• un porcentaje de descuento,
• y un booleano que indique si tiene “cupón”.
Si tiene cupón, el descuento aumenta en un 10%. Devuelve el precio final.
 */

function calcularDescuento(precioOriginal, porcentajeDescuento, tieneCupon){
    if(tieneCupon ){
        porcentajeDescuento = porcentajeDescuento + 10
    }
    let  descuento = precioOriginal * porcentajeDescuento / 100
    return precioOriginal - descuento
}
