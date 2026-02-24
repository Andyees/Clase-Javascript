/* ==========================================
   Clase JavaScript - Script interactivo completo
   UPB · Febrero 2026
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ---- Navbar sticky shadow ----
    const nav = document.getElementById('main-nav');
    const hero = document.getElementById('hero');
    if (nav && hero) {
        const obs = new IntersectionObserver(([e]) => {
            nav.style.boxShadow = e.isIntersecting ? 'none' : '0 4px 20px rgba(0,0,0,0.3)';
        }, { threshold: 0.1 });
        obs.observe(hero);
    }

    // ---- Nav link activo al hacer scroll ----
    const sections = document.querySelectorAll('.lesson-section');
    const navLinks = document.querySelectorAll('.nav-links a');
    const highlightNav = () => {
        let current = '';
        sections.forEach(s => {
            if (window.scrollY >= s.offsetTop - 120) current = s.id;
        });
        navLinks.forEach(l => {
            const isActive = l.getAttribute('href') === '#' + current;
            l.classList.toggle('active', isActive);
        });
    };
    window.addEventListener('scroll', highlightNav, { passive: true });

    // ---- Reveal on scroll (fade-in) ----
    const els = document.querySelectorAll('.concept-card, .exercise-card, .final-exercise-card');
    const revObs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.style.opacity = '1';
                e.target.style.transform = 'translateY(0)';
                revObs.unobserve(e.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    els.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        revObs.observe(el);
    });

    // ---- Todo-List: Enter en input ----
    const todoInput = document.getElementById('todo-input');
    if (todoInput) {
        todoInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') agregarTarea();
        });
    }

    // ---- Formulario: Enter en campos ----
    const demoNombre = document.getElementById('demo-nombre');
    if (demoNombre) {
        demoNombre.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') procesarFormulario();
        });
    }
});

/* ==========================================
   HELPER: Escribir en consola simulada
   ========================================== */
function writeConsole(id, lines) {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = '';
    lines.forEach((line, i) => {
        setTimeout(() => {
            const div = document.createElement('div');
            div.className = 'console-line ' + (line.type || '');
            const prompt = document.createElement('span');
            prompt.className = 'prompt';
            prompt.textContent = line.type === 'error' ? '❌' : line.type === 'warn' ? '⚠️' : line.type === 'info' ? 'ℹ️' : '➤';
            const output = document.createElement('span');
            output.className = 'output';
            output.textContent = line.text;
            div.appendChild(prompt);
            div.appendChild(output);
            el.appendChild(div);
            el.scrollTop = el.scrollHeight;
        }, i * 80);
    });
}

/* ==========================================
   DEMO 1: console.log, warn, error
   ========================================== */
function demo1() {
    writeConsole('console-output-1', [
        { text: '¡Hola Mundo! 🌍', type: '' },
        { text: '¡Cuidado! (esto es un warn)', type: 'warn' },
        { text: '¡Algo salió mal! (esto es un error)', type: 'error' },
        { text: '---', type: '' },
        { text: '¡Bienvenidos a JavaScript! 🎉', type: 'info' },
        { text: 'Usa F12 → Console para ver esto en el navegador real', type: 'info' }
    ]);
}

/* ==========================================
   DEMO 2: Variables let, const
   ========================================== */
function demo2() {
    let edad = 20;
    const nombre = "Alejandro";
    const PI = 3.14159;
    writeConsole('console-output-2', [
        { text: `let edad = 20 → edad vale: ${edad}`, type: '' },
        { text: `edad = 21 → ahora edad vale: 21`, type: '' },
        { text: `const PI = ${PI}`, type: '' },
        { text: `const nombre = "${nombre}"`, type: '' },
        { text: `PI = 3.15 → ❌ TypeError: Assignment to constant variable`, type: 'error' },
        { text: `✅ Regla de oro: const por defecto, let si va a cambiar.`, type: 'info' }
    ]);
}

/* ==========================================
   DEMO 3: Strings y template literals
   ========================================== */
function demo3() {
    const nombre = "Alejandro";
    const edad = 25;
    const texto = "JavaScript es genial";
    writeConsole('console-output-3', [
        { text: `Template literal: Hola, soy ${nombre} y tengo ${edad} años`, type: '' },
        { text: `texto.length → ${texto.length}`, type: '' },
        { text: `texto.toUpperCase() → ${texto.toUpperCase()}`, type: '' },
        { text: `texto.toLowerCase() → ${texto.toLowerCase()}`, type: '' },
        { text: `texto.includes("genial") → ${texto.includes("genial")}`, type: '' },
        { text: `texto.includes("malo") → ${texto.includes("malo")}`, type: '' },
        { text: `texto.startsWith("Java") → ${texto.startsWith("Java")}`, type: '' },
        { text: `texto.replace("genial", "increíble") → ${texto.replace("genial", "increíble")}`, type: '' }
    ]);
}

