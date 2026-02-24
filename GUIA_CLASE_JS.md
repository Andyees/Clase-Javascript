# 🎤 GUÍA COMPLETA DEL PROFESOR — Clase de JavaScript
## Universidad Pontificia Bolivariana (UPB) · Febrero 2026

---

## 📋 ANTES DE EMPEZAR — Checklist

- [ ] Abre el archivo `index.html` en el navegador (Chrome recomendado)
- [ ] Ten abierta la consola del navegador (F12 → Console)
- [ ] Proyecta la pantalla en el tablero
- [ ] Pide a los estudiantes que abran el mismo archivo en su computador
- [ ] Verifica que todos tengan VS Code instalado

---

## ⏱️ DISTRIBUCIÓN DEL TIEMPO (3 horas)

| # | Sección | Tema | Tiempo |
|---|---------|------|--------|
| 01 | ¿Qué es JavaScript? | Intro + consola | 15 min |
| 02 | Variables | let, const, var | 20 min |
| 03 | Tipos de datos | string, number, boolean, array, object | 25 min |
| 04 | Operadores | Aritmética, comparación, lógicos | 15 min |
| 05 | Condicionales | if/else if/else, switch | 20 min |
| 06 | Ciclos | for, while, for...of | 20 min |
| 07 | Funciones | function, arrow, return | 20 min |
| 08 | DOM | Seleccionar, modificar, eventos | 25 min |
| 09 | Arrays modernos | map, filter, forEach | 15 min |
| 10 | Eventos | addEventListener, formularios | 15 min |
| 🏆 | Todo-List App | Proyecto integrador en vivo | 10 min |
| — | Preguntas / Cierre | — | 10 min |

---

# 🟢 SECCIÓN 1: ¿Qué es JavaScript?

### 💬 Script de Introducción (léelo natural, no robotico)

```
"Hasta ahora hemos visto HTML y CSS. ¿Qué hemos logrado?
Páginas bonitas... pero que no hacen NADA cuando les hacemos click.

Son como un poster. Bonito, pero estático.

JavaScript es lo que convierte ese poster en una aplicación real.
Cada notificación que les llega, cada like que dan, cada vez que
Netflix les recomienda una serie... eso es JavaScript.

Es el lenguaje más popular del mundo. Número 1 en GitHub.
Y en los próximos minutos van a escribir sus primeras líneas."
```

### 🎯 Analogía de la Casa (muéstrala en la página web)

```
"Piensen en construir una casa:
- HTML = la estructura: ladrillos, paredes, puertas
- CSS = la decoración: pintura, muebles, cortinas  
- JavaScript = la ELECTRICIDAD: luces, timbre, TV, WiFi

Sin electricidad, la casa existe pero está muerta.
Con JavaScript, cuando presionas el interruptor... se enciende la luz."
```

### 👨‍💻 DEMO EN VIVO #1: El poder de JS (hazlo en VIVO, no en la página)

```
1. Abre google.com en el navegador
2. Presiona F12 → Console
3. Escribe esto y presiona Enter después de cada línea:

   console.log("¡Hola UPB! 🎉")
   
   → Pregunta: ¿dónde apareció el mensaje?

4. Ahora escribe:
   document.body.style.backgroundColor = "purple"
   
   → Toda la página cambia de color!

5. Escribe:
   document.body.style.fontSize = "30px"
   
   → Todo el texto se agranda!

6. Pregunta: "¿Con cuántas líneas cambiamos Google?"
   Respuesta: ¡Con 1 línea! ESO es JavaScript."
```

### ❓ Preguntas para hacer al grupo

- "¿Han visto alguna página web que cambie sin recargar? ¿Cuál?"
- "¿Saben qué lenguaje usa la página de su universidad?"
- "¿Alguien ya ha escrito código JavaScript antes?"

### ⚠️ Errores comunes en esta sección

| Error | Solución |
|-------|----------|
| La consola no aparece | F12 o clic derecho → Inspeccionar → Console |
| El texto no sale en consola | Verificar que no haya errores de tipeo |
| `console.log` con mayúsculas | JavaScript es case-sensitive: `log` no `Log` |

---

# 🟢 SECCIÓN 2: Variables

### 💬 Script

