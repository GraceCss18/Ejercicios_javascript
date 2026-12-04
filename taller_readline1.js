const readline = require('readline')                          

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Ingrese su nombre: ", (nombre)=> {
    rl.question("Ingrese su edad: ", (edadTexto) => {
        const edad = parseInt(edadTexto)

        rl.question("Ingrese su ciudad: ", (ciudad) => {
        rl.question("Ingrese su profesión: ", (profesion)=>{

        if(isNaN(edad)){
            console.log("Error: la edad debe ser un número.")
        }else{
                console.log(`Hola, mi nombre es ${nombre}.`)
                console.log(`Tengo ${edad} años.`)
                console.log(`Vivo en ${ciudad}.`)
                console.log(`Mi profesión es ${profesion}.`)
                rl.close()
        
                }

            })
        })
    })
})

