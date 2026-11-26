/**
 * Contador del 1 al 10 (while)
Escribe un programa que use un ciclo while para imprimir los números del 1 al 10.
 */

let contadorCuatro = 0


while(contadorCuatro <= 10){
    //<= igual a 10 para cumplir el contador
    console.log("Numero:" , contadorCuatro)
    contadorCuatro++
}

console.log("---------------")
/**
 * Contador descendente del 10 al 1 (do...while)
Haz un programa que imprima los números del 10 al 1 usando do...while.
 */
//tiene que ser desde 10 para que pueda descender
let contadorCinco = 10

do{
    console.log("Número:", contadorCinco)
    //utilizo -- para que sea descendente
    contadorCinco--
    //aqui si utilizo menor
}while(contadorCinco >= 1)

console.log("---------------")

/**
 * Suma de los primeros 100 números naturales
Utiliza while para sumar los números del 1 al 100 e imprime el resultado.
 */

let contadorSeis = 1
let suma = 0

while(contadorSeis <= 100){
    suma = suma + contadorSeis
    contadorSeis++
}

console.log("El resultado de la suma es: ", suma)

console.log("---------------")

/**
 * Validar entrada del usuario
Usa do...while para pedir al usuario un número mayor que 10. Repite hasta que lo
ingrese correctamente (usa prompt() si trabajas en el navegador).
 */

//let numero
//no le coloco valor ya que no es necesario en este ejercicio

//do{
   // numero = Number(print("Ingresa un número mayor que 10: "))
    //utilizo el number para convertir el texto en numero
    //y si escriben letras el resultado es NaN y como NaN <=10 da false
//}while (isNaN(numero) || numero <=10)
    //el isNaN revisa si no es un numero y el || es para que repita mientras no sea un numero

//console.log("Correcto, ingresaste", numero)

//console.log("---------------")

/**
 * Suma de pares entre 1 y 50 (while)
Escribe un programa que use while para sumar todos los números pares entre 1 y
50.
 */
let conta = 1
let sumaPares = 0

while(conta <= 50){
    if( conta % 2 === 0){
        sumaPares = sumaPares + conta
    }
    conta++
}
console.log("La suma de los pares es: ", sumaPares)

console.log("---------------")

/**
 * Bucle con seguridad
Crea un while(true) y usa una variable limite para detener el ciclo después de 5
repeticiones, evitando un ciclo infinito.
 */
let repeti = 0
let limi = 5

while (true){
    //utilizo el true solo para aplicar el break 
    repeti++
    console.log("Repetición número: ", repeti)

    if (repeti >= limi){
        console.log("Se alcanzo el limte, se detendra el ciclo")
        break
    }
}
console.log("---------------")
/**
 * Comparar comportamiento
Crea dos bloques de código: uno con while y otro con do...while, que intenten
mostrar un mensaje si una variable x = 20 es menor que 10. Explica por qué uno
imprime y el otro no.
 */

let x = 20
while (x < 10){
    console.log("while: x es menor que 10")
}
console.log("Fin del while")
//El while no impre nada porque evalúa la condicición antes de ejecutar el bloque
//20<10 es falso, nunca entra alciclo y pasa directo a la siguiente línea

let y = 20

do{
    console.log("Do while: x es menor que 10")
}while (y < 10)
    // lo impre una vez porque se ejecuta primero y luego evalúa
    //la condición, muestra el mensaje y luego revisa 20<10
    //ve que es falso y termina

console.log("Fin del do.. while")