```
"Una variable es una cajita con nombre donde guardamos información.

Imaginen que tienen una caja física y le ponen una etiqueta que dice 'edad'.
Dentro de la caja ponen el número 20.
Cuando necesitan saber la edad, buscan la caja 'edad' y la abren.

En JavaScript tenemos tres palabras para crear variables:

- 'const' = caja SELLADA. Una vez que metes algo, NO lo puedes cambiar.
  Úsala para cosas que no cambian: tu nombre, el valor de PI, etc.

- 'let' = caja ABIERTA. Puedes cambiar el contenido cuando quieras.
  Úsala para cosas que cambian: tu edad, tu saldo, tu puntaje.

- 'var' = forma ANTIGUA. No la usen jamás. Tiene bugs históricos.

REGLA DE ORO: Usa 'const' siempre. Solo cambia a 'let' si necesitas
cambiar el valor. Nunca uses 'var'."
```

### 👨‍💻 DEMO EN VIVO #2 (en la consola del navegador)

```javascript
// Paso 1: crear variables
let edad = 20;
console.log(edad);     // 20

edad = 21;             // cambiar valor
console.log(edad);     // 21

// Paso 2: const NO deja cambiar
const nombre = "Alejandro";
console.log(nombre);

nombre = "Carlos";     // ← ESO genera un ERROR rojo
// Muéstralo: TypeError: Assignment to constant variable

// Paso 3: template literals (¡muy importante!)
const universidad = "UPB";
console.log(`Hola, soy ${nombre} de ${universidad}`);
// "Hola, soy Alejandro de UPB"
```

**Pausa y pregunta:** "¿Por qué creen que es bueno tener variables que no se pueden cambiar?"

**Respuesta esperada:** Para proteger datos que no deben cambiar (como tu DNI, una contraseña hasheada, etc.)

### 📝 Reglas de nombres — explícalas con ejemplos reales

```
✅ BIEN:           ❌ MAL:
nombre             1nombre    (no puede iniciar con número)
edadUsuario        mi nombre  (no puede tener espacios)
esMayor18          mi-var     (no puede tener guiones)
precioTotal        class      (palabra reservada de JS)
_id                x          (no es descriptivo)
$precio                       
```

**Tip pedagógico:** "El nombre debe describir QUÉ guarda la variable. Si alguien lee tu código sin conocerlo, debe entender qué contiene cada variable."

### ⚠️ Errores comunes en esta sección

| Error del estudiante | Explicación |
|---------------------|-------------|
| `Let` con mayúscula | JS es case-sensitive. Solo `let` minúscula |
| Olvidar `;` al final | En JS moderno no es obligatorio, pero es buena práctica |
| `const` para algo que va a cambiar | Cambiarlo a `let` |
| Nombre de variable con acento (é,á) | Técnicamente funciona pero NO es buena práctica |

---

# 🟢 SECCIÓN 3: Tipos de Datos

### 💬 Script

```
"En el mundo real hay diferentes tipos de cosas:
- Tu nombre es texto
- Tu edad es un número
- Si eres mayor de edad es verdadero o falso
- Tu lista de materias es una lista
- Tu ficha de estudiante tiene varios datos juntos

JavaScript tiene exactamente lo mismo.
Y es MUY importante saber qué tipo de dato tienes,
porque cada tipo se comporta diferente.

El ejemplo más famoso del mundo:
'5' + 3 en JavaScript no es 8... es '53'
¿Por qué? Porque '5' es texto y 3 es número.
JavaScript junta el texto con el número = '53'

Esta es la trampa número UNO de JavaScript."
```

### 👨‍💻 DEMO EN VIVO #3: typeof y tipado dinámico

```javascript
// Números
const edad = 25;
const precio = 9.99;
console.log(typeof edad);    // "number"

// Strings (texto)
const nombre = "Ana";
console.log(typeof nombre);  // "string"

// Boolean (verdadero/falso)
const esMayor = true;
console.log(typeof esMayor); // "boolean"

// La trampa famosa:
console.log(5 + 3);          // 8    (número + número)
console.log("5" + 3);        // "53" (string + número = concatenación)
console.log("5" - 3);        // 2    (resta siempre convierte a número)

// undefined y null
let resultado;
console.log(resultado);       // undefined (no se le asignó valor)
console.log(typeof null);     // "object" ← bug histórico de JS desde 1995
```

