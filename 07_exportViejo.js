function suma(a, b) {
  return a + b;
}

const nombre = 'Fabio';
const apellido = 'Rodríguez';
const edad = 25;
const saludo = "Hola mi nombre es " + nombre + " y mi apellido es " + apellido + " y tengo " + edad + " años.";

module.exports = {
  suma,
  nombre,
  apellido,
  edad,
  saludo
}