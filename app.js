//selección de elemntos del html 

let titulo = document.getElementById("titulo");
console.log(titulo);

let parrafo1 = document.getElementById("parrafo 1");
console.log(parrafo1);

let parrafo2 = document.querySelector("parrafo 2");
console.log(parrafo2);
 
let contenedor = document.querySelector("#contenedor");
console.log(contenedor);

let section = document.querySelector("section");
console.log(section);

let todoslosparrafos = document.getElementsByClassName('parrafo');
console.log(todoslosparrafos);

let todoslosparrafos2 = document.getElementsByTagName('h1');
console.log(todoslosparrafos2);

let todoslosparrafos3 = document.querySelectorAll('.parrafo2');
console.log(todoslosparrafos3);

titulo.innerText = 'Bienvenido a la manipulación del DOM desde JavaScript';

//navegación del DOM 
// navegación desde padres a hijos 

let lista = document.getElementById('lista');
console.log(lista);

console.log(lista.children);

console.log(lista.firstElementChild);
console.log(lista.lastElementChild);
console.log(lista.children[1]);


//navegacion desde hijos a padres 
let img1= document.querySelector('.img1');
console.log(img1.parentElement);

console.log(img1.parentElement.parentElement);

//DESDE ACA ES EL REPASO QUE DEJO EL PROFESOR.

// 1. Selección inicial
const tarjeta1 = document.getElementById('tarjeta-1');

// --- NAVEGACIÓN HACIA ABAJO (Padres a Hijos) ---
console.log("--- Hijos de la Tarjeta 1 ---");
console.log(tarjeta1.children); // Muestra todos los elementos internos
console.log("Primer hijo (el h2):", tarjeta1.firstElementChild);
console.log("El botón (último hijo):", tarjeta1.lastElementChild);


// --- NAVEGACIÓN HACIA ARRIBA (Hijos a Padres) ---
const imagen = document.querySelector('.img-estudio');
console.log("--- Subiendo en el DOM ---");
console.log("Padre de la imagen:", imagen.parentElement); // La div .tarjeta
console.log("Abuelo de la imagen:", imagen.parentElement.parentElement); // La sección


// --- NAVEGACIÓN ENTRE HERMANOS (Side to Side) ---
console.log("--- Saltando entre hermanos ---");
const tituloTarjeta = tarjeta1.querySelector('h2');

// Siguiente hermano
let parrafo = tituloTarjeta.nextElementSibling;
console.log("Hermano siguiente del título:", parrafo);

// Hermano anterior
let volverAlTitulo = parrafo.previousElementSibling;
console.log("Volviendo al hermano anterior:", volverAlTitulo);


// --- EJERCICIO DINÁMICO ---
// Cambiemos el texto del botón de la SEGUNDA tarjeta navegando desde el contenedor
const seccion = document.querySelector('#seccion-articulos');
const segundoBoton = seccion.lastElementChild.lastElementChild; 
segundoBoton.innerText = "¡Navegado con éxito!";
console.log("Botón modificado mediante navegación de nodos.");

// crear un html con elementos, imagenes, parrafos , etc , 
//y navegar entre padres e hijos, hermanos, etc.  y mostrarlo por consola.