**Pausa divertida:** "El `typeof null === 'object'` es un BUG de JavaScript que existe desde 1995 y nunca lo han arreglado porque rompería la mitad del internet. ¡La historia del programador que durmió en esto!"

### 🔤 Strings — Métodos más importantes

```javascript
const texto = "JavaScript es genial";

texto.length           // 20 — cuántos caracteres tiene
texto.toUpperCase()    // "JAVASCRIPT ES GENIAL"
texto.toLowerCase()    // "javascript es genial"
texto.includes("genial")   // true — ¿contiene esa palabra?
texto.startsWith("Java")   // true — ¿empieza con eso?
texto.endsWith("genial")   // true — ¿termina con eso?
texto.replace("genial", "increíble")  // cambia una parte
texto.split(" ")       // ["JavaScript", "es", "genial"] — separa
texto.trim()           // quita espacios al inicio y final
texto[0]               // "J" — primer carácter (índice 0)
```

### 📋 Arrays — Énfasis especial en índices

```
"Los arrays son listas. 
La confusión más grande: las posiciones empiezan en 0, NO en 1.

frutas[0] → primera fruta
frutas[1] → segunda fruta
frutas[2] → tercera fruta

SI ME PREGUNTAN EN EL EXAMEN: ¿cuál es el índice del primer elemento?
La respuesta es CERO, no uno."
```

### 📁 Objetos — Relacionar con "ficha de datos"

```
"Un objeto es como una ficha de datos de una persona.
Tiene múltiples campos: nombre, edad, carrera...

En lugar de tener 5 variables separadas:
const nombre = "Ana";
const edad = 22;
const carrera = "Sistemas";

Las agrupamos en UN solo objeto:
const estudiante = {
  nombre: "Ana",
  edad: 22,
  carrera: "Sistemas"
};

Y accedemos: estudiante.nombre → "Ana""
```

---

# 🟡 SECCIÓN 4: Operadores

### 💬 Script

```
"Los operadores son los símbolos que usamos para hacer
operaciones con nuestros datos.

Los matemáticos ya los conocen: +, -, *, /
Pero JavaScript tiene algunos especiales que debemos aprender."
```

### 🚨 El punto más importante: === vs ==

```
"Esta es la diferencia que MÁS errores causa en JavaScript:

== (doble igual) → compara SOLO el valor, hace conversiones raras
=== (triple igual) → compara valor Y tipo. Es estricto.

EJEMPLOS RAROS del == que van a amar odiar:
"5" == 5      → true  (¡¿qué?!)
0 == false    → true  (¡¿qué?!)
"" == false   → true  (¡¿qué?!)
null == undefined → true (¡¿qué?!)

Con === esto NO pasa:
"5" === 5     → false (uno es string, otro number)
0 === false   → false (uno es number, otro boolean)

REGLA: SIEMPRE usa ===. NUNCA ==."
```

### 👨‍💻 DEMO: Demostrar la rareza del ==

```javascript
// En la consola, muéstrales esto:
console.log("5" == 5);    // true  ← raro
console.log("5" === 5);   // false ← correcto

console.log(0 == false);  // true  ← raro
console.log(0 === false); // false ← correcto

// Operadores lógicos
const edad = 20;
const tieneCarnet = true;

// && = Y (ambas condiciones deben ser true)
console.log(edad >= 18 && tieneCarnet);  // true

// || = O (al menos UNA debe ser true)
console.log(edad < 18 || tieneCarnet);   // true

// ! = NO (invierte el boolean)
console.log(!tieneCarnet);               // false
```

---

# 🟡 SECCIÓN 5: Condicionales

### 💬 Script

```
"Los condicionales son como el GPS de tu programa.
El GPS dice: SI hay trancón en la autopista, toma la vía alterna.
             SI NO hay trancón, sigue recto.

Sin condicionales, tu programa haría lo mismo siempre,
sin importar qué datos recibe.

Con condicionales, el programa toma decisiones.
Eso es lo que los hace INTELIGENTES."
```

### 👨‍💻 DEMO EN VIVO: Verificador de notas