/* ==========================================
   DEMO 4: Objetos
   ========================================== */
function demo4() {
    const estudiante = {
        nombre: "Ana García",
        edad: 22,
        carrera: "Ingeniería de Sistemas",
        semestre: 5,
        activo: true
    };
    writeConsole('console-output-4', [
        { text: `estudiante.nombre → "${estudiante.nombre}"`, type: '' },
        { text: `estudiante.edad → ${estudiante.edad}`, type: '' },
        { text: `estudiante.carrera → "${estudiante.carrera}"`, type: '' },
        { text: `estudiante.semestre = 6 (modificando...)`, type: 'warn' },
        { text: `"${estudiante.nombre} está en semestre 6"`, type: '' },
        { text: `typeof estudiante → "object"`, type: '' },
        { text: `typeof estudiante.nombre → "string"`, type: '' },
        { text: `typeof estudiante.edad → "number"`, type: '' },
        { text: `typeof estudiante.activo → "boolean"`, type: '' }
    ]);
}

/* ==========================================
   DEMO 5: Operadores aritméticos y comparación
   ========================================== */
function demo5() {
    writeConsole('console-output-5', [
        { text: `5 + 3  = ${5 + 3}   (Suma)`, type: '' },
        { text: `10 - 4 = ${10 - 4}   (Resta)`, type: '' },
        { text: `6 * 3  = ${6 * 3}  (Multiplicación)`, type: '' },
        { text: `15 / 3 = ${15 / 3}   (División)`, type: '' },
        { text: `10 % 3 = ${10 % 3}   (Módulo/Residuo of 10÷3)`, type: '' },
        { text: `2 ** 3 = ${2 ** 3}   (Potencia: 2 elevado a 3)`, type: '' },
        { text: `---`, type: '' },
        { text: `"5" == 5  → ${("5" == 5)}  ← ¡Peligroso! 😱 (doble ==)`, type: 'warn' },
        { text: `"5" === 5 → ${("5" === 5)} ← Correcto ✅ (triple ===)`, type: '' }
    ]);
}

/* ==========================================
   DEMO 6: Condicionales
   ========================================== */
function demo6() {
    const nota = 85;
    const edad = 20;
    const tieneID = true;
    let resultado1 = '';
    if (nota >= 90) resultado1 = "🏆 ¡Excelente! Nota: A";
    else if (nota >= 80) resultado1 = "👍 ¡Muy bien! Nota: B";
    else if (nota >= 70) resultado1 = "📝 Aprobado. Nota: C";
    else resultado1 = "❌ Reprobado. Nota: F";

    const resultado2 = (edad >= 18 && tieneID) ? "✅ Puede entrar" : "❌ No puede entrar";

    writeConsole('console-output-6', [
        { text: `nota = ${nota}`, type: '' },
        { text: `→ ${resultado1}`, type: '' },
        { text: `---`, type: '' },
        { text: `edad = ${edad}, tieneID = ${tieneID}`, type: '' },
        { text: `edad >= 18 && tieneID → ${resultado2}`, type: '' },
        { text: `---`, type: '' },
        { text: `Cambia los valores en tu código y prueba 💡`, type: 'info' }
    ]);
}

/* ==========================================
   DEMO 7: Ciclos for, for...of
   ========================================== */
function demo7() {
    const lines = [];
    lines.push({ text: 'Ciclo for del 1 al 5:', type: 'info' });
    for (let i = 1; i <= 5; i++) {
        lines.push({ text: `  Vuelta número ${i}`, type: '' });
    }
    lines.push({ text: '---', type: '' });
    const colores = ["🔴 Rojo", "🟢 Verde", "🔵 Azul"];
    lines.push({ text: 'for...of sobre array colores:', type: 'info' });
    for (const color of colores) {
        lines.push({ text: `  ${color}`, type: '' });
    }
    lines.push({ text: '---', type: '' });
    lines.push({ text: 'Tabla del 7 (primeras 5 filas):', type: 'info' });
    for (let i = 1; i <= 5; i++) {
        lines.push({ text: `  7 x ${i} = ${7 * i}`, type: '' });
    }
    writeConsole('console-output-7', lines);
}

