const readline = require('readline')                          

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})


function sumar(a, b){
    return a + b
}
function restar(a, b){
    return a - b
}
function multiplicar(a, b){
    return a * b
}
function dividir(a, b){
    if (b === 0){
        return "No se puede dividir entre cero"
    }
    return a / b
}

rl.question("Ingrese el primero número: ", (texto1)=> {
    rl.question("Ingrese el segundo número: ", (texto2)=> {
        const num1 = parseFloat(texto1)
        const num2 = parseFloat(texto2)

        console.log(`Suma: ${sumar(num1, num2)}`)
        console.log(`Resta: ${restar(num1, num2)}`)
        console.log(`División: ${dividir(num1, num2)}`)
        console.log(`Multiplicación: ${multiplicar(num1, num2)}`)

        rl.close()

    })
})