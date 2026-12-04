const readline = require('readline')                          

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

function calcularArea (base, altura){
    return base * altura
}

rl.question("Ingrese la base: ", (textoBase)=>{
    rl.question("Ingrese la altura: ", (textoAltura)=>{
        const base = parseFloat(textoBase)
        const altura = parseFloat(textoAltura)

        console.log(`El area es igual a ${calcularArea(base, altura)}`)
        rl.close()

    })
})