/* ==========================================
   DEMO 8: Funciones
   ========================================== */
function demo8() {
    function saludarA(nombre) { return `¡Hola, ${nombre}! 👋`; }
    function sumar(a, b) { return a + b; }
    const multiplicar = (a, b) => a * b;
    function clasificarNota(nota) {
        if (nota >= 90) return 'A - Excelente 🏆';
        if (nota >= 80) return 'B - Muy bien 👍';
        if (nota >= 70) return 'C - Aprobado 📝';
        return 'F - Reprobado ❌';
    }

    writeConsole('console-output-8', [
        { text: saludarA("Ana"), type: '' },
        { text: saludarA("Carlos"), type: '' },
        { text: `---`, type: '' },
        { text: `sumar(5, 3) → ${sumar(5, 3)}`, type: '' },
        { text: `sumar(100, 200) → ${sumar(100, 200)}`, type: '' },
        { text: `---`, type: '' },
        { text: `multiplicar(4, 3) → ${multiplicar(4, 3)}  (arrow function)`, type: '' },
        { text: `multiplicar(7, 8) → ${multiplicar(7, 8)}  (arrow function)`, type: '' },
        { text: `---`, type: '' },
        { text: `clasificarNota(85) → "${clasificarNota(85)}"`, type: '' },
        { text: `clasificarNota(55) → "${clasificarNota(55)}"`, type: '' },
        { text: `¡Las funciones son reutilizables! 🔄`, type: 'info' }
    ]);
}

/* ==========================================
   DEMO 9: Arrays modernos — map
   ========================================== */
function demo9() {
    const numeros = [1, 2, 3, 4, 5];
    const dobles = numeros.map(n => n * 2);
    const cuadrados = numeros.map(n => n ** 2);

    const estudiantes = [
        { nombre: "Ana", nota: 92 },
        { nombre: "Carlos", nota: 68 },
        { nombre: "María", nota: 85 }
    ];
    const nombres = estudiantes.map(e => e.nombre);
    const conLetra = estudiantes.map(e => ({
        nombre: e.nombre,
        letra: e.nota >= 90 ? 'A' : e.nota >= 80 ? 'B' : e.nota >= 70 ? 'C' : 'F'
    }));

    writeConsole('console-output-9', [
        { text: `numeros = [${numeros}]`, type: '' },
        { text: `map(n => n * 2) → [${dobles}]`, type: '' },
        { text: `map(n => n ** 2) → [${cuadrados}]`, type: '' },
        { text: `numeros original = [${numeros}] ← NO cambió ✅`, type: '' },
        { text: `---`, type: '' },
        { text: `estudiantes.map(e => e.nombre):`, type: 'info' },
        { text: `→ [${nombres.join(', ')}]`, type: '' },
        { text: `---`, type: '' },
        { text: `Transformar a → { nombre, letra }:`, type: 'info' },
        ...conLetra.map(e => ({ text: `  ${e.nombre}: ${e.letra}`, type: '' }))
    ]);
}

/* ==========================================
   DEMO 10: Arrays modernos — filter
   ========================================== */
function demo10() {
    const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const pares = numeros.filter(n => n % 2 === 0);
    const mayoresDe5 = numeros.filter(n => n > 5);
    const estudiantes = [
        { nombre: "Ana", nota: 92 },
        { nombre: "Carlos", nota: 68 },
        { nombre: "María", nota: 85 },
        { nombre: "Pedro", nota: 55 }
    ];
    const nombresAprobados = estudiantes
        .filter(e => e.nota >= 70)
        .map(e => e.nombre);
    const nombresReprobados = estudiantes
        .filter(e => e.nota < 70)
        .map(e => e.nombre);

    writeConsole('console-output-10', [
        { text: `numeros = [${numeros}]`, type: '' },
        { text: `filter(n => n % 2 === 0) → [${pares}]  ← pares`, type: '' },
        { text: `filter(n => n > 5) → [${mayoresDe5}]  ← mayores de 5`, type: '' },
        { text: `---`, type: '' },
        { text: `filter + map (encadenados):`, type: 'info' },
        { text: `  Aprobados (nota >= 70):`, type: '' },
        { text: `  → [${nombresAprobados.join(', ')}]`, type: '' },
        { text: `  Reprobados:`, type: '' },
        { text: `  → [${nombresReprobados.join(', ')}]`, type: '' },
        { text: `¡filter + map es muy poderoso! 🚀`, type: 'info' }
    ]);
}

