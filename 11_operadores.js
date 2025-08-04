// El operador && devuelve el valor del primer argumento que sea falso
// O del último argumento si todos los demás son verdaderos

let esMayor = true
let tieneLicencia = true
const informarQuePuedeConducir = () => console.log('Puedes conducir')

/* if (esMayor && tieneLicencia) {
  informarQuePuedeConducir()
} */

esMayor && tieneLicencia && informarQuePuedeConducir()

// El operador || devuelve el valor del primer argumento que sea verdadero
// O del último argumento si todos los demás son falsos

esMayor = false
tieneLicencia = false
const informarQueNoPuedeConducir = () => console.log('No puedes conducir')

esMayor || tieneLicencia || informarQueNoPuedeConducir()