```javascript
const nota = 85;  // Cambia este número en vivo

if (nota >= 90) {
    console.log("🏆 ¡Excelente! → A");
} else if (nota >= 80) {
    console.log("👍 ¡Muy bien! → B");
} else if (nota >= 70) {
    console.log("📝 Aprobado → C");
} else if (nota >= 60) {
    console.log("⚠️ Apenas pasó → D");
} else {
    console.log("❌ Reprobado → F");
}
```

**Actividad participativa:** Pide a los estudiantes que digan un número y tú cambias `nota` en vivo.

### 🔀 Switch — Para múltiples casos exactos

```javascript
const dia = "lunes";

switch (dia) {
    case "lunes":
    case "martes":
    case "miércoles":
    case "jueves":
    case "viernes":
        console.log("📚 Día de estudio");
        break;
    case "sábado":
    case "domingo":
        console.log("🎮 ¡Fin de semana!");
        break;
    default:
        console.log("❓ Día no reconocido");
}
```

**Explica el `break`:** "Sin `break`, el switch sigue ejecutando los casos siguientes aunque ya encontró el correcto. Siempre ponlo."

### ⚠️ Errores comunes en condicionales

| Error | Explicación |
|-------|-------------|
| `if (edad = 18)` | Un `=` asigna, no compara. Debe ser `===` |
| Olvidar las llaves `{}` | Si el if tiene más de una línea, SIEMPRE usa llaves |
| Olvidar el `break` en switch | El código "cae" al siguiente case |
| `else if` separado | Debe ser `else if` junto, no `else` y luego `if` |

---

# 🟡 SECCIÓN 6: Ciclos

### 💬 Script

```
"Imaginen que tienen 100 estudiantes en una lista
y necesitan imprimir 'Hola' para cada uno.

¿Van a escribir console.log('Hola') 100 veces? 
Por supuesto que no.

Para eso existen los ciclos: 
repiten un bloque de código N veces automáticamente.

El ciclo 'for' es el rey. Es el más usado en programación."
```

### 👨‍💻 DEMO: Estructura del for, paso a paso

```javascript
// Explica cada parte del for:
//     inicio    condición   incremento
for (let i = 1;  i <= 5;    i++        ) {
    console.log(`Vuelta ${i}`);
}
// Vuelta 1, Vuelta 2, Vuelta 3, Vuelta 4, Vuelta 5

// VISUALIZACIÓN: dibuja esto en el tablero:
// i=1: ¿1<=5? SÍ → ejecuta → i++ → i=2
// i=2: ¿2<=5? SÍ → ejecuta → i++ → i=3
// ...
// i=6: ¿6<=5? NO → termina
```

### 👨‍💻 DEMO: Recorrer arrays (lo más usado en la vida real)

```javascript
const estudiantes = ["Ana", "Carlos", "María", "Pedro", "Lucía"];

// Forma clásica con for:
for (let i = 0; i < estudiantes.length; i++) {
    console.log(`Hola, ${estudiantes[i]}!`);
}

// Forma moderna con for...of (más legible):
for (const nombre of estudiantes) {
    console.log(`Hola, ${nombre}!`);
}

// forEach con función flecha (también muy usado):
estudiantes.forEach(nombre => {
    console.log(`Hola, ${nombre}!`);
});
```

### 🔁 While — Cuando no sabes cuántas veces vas a repetir

```javascript
let intentos = 0;
const contrasena = "upb2026";
let intento = "";   // simula input del usuario

while (intento !== contrasena && intentos < 3) {
    intento = "incorrecta";  // simula error del usuario
    intentos++;
    console.log(`Intento ${intentos} fallido`);
}

console.log(intentos < 3 ? "✅ Acceso concedido" : "❌ Cuenta bloqueada");
```

### 🚨 ADVERTENCIA IMPORTANTE — Ciclos infinitos

```
"CUIDADO. Esta es la forma de congelar el navegador:

while (true) {
    console.log("¡Nunca termino!");
}

Si ALGUNA VEZ les pasa, cierren la pestaña INMEDIATAMENTE.
El navegador dejará de responder.

Siempre verifiquen que su ciclo tiene una condición de salida."
```

---

# 🟠 SECCIÓN 7: Funciones

### 💬 Script