/* ==========================================
   DEMO DOM INTERACTIVA (sección 8)
   ========================================== */
const titulos = [
    "¡JavaScript es increíble! 🚀",
    "¡DOM manipulado con éxito! ✨",
    "¡Tú controlas la página! 💪",
    "¡Magia con JS! 🎩",
    "¡Esto es programación! ⚡"
];
let tituloIdx = 0;
const coloresDemo = ["#f7971e", "#667eea", "#26de81", "#fc5c65", "#764ba2", "#ff6b9d", "#20bf6b"];
let colorIdx = 0;
let cajaSize = 100;
let itemCount = 0;

function cambiarTitulo() {
    const el = document.getElementById('dom-demo-titulo');
    if (!el) return;
    tituloIdx = (tituloIdx + 1) % titulos.length;
    el.textContent = titulos[tituloIdx];
    el.style.transform = 'scale(1.1)';
    setTimeout(() => el.style.transform = 'scale(1)', 300);
}

function cambiarColor() {
    const el = document.getElementById('dom-demo-caja');
    if (!el) return;
    colorIdx = (colorIdx + 1) % coloresDemo.length;
    const c1 = coloresDemo[colorIdx];
    const c2 = coloresDemo[(colorIdx + 1) % coloresDemo.length];
    el.style.background = `linear-gradient(135deg, ${c1}, ${c2})`;
    el.style.transform = 'rotate(15deg) scale(1.1)';
    setTimeout(() => el.style.transform = 'rotate(0deg) scale(1)', 500);
}

function agrandarCaja() {
    const el = document.getElementById('dom-demo-caja');
    if (!el) return;
    cajaSize += 30;
    if (cajaSize > 260) cajaSize = 60;
    el.style.width = cajaSize + 'px';
    el.style.height = cajaSize + 'px';
}

function agregarElemento() {
    itemCount++;
    const lista = document.getElementById('dom-demo-lista');
    if (!lista) return;
    const item = document.createElement('div');
    item.style.cssText = 'padding:8px 16px;margin:4px 0;background:rgba(247,151,30,0.1);border-radius:8px;border-left:3px solid #f7971e;color:#e8e8f0;font-size:14px;display:flex;justify-content:space-between;align-items:center;';
    item.innerHTML = `<span>📌 Elemento #${itemCount} creado con JS</span><button onclick="this.parentElement.remove()" style="background:none;border:none;color:#fc5c65;cursor:pointer;font-size:16px;padding:0 4px;">❌</button>`;
    // micro animación
    item.style.opacity = '0';
    item.style.transform = 'translateX(-10px)';
    item.style.transition = 'all 0.3s ease';
    lista.appendChild(item);
    requestAnimationFrame(() => {
        item.style.opacity = '1';
        item.style.transform = 'translateX(0)';
    });
}

function resetDemo() {
    const titulo = document.getElementById('dom-demo-titulo');
    const caja = document.getElementById('dom-demo-caja');
    const lista = document.getElementById('dom-demo-lista');
    if (titulo) titulo.textContent = '¡Hola, soy un título! 👋';
    if (caja) {
        caja.style.background = 'linear-gradient(135deg, #f7971e, #ffd200)';
        caja.style.width = '100px';
        caja.style.height = '100px';
        caja.style.transform = '';
    }
    if (lista) lista.innerHTML = '';
    cajaSize = 100;
    tituloIdx = 0;
    colorIdx = 0;
    itemCount = 0;
}

/* ==========================================
   FORMULARIO DEMO (sección 10)
   ========================================== */
function procesarFormulario() {
    const nombre = document.getElementById('demo-nombre')?.value.trim();
    const edad = document.getElementById('demo-edad')?.value;
    const carrera = document.getElementById('demo-carrera')?.value;
    const resultado = document.getElementById('resultado-form');
    if (!resultado) return;

    // Validación
    if (!nombre || !edad || !carrera) {
        resultado.innerHTML = `
            <div class="form-error">
                ⚠️ Por favor completa todos los campos.
            </div>`;
        return;
    }

    const edadNum = parseInt(edad);
    const esMayor = edadNum >= 18;
    const emojis = { 'Ingeniería de Sistemas': '💻', 'Ingeniería Civil': '🏗️', 'Medicina': '⚕️', 'Derecho': '⚖️', 'Administración': '📊' };
    const emoji = emojis[carrera] || '🎓';

    resultado.innerHTML = `
        <div class="form-card-result">
            <div class="form-card-avatar">${nombre[0].toUpperCase()}</div>
            <div class="form-card-info">
                <h4>${nombre}</h4>
                <p>${emoji} ${carrera}</p>
                <div class="form-card-tags">
                    <span class="form-tag">${edad} años</span>
                    <span class="form-tag ${esMayor ? 'tag-ok' : 'tag-no'}">${esMayor ? '✅ Mayor de edad' : '🔞 Menor de edad'}</span>
                    <span class="form-tag tag-ok">📚 UPB 2026</span>
                </div>
                <p class="form-card-message">¡Hola, <strong>${nombre}</strong>! Tu tarjeta fue generada por JavaScript 🚀</p>
            </div>
        </div>`;
}

