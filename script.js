console.log('¡Hola desde JavaScript!');

let nombre = 'Luis Abel';
let edad = 30;
let estaAprendiendo = true;

console.log(nombre);
console.log(edad);
console.log(estaAprendiendo);

console.log(typeof nombre);          // string
console.log(typeof edad);            // number
console.log(typeof estaAprendiendo); // boolean

const curso = 'Code 101';
const maxIntentos = 10;

console.log(curso);
console.log(maxIntentos);

let nombreUsuario = prompt('¿Cómo te llamas?');
let edadUsuario = prompt('¿Cuántos años tienes?');

alert('Hola ' + nombreUsuario + ', tienes ' + edadUsuario + ' años.');

console.log('Nombre:', nombreUsuario);
console.log('Edad:', edadUsuario, '| Tipo:', typeof edadUsuario);


//---------


let a = 20;
let b = 7;

console.log('Suma:', a + b);           
console.log('Resta:', a - b);          
console.log('Multiplicación:', a * b); 
console.log('División:', a / b);       
console.log('Módulo:', a % b);         

console.log('5' + 3);
console.log(5 + 3);
console.log('5' - 3);

let saludo1 = 'Hola ' + nombreUsuario + ', tienes ' + edadUsuario + ' años.';
console.log(saludo1);

let saludo2 = `Hola ${nombreUsuario}, tienes ${edadUsuario} años.`;
console.log(saludo2);

let anioActual = 2026;
let anioNacimiento = anioActual - Number(edadUsuario);

let mensajeNacimiento = `Hola ${nombreUsuario}, naciste aproximadamente en ${anioNacimiento}`;
console.log(mensajeNacimiento);

