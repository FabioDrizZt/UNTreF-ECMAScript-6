const persona = {
  nombre: 'Fabio',
  apellido: 'Rodríguez',
  edad: 25
};

const {nombre, apellido, edad} = persona;
console.log(nombre, apellido, edad);

const {nombre: name, apellido: lastName, edad: age} = persona;
console.log(name, lastName, age);

const articulos = [
  {nombre: 'Manzana', precio: 1},
  {nombre: 'Naranja', precio: 2},
  {nombre: 'Limón', precio: 3}
]

// articulos.forEach(articulo => {
//   console.log("Nombre del articulo: ", articulo.nombre, "Precio: ", articulo.precio);
// });

articulos.forEach(({nombre, precio}) => {
  console.log(`Nombre del articulo: ${nombre} Precio: ${precio}`);
});

const frutas = ['Manzana', 'Naranja', 'Limón', 'Mango', 'Uva', 'Pera'];

// const [fruta1, fruta2, fruta3] = frutas;
const [fruta1, fruta2, fruta3, ...resto] = frutas;

console.log(fruta1, fruta2, fruta3);
console.log(...resto);