/* ==========================================
   TODO-LIST APP — Proyecto Final Funcional
   ========================================== */
let tareas = [];
let filtroActual = 'todas';

function agregarTarea() {
    const input = document.getElementById('todo-input');
    if (!input) return;
    const texto = input.value.trim();
    if (!texto) {
        input.classList.add('input-error');
        setTimeout(() => input.classList.remove('input-error'), 600);
        input.placeholder = '⚠️ Escribe una tarea primero...';
        setTimeout(() => input.placeholder = '¿Qué necesitas hacer?', 2000);
        return;
    }
    tareas.push({
        id: Date.now(),
        texto: texto,
        completada: false,
        fecha: new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' })
    });
    input.value = '';
    input.focus();
    renderTareas();
}

function toggleTarea(id) {
    const tarea = tareas.find(t => t.id === id);
    if (tarea) {
        tarea.completada = !tarea.completada;
        renderTareas();
    }
}

function eliminarTarea(id) {
    tareas = tareas.filter(t => t.id !== id);
    renderTareas();
}

function limpiarCompletadas() {
    const antes = tareas.length;
    tareas = tareas.filter(t => !t.completada);
    if (tareas.length < antes) renderTareas();
}

function filtrarTareas(filtro, btn) {
    filtroActual = filtro;
    document.querySelectorAll('.todo-filter').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    renderTareas();
}

function renderTareas() {
    const lista = document.getElementById('todo-list');
    const totalEl = document.getElementById('todo-total');
    const doneEl = document.getElementById('todo-done');
    const progressBar = document.getElementById('todo-progress-bar');
    if (!lista) return;

    // Aplicar filtro
    let filtradas = tareas;
    if (filtroActual === 'pendientes') filtradas = tareas.filter(t => !t.completada);
    if (filtroActual === 'completadas') filtradas = tareas.filter(t => t.completada);

    lista.innerHTML = '';

    if (filtradas.length === 0) {
        const empty = document.createElement('li');
        empty.className = 'todo-empty';
        empty.textContent = tareas.length === 0
            ? '📭 No hay tareas aún. ¡Agrega una!'
            : filtroActual === 'completadas'
                ? '🎯 No hay tareas completadas aún'
                : '✅ ¡Todo completado! No hay pendientes';
        lista.appendChild(empty);
    } else {
        filtradas.forEach(tarea => {
            const li = document.createElement('li');
            li.className = 'todo-item' + (tarea.completada ? ' done' : '');
            li.innerHTML = `
                <div class="todo-item-left" onclick="toggleTarea(${tarea.id})">
                    <span class="todo-check">${tarea.completada ? '✅' : '⬜'}</span>
                    <span class="todo-text">${tarea.texto}</span>
                </div>
                <div class="todo-item-right">
                    <span class="todo-time">${tarea.fecha}</span>
                    <button class="todo-delete" onclick="eliminarTarea(${tarea.id})">🗑️</button>
                </div>`;
            lista.appendChild(li);
        });
    }

    // Actualizar stats
    const total = tareas.length;
    const completadas = tareas.filter(t => t.completada).length;
    if (totalEl) totalEl.textContent = `${total} tarea${total !== 1 ? 's' : ''}`;
    if (doneEl) doneEl.textContent = `${completadas} completada${completadas !== 1 ? 's' : ''}`;

    // Barra de progreso
    const pct = total > 0 ? (completadas / total) * 100 : 0;
    if (progressBar) {
        progressBar.style.width = pct + '%';
        progressBar.style.background = pct === 100
            ? 'linear-gradient(90deg, #26de81, #20bf6b)'
            : 'linear-gradient(90deg, #f7971e, #ffd200)';
    }
}
