const numeros = [1, 2, 3, 4, 5];
const numerosCopias = [...numeros]

numerosCopias.push(6)
console.log({numerosCopias})
console.log({numeros})

const primerosNumeros = [1,2,3,4,5]
const segundosNumeros = [6,7,8,9,10]
const combinacion = [...primerosNumeros, ...segundosNumeros]
console.log({combinacion})

const persona1 = {
  nombre: 'Fabio',
  apellido: 'Rodríguez',
  edad: 25
};

const persona2 = {...persona1, apellido: 'Nebbia', hobby: 'Programar'};
persona2.nombre = 'Juan'

console.log({persona1})
console.log({persona2})

const sumar = (...nros) => {
  return nros.reduce((acum, valor) => acum + valor);
}

console.log(sumar(...primerosNumeros))
console.log(sumar(...primerosNumeros, ...segundosNumeros))

