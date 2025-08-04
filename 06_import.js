// import {suma, nombre} from './05_export.js';
import {suma as sumar, nombre as nickname} from './05_export.js';
import mensaje from './05_export.js';

console.log("La suma de 1+2 es " + sumar(1, 2));
console.log('Mi nombre es ' + nickname);
console.log(mensaje);