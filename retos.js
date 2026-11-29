// RETO 2: Tabla de multiplicar

let numero = 5;

for (let i = 1; i <= 10; i++) {
    console.log(numero + " x " + i + " = " + (numero * i));
}

// RETO 3: Sumar números de un arreglo

let numeros = [5, 10, 15, 20];
let suma = 0;

for (let i = 0; i < numeros.length; i++) {
    suma = suma + numeros[i];
}

console.log("La suma es: " + suma);

// RETO 4: Invertir una palabra

let palabra = "JavaScript";
let invertida = palabra.split("").reverse().join("");

console.log("Palabra original: " + palabra);
console.log("Palabra invertida: " + invertida);

// RETO 5: Calcular el factorial de un número

let numeroFactorial = 5;
let factorial = 1;

for (let i = 1; i <= numeroFactorial; i++) {
    factorial = factorial * i;
}

console.log("El factorial de " + numeroFactorial + " es: " + factorial);