```
"Una función es como una receta de cocina:
1. Tiene un NOMBRE: 'receta de arroz'
2. Tiene INGREDIENTES (parámetros): arroz, agua, sal
3. Tiene INSTRUCCIONES (el código dentro)
4. Produce un RESULTADO (return): arroz cocido

La magia de las funciones: escribes la receta UNA VEZ,
y la usas INFINITAS veces.

Eso es reutilización de código.
Es uno de los principios más importantes en programación."
```

### 👨‍💻 DEMO PROGRESIVO: Evolución de una función

```javascript
// Nivel 1: sin parámetros, sin return
function saludar() {
    console.log("¡Hola a todos!");
}
saludar();
saludar();  // reutilizable ✅

// Nivel 2: con parámetros
function saludarA(nombre) {
    console.log(`¡Hola, ${nombre}!`);
}
saludarA("Ana");     // ¡Hola, Ana!
saludarA("Carlos");  // ¡Hola, Carlos!

// Nivel 3: con return (devuelve un valor)
function sumar(a, b) {
    return a + b;
}
const resultado = sumar(5, 3);
console.log(resultado);  // 8
console.log(sumar(100, 200));  // 300

// Nivel 4: Arrow function (forma moderna)
const multiplicar = (a, b) => a * b;
console.log(multiplicar(4, 5));  // 20

// Nivel 5: función con lógica interna
function clasificarNota(nota) {
    if (nota >= 90) return "A";
    if (nota >= 80) return "B";
    if (nota >= 70) return "C";
    return "F";
}
console.log(clasificarNota(85));  // "B"
console.log(clasificarNota(55));  // "F"
```

**Énfasis en `return`:** "Cuando una función usa `return`, DEVUELVE un valor al código que la llamó. Sin `return`, la función hace cosas pero no devuelve nada (devuelve `undefined`)."

### 🏹 Arrow Functions vs Function tradicional

```
"Las arrow functions son una forma más corta de escribir funciones.
Son idénticas en comportamiento PARA LO QUE ESTAMOS HACIENDO.

function sumar(a, b) { return a + b; }    // tradicional
const sumar = (a, b) => a + b;            // arrow (más corta)
const sumar = (a, b) => { return a + b; } // arrow con cuerpo

Si solo tiene UNA línea con return, se puede omitir el return y las llaves."
```

---

# 🔴 SECCIÓN 8: DOM — Manipular la Página

### 💬 Script

```
"Ahora viene LA PARTE MÁS EMOCIONANTE de toda la clase.

Hasta ahora hemos trabajado en la consola.
Pero JavaScript de verdad brilla cuando modifica la página web EN TIEMPO REAL.

El DOM (Document Object Model) es el puente entre JavaScript y HTML.
El navegador convierte tu HTML en un árbol de objetos,
y JavaScript puede leer y modificar CUALQUIER parte de ese árbol.

Cuando le das like a una foto en Instagram:
1. Haces click → JavaScript detecta el evento
2. JavaScript le dice al servidor "quiero dar like"
3. JavaScript actualiza el corazón sin recargar la página

Todo eso es DOM manipulation."
```

### 👨‍💻 DEMO EN VIVO: Las 4 operaciones del DOM

```javascript
// 1. SELECCIONAR elementos
const titulo = document.getElementById("mi-titulo");
const boton = document.querySelector("#mi-boton");          // más versátil
const parrafos = document.querySelectorAll("p");             // todos los p
const tarjetas = document.querySelectorAll(".tarjeta");      // todas las .tarjeta

// 2. LEER/MODIFICAR contenido
titulo.textContent = "¡Título cambiado!";        // solo texto
titulo.innerHTML = "<em>Texto con HTML</em>";     // puede tener HTML

// 3. CAMBIAR estilos
titulo.style.color = "orange";
titulo.style.fontSize = "48px";
titulo.style.fontWeight = "bold";

// 4. ESCUCHAR eventos
boton.addEventListener("click", () => {
    alert("¡Me hicieron click!");
});
```

### 🎮 Demo interactiva en la página

