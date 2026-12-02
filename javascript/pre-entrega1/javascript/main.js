
const nombre = prompt("¿Como te llamas?");
const ciudad = prompt("¿En que ciudad vivis?");
const anioNacimiento = parseInt(prompt("¿En que ano naciste?"));


const anioActual = 2026;
const edad = anioActual - anioNacimiento;


let mensaje = "Hola " + nombre + ", tenes " + edad + " anos.";
mensaje = mensaje + " Vivis en " + ciudad + ".";

console.log(mensaje);
alert(mensaje);