console.log('La suma de 1+2 es ' + suma(1, 2));

function suma(a, b) {
  return a + b;
}

const resta = function(a, b) {
  return a - b;
};

console.log('La resta de 1-2 es ' + resta(1, 2));

const division = (a, b) => {
  if (b === 0) {
    return 'No se puede dividir por cero';
  }
  return a / b;
};

console.log('La división de 1/2 es ' + division(1, 2));
console.log('La división de 1/0 es ' + division(1, 0));
console.log('La división de 0/0 es ' + division(0, 0));

const multiplicacion = (a, b) => a * b;

console.log('La multiplicación de 1*2 es ' + multiplicacion(1, 2));