```
"Miren la demo que está en la página web.
Cada botón ejecuta una función JavaScript diferente.

- 'Cambiar Título': modifica textContent del h2
- 'Cambiar Color': modifica el background de la caja
- 'Agrandar Caja': modifica width y height
- 'Agregar Elemento': usa createElement + appendChild

Mientras hacen click, abran DevTools → Elements
y obsérven cómo el HTML CAMBIA EN TIEMPO REAL.
ESO es el DOM."
```

### 📝 classList — Agregar/quitar clases CSS

```javascript
const elemento = document.querySelector(".mi-caja");

elemento.classList.add("activo");      // agregar clase
elemento.classList.remove("oculto");   // quitar clase
elemento.classList.toggle("visible");  // agregar si no está, quitar si está
elemento.classList.contains("activo"); // true/false — ¿tiene la clase?
```

**Por qué es mejor que style directo:** "En proyectos reales, defines los estilos en CSS y usas `classList` para activarlos/desactivarlos. Así separas JavaScript de CSS."

---

# 🟣 SECCIÓN 9: Arrays Modernos (map, filter, forEach)

### 💬 Script

```
"Los arrays en JavaScript tienen métodos poderosos
que te permiten TRANSFORMAR listas sin escribir ciclos for.

Son fundamentales en React, Vue y cualquier framework moderno.
Si aprenden estos 3 métodos, ya suenan como developers."
```

### 👨‍💻 DEMO: Los 3 métodos más importantes

```javascript
const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// forEach → ejecuta algo por cada elemento (no devuelve nada)
numeros.forEach(n => console.log(n * 2));

// map → TRANSFORMA cada elemento y devuelve un nuevo array
const dobles = numeros.map(n => n * 2);
console.log(dobles);  // [2, 4, 6, 8, 10, 12, 14, 16, 18, 20]

// filter → FILTRA elementos según una condición
const pares = numeros.filter(n => n % 2 === 0);
console.log(pares);   // [2, 4, 6, 8, 10]

// Encadenamiento: filter + map juntos
const paresDobles = numeros
    .filter(n => n % 2 === 0)
    .map(n => n * 2);
console.log(paresDobles);  // [4, 8, 12, 16, 20]

// Ejemplo real: lista de estudiantes
const estudiantes = [
    { nombre: "Ana", nota: 92 },
    { nombre: "Carlos", nota: 68 },
    { nombre: "María", nota: 85 },
    { nombre: "Pedro", nota: 55 }
];

const aprobados = estudiantes.filter(e => e.nota >= 70);
console.log(aprobados);  // Ana y María

const nombres = estudiantes.map(e => e.nombre);
console.log(nombres);  // ["Ana", "Carlos", "María", "Pedro"]
```

---

# 🟣 SECCIÓN 10: Eventos y Formularios

### 💬 Script

```
"Los eventos son TODO en JavaScript del lado del navegador.
Un evento es algo que sucede: click, tecla presionada,
formulario enviado, página cargada...

Con addEventListener decimos: 
'CUANDO suceda ESTE evento EN ESTE elemento, ejecuta ESTA función'"
```

### 👨‍💻 DEMO: Tipos de eventos más usados

```javascript
const input = document.querySelector("#mi-input");
const boton = document.querySelector("#mi-boton");

// click — el más común
boton.addEventListener("click", () => {
    console.log("¡Click!");
});

// input — mientras el usuario escribe (en tiempo real)
input.addEventListener("input", (evento) => {
    console.log("Escribiendo:", evento.target.value);
});

// keydown — cuando se presiona una tecla
input.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter") {
        console.log("Presionó Enter:", input.value);
    }
});

// submit — cuando se envía un formulario
const form = document.querySelector("form");
form.addEventListener("submit", (evento) => {
    evento.preventDefault();  // ← IMPORTANTE: evita recargar la página
    console.log("Formulario enviado");
});
```

---

# 🏆 PROYECTO FINAL: Todo-List App — Código de Referencia

```
"Ahora van a ver un ejemplo funcional de todo lo que aprendimos
integrado en una sola aplicación: variables, funciones, DOM, eventos,
arrays... todo junto."

El Todo-List ya está FUNCIONAL en la página web.
Muéstralo y explica el código sección por sección.
```

### 📌 Puntos a destacar en el proyecto

