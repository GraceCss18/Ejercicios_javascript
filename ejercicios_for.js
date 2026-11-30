/**
 * Ciclo for clásico
Crea una lista de al menos 5 nombres. Utiliza un ciclo for para recorrer la lista y mostrar cada
nombre en la consola. Después, muestra cuántos caracteres tiene cada nombre.
 */
const nomb =["Graciela", "María Camilia", "Camila", "Nestor", "Santiago"]
for(const i = 0; i < nomb.length; i++){
    console.log("Nombre:", nomb[i])
    console.log("Caracteres:", nomb[i].lastIndexOf)
}
console.log("---------------")
/**
 * Ciclo for...of con strings
Crea una cadena de texto con una frase corta. Utiliza un ciclo for...of para iterar sobre cada carácter
y mostrarlo en la consola.
 */
const frase ="Mi gato es muy traicionero"
for(const letra of frase){
    console.log(letra)
}

console.log("--------")

/**
 * Ciclo for...of con arrays
Crea una lista de frutas. Usa un ciclo for...of para mostrar un mensaje como: 'Me gusta la fruta:
[nombre]' para cada elemento del array.
 */
const fruteria = ["mango", "limón", "manzana", "papaya", "cereza"]
for(const frut of fruteria){
    console.log(`Me gusta la fruta: ${frut}`)
}

console.log("--------------")
/**
 * Ciclo for...in con objetos
Crea un objeto que represente un producto en una tienda (por ejemplo, nombre, precio, categoría).
Utiliza for...in para imprimir cada propiedad y su valor.
 */

let tiendaDeLaEsquina = {
    nombre: "Queso",
    precio: 15000,
    categoria: "Lacteos"
}

for ( tienda in tiendaDeLaEsquina){
    console.log(`${tienda}: ${tiendaDeLaEsquina[tienda]}`)
}
console.log("--------------")

/**
 * Comparación de ciclos
Crea una lista de números. Imprime todos los valores con for clásico, luego con for...of. Explica cuál
te pareció más simple de usar y por qué.
 */

const numerosPrimario = [0,1,2,3,4,5,6,7,8,9]
for (let i=0; i< numerosPrimario.length; i++){
    console.log("Lista de numero", numerosPrimario[i])
}
for (const primario of numerosPrimario){
    console.log( "Lista de numero",primario)
}
/**
 * Es más sencillo utilizar el for of ya que solo se debe declarar 
 * un variable dentro del for para que bsuque dentro del array
 * que se declaro con anterioridad 
 */