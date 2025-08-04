const persona = {
  nombre: 'Fabio',
  apellido: 'Rodríguez',
  edad: 25,
  direccion: {
    calle: 'Calle de la República',
    numero: 123
  }
};

const persona2 = {
  nombre: 'Fabio',
  apellido: 'Rodríguez',
  edad: 25,
};

console.log(persona.nombre)
console.log(persona.apellido)
console.log(persona.edad)
console.log(persona.direccion)
console.log(persona?.direccion?.calle)
console.log(persona?.direccion?.numero)

console.log(persona2.nombre)
console.log(persona2.apellido)
console.log(persona2.edad)
console.log(persona2.direccion)
console.log(persona2?.direccion?.calle)
console.log(persona2?.direccion?.numero)

let contador = 0
// const contadorPorDefecto = contador || 10; // contador por defecto es 10 ya que contador es 0
const contadorPorDefecto = contador ?? 10; // contador por defecto es 10 ya que contador es 0
console.log({contadorPorDefecto})