1. **Array de tareas** → cómo guardamos los datos
2. **Función renderTareas()** → patrón de "re-dibujar" la UI
3. **createElement** → crear elementos dinámicos
4. **classList.toggle** → marcar/desmarcar
5. **element.remove()** → eliminar elementos

---

## 📌 TIPS GENERALES PARA LA CLASE

### ✅ Qué hacer

1. **Demo en vivo primero** → Muestra el código funcionando, LUEGO explícalo
2. **Haz preguntas antes de dar respuestas** → "¿Qué creen que hace esto?"
3. **Usa la consola del navegador** para ejemplos rápidos
4. **Comete errores a propósito** → Muestra cómo leer los mensajes de error
5. **Relaciona todo con apps reales** → Instagram, Netflix, Google
6. **Presiona F12 con frecuencia** → Los estudiantes deben ver el DevTools como amigo

### ❌ Qué evitar

1. No leas el código línea por línea sin explicar el "por qué"
2. No avances si hay confusión sobre las variables (es la base)
3. No omitas los errores — los errores son los mejores maestros
4. No uses `var` aunque sea para ejemplos de "qué no hacer"
5. No hagas los ejercicios por ellos — guíalos

### 🔥 Frases motivadoras para usar

- _"El error rojo no es tu enemigo, es tu GPS."_
- _"Si no entiendes el código de otro, lo copiaste mal."_
- _"Un programador bueno no memoriza, sabe buscar."_
- _"Googlear es una habilidad profesional, no trampa."_
- _"Tu primer código siempre es feo. El segundo también. El vigésimo empieza a mejorar."_

---

## ❓ PREGUNTAS FRECUENTES DE ESTUDIANTES

**¿JavaScript y Java son lo mismo?**
> No. Tienen relación histórica de marketing pero son completamente diferentes. Java es coffee, JavaScript es cafetería. ☕

**¿Debo memorizar todos los métodos?**
> No. Debes entender CÓMO funcionan. Los nombres los buscas en Google cuando los necesitas.

**¿Para qué sirve `console.log`?**
> Es tu herramienta de debug. Para verificar valores, ver errores, entender qué hace el código.

**¿Por qué no funciona mi código?**
> El 90% de los errores son: 1) error de tipeo, 2) olvidaron cerrar `}` o `)`, 3) nombre de variable mal escrito.

**¿Qué es `undefined`?**
> Es el valor por defecto de una variable que se declaró pero no se le asignó ningún valor.

**¿Por qué mi array empieza en `[0]` y no en `[1]`?**
> Convención histórica de programación. Todos los lenguajes modernos empiezan en 0. Acostúmbrense.

**¿Los errores dañan mi computador?**
> Jamás. Los errores de JavaScript solo afectan al navegador. Cierren la pestaña si algo se congela.

---

## 🎓 EVALUACIÓN SUGERIDA

### Ejercicio para evaluar en clase (15 min)

```
Crea una función calcularIMC(peso, altura) que:
1. Calcule el IMC: peso / (altura * altura)
2. Retorne una string según el resultado:
   - IMC < 18.5 → "Bajo peso"
   - IMC < 25   → "Normal ✅"
   - IMC < 30   → "Sobrepeso ⚠️"
   - IMC >= 30  → "Obesidad 🚨"
3. Pruébala con 3 valores diferentes

BONUS: Muestra el resultado en un elemento del HTML
```

### Rúbrica rápida

| Criterio | Puntos |
|----------|--------|
| Función con parámetros | 20 |
| Cálculo correcto del IMC | 20 |
| Condicionales correctos | 30 |
| Retorna un valor con return | 20 |
| BONUS: manipula el DOM | +10 |

---

## 📚 RECURSOS RECOMENDADOS PARA ESTUDIANTES

| Recurso | URL | Para qué |
|---------|-----|---------|
| MDN Web Docs | developer.mozilla.org | Documentación oficial, la biblia |
| JavaScript.info | javascript.info | Tutorial completo y gratuito |
| freeCodeCamp | freecodecamp.org | Ejercicios interactivos |
| The Odin Project | theodinproject.com | Curriculum completo gratis |
| CSS-Tricks | css-tricks.com | Guías prácticas |

---

*Guía creada para UPB · Febrero 2026 · Clase de JavaScript*
*Actualización: versión 2.0 — Guía completa con secciones ampliadas*
