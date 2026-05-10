/* ================================================================
   EDUCARDS · script.js
   Programación III — TUP · Docente: Albornoz Lucas Ariel · 2026

   ESTRUCTURA:
   1. BASE DE DATOS — 50 preguntas extraídas de los documentos
   2. UTILIDADES    — funciones auxiliares reutilizables
   3. MEMORY CARDS  — generación y manejo de flip-cards
   4. QUIZ          — lógica completa del cuestionario con cronómetro
   5. INICIALIZACIÓN
================================================================ */

/* ================================================================
   1. BASE DE DATOS — 50 preguntas y respuestas
   Fuente: Guía de Estudio Definitiva + Guía Programación III
   Temas: Internet · HTML · CSS · Responsive Design · JavaScript
================================================================ */
const baseDeDatos = [

  // ── INTERNET & HTTP (1-12) ──────────────────────────────────
  {
    pregunta: "¿Qué es una URL y cuáles son sus 5 partes principales?",
    respuesta: "URL = Uniform Resource Locator. Sus partes son: Protocolo (https), Dominio (sitio.com), Puerto (443), Path (/ruta), Query Params (?clave=valor) y Fragmento (#seccion)."
  },
  {
    pregunta: "¿Qué hace el DNS y cuál es la secuencia completa de búsqueda?",
    respuesta: "El DNS traduce nombres de dominio (google.com) en IPs. Secuencia: caché del navegador → caché del OS → resolver del ISP → Root Name Server → TLD Name Server → Authoritative Name Server."
  },
  {
    pregunta: "¿Cuál es la diferencia entre HTTP y HTTPS?",
    respuesta: "HTTP es el protocolo sin cifrado (puerto 80). HTTPS agrega cifrado TLS/SSL (puerto 443) que protege los datos en tránsito. Hoy todos los sitios deben usar HTTPS."
  },
  {
    pregunta: "¿Qué significa que HTTP sea 'stateless' (sin estado)?",
    respuesta: "Significa que el servidor NO recuerda peticiones anteriores. Cada petición es completamente independiente. Por eso se usan cookies y sesiones para mantener el estado del usuario."
  },
  {
    pregunta: "¿Cuál es la diferencia entre el código 401 y el 403?",
    respuesta: "401 Unauthorized = el usuario NO está autenticado (el servidor no sabe quién es, necesita hacer login). 403 Forbidden = está autenticado pero NO tiene permiso para ese recurso."
  },
  {
    pregunta: "¿Qué significa que un método HTTP sea 'idempotente'?",
    respuesta: "Una operación es idempotente si ejecutarla 1 o 100 veces produce el MISMO resultado final. GET, PUT y DELETE son idempotentes. POST NO es idempotente (cada llamada puede crear un recurso nuevo)."
  },
  {
    pregunta: "¿Para qué sirve el verbo HTTP PUT y cómo difiere de PATCH?",
    respuesta: "PUT reemplaza el recurso COMPLETO con los datos enviados. PATCH modifica solo los campos indicados (actualización parcial). PUT es idempotente; PATCH no siempre lo es."
  },
  {
    pregunta: "¿Qué indican los códigos de estado 201, 204 y 500?",
    respuesta: "201 Created: se creó un nuevo recurso (respuesta típica de POST). 204 No Content: operación exitosa sin contenido que devolver. 500 Internal Server Error: bug en el código del servidor."
  },
  {
    pregunta: "¿Qué son SOAP y REST y cuándo se usa cada uno?",
    respuesta: "SOAP usa solo XML y es complejo (requiere WSDL); se usa en sistemas bancarios legacy. REST usa JSON/XML, es simple y stateless; se usa en el 95% de las APIs modernas."
  },
  {
    pregunta: "¿Qué es una SPA (Single Page Application)?",
    respuesta: "Una SPA carga una sola vez y actualiza el contenido dinámicamente sin recargar la página completa. Ejemplos: Gmail, Google Maps. Contraste: páginas estáticas (siempre el mismo HTML) y dinámicas (el servidor genera el HTML cada vez)."
  },
  {
    pregunta: "¿Cuál es la regla de oro para diseñar URLs RESTful?",
    respuesta: "Las URLs deben ser SUSTANTIVOS (recursos), no verbos. Correcto: GET /api/productos. Incorrecto: GET /api/obtenerProductos. La acción la define el método HTTP, no la URL."
  },
  {
    pregunta: "¿Qué es la arquitectura en 3 capas de una aplicación web?",
    respuesta: "Capa de Presentación (Front-End): HTML/CSS/JS en el navegador. Capa de Lógica de Negocio (Back-End): reglas y cálculos en el servidor. Capa de Datos: base de datos (MySQL, MongoDB)."
  },

  // ── HTML (13-24) ──────────────────────────────────────────
  {
    pregunta: "¿Cuál es la diferencia entre un elemento de bloque y uno en línea en HTML?",
    respuesta: "Bloque (div, p, h1): ocupa todo el ancho y genera salto de línea. Puede contener bloques o inline. En línea (span, a, strong): solo ocupa su espacio, fluye en el texto. Solo puede contener texto u otros inline."
  },
  {
    pregunta: "¿Para qué sirven las etiquetas semánticas de HTML5 como <section>, <article> y <aside>?",
    respuesta: "<section>: sección temática con título. <article>: contenido independiente y reutilizable (post, noticia). <aside>: contenido secundario (sidebar). Mejoran accesibilidad, SEO y legibilidad del código."
  },
  {
    pregunta: "¿Qué hace el atributo 'required' en un formulario HTML y qué otros atributos de validación existen?",
    respuesta: "required: campo obligatorio. minlength/maxlength: longitud de texto. min/max: rango numérico. pattern: expresión regular. disabled: desactiva y NO envía. readonly: visible pero no editable, SÍ se envía."
  },
  {
    pregunta: "¿Cuáles son los 5 errores más comunes en HTML?",
    respuesta: "1) No cerrar etiquetas. 2) Usar <br> para espacios en vez de CSS. 3) Usar <h1> múltiples veces. 4) Olvidar el atributo alt en imágenes. 5) Usar estilos en línea (style='...') en vez de clases CSS."
  },
  {
    pregunta: "¿Qué es el DOCTYPE y por qué es necesario?",
    respuesta: "<!DOCTYPE html> le indica al navegador que el documento usa HTML5 y debe procesarlo en modo estándar. Sin él, el navegador puede entrar en 'modo quirks' y renderizar la página de forma incorrecta."
  },
  {
    pregunta: "¿Por qué cada <input> debe tener un <label> asociado?",
    respuesta: "Por accesibilidad: los lectores de pantalla necesitan el label para describir el campo. Se asocian con el atributo for del label igual al id del input. También amplía el área clickeable del campo."
  },
  {
    pregunta: "¿Cuándo se debe usar <div> vs etiquetas semánticas como <section>?",
    respuesta: "<div> se usa SOLO cuando ninguna etiqueta semántica aplica, es decir, como contenedor genérico exclusivamente para aplicar estilos CSS o manipulación con JavaScript. Para contenido con significado, siempre preferir etiquetas semánticas."
  },
  {
    pregunta: "¿Cuál es el error de HTML al meter un elemento de bloque dentro de uno en línea?",
    respuesta: "Es HTML inválido. Ejemplo incorrecto: <span><div>Contenido</div></span>. Los elementos en línea solo pueden contener texto u otros elementos en línea. Correcto: <div><span>Contenido</span></div>."
  },
  {
    pregunta: "¿Qué es el atributo 'viewport' en el meta tag y por qué es obligatorio?",
    respuesta: "<meta name='viewport' content='width=device-width, initial-scale=1.0'> es OBLIGATORIO para que la página se vea correctamente en móviles y para que las media queries funcionen. Sin él, el móvil muestra la página como si fuera desktop."
  },
  {
    pregunta: "¿Cuál es la diferencia entre los atributos 'disabled' y 'readonly' en un input?",
    respuesta: "disabled: el campo está desactivado, el usuario no puede interactuar y su valor NO se envía en el formulario. readonly: el usuario puede verlo pero no editarlo, y su valor SÍ se envía en el formulario."
  },
  {
    pregunta: "¿Qué información va en el <head> de un documento HTML y cuál en el <body>?",
    respuesta: "En <head> van los metadatos: charset, viewport, title, links a CSS, scripts. Nada de esto es visible. En <body> va TODO el contenido visible: texto, imágenes, formularios, botones, secciones."
  },
  {
    pregunta: "¿Para qué sirve el atributo 'lang' en la etiqueta <html>?",
    respuesta: "Indica el idioma del documento (ej: lang='es'). Mejora el SEO, ayuda a los lectores de pantalla a usar la pronunciación correcta, y permite a los buscadores indexar el contenido en el idioma adecuado."
  },

  // ── CSS (25-36) ────────────────────────────────────────────
  {
    pregunta: "¿Cómo funciona la especificidad en CSS? Ordená de mayor a menor.",
    respuesta: "De mayor a menor: !important > estilos inline (style='') > ID (#id) > clase (.clase) / pseudo-clase (:hover) / atributo > elemento (p, div) > universal (*). Cuando hay conflicto, gana la regla con mayor especificidad."
  },
  {
    pregunta: "¿Qué es el Box Model en CSS y cuáles son sus 4 partes?",
    respuesta: "El Box Model define el espacio que ocupa un elemento: Contenido (el texto/imagen) + Padding (espacio interno entre contenido y borde) + Border (el borde) + Margin (espacio externo entre el elemento y sus vecinos)."
  },
  {
    pregunta: "¿Para qué sirve 'box-sizing: border-box' y por qué es tan usado?",
    respuesta: "Con border-box, el width y height INCLUYEN el padding y el border. Sin él (content-box por defecto), padding y border se SUMAN al width, causando desbordamiento. border-box hace el layout predecible y fácil de calcular."
  },
  {
    pregunta: "¿Cuál es la diferencia entre Flexbox y CSS Grid?",
    respuesta: "Flexbox es UNIDIMENSIONAL (una fila o columna). Ideal para alinear elementos en una dirección. Grid es BIDIMENSIONAL (filas Y columnas simultáneamente). Ideal para layouts completos de página y grillas de tarjetas."
  },
  {
    pregunta: "En Flexbox, ¿qué hacen justify-content y align-items?",
    respuesta: "justify-content: alinea los elementos en el EJE PRINCIPAL (horizontal si flex-direction es row). align-items: alinea en el EJE CRUZADO (vertical si flex-direction es row). Valores comunes: flex-start, center, flex-end, space-between."
  },
  {
    pregunta: "¿Cómo se declaran y usan las variables CSS (Custom Properties)?",
    respuesta: "Se declaran en :root con guiones dobles: --color-primario: #FF0000. Se usan con la función var(): color: var(--color-primario). Ventaja: cambiar un valor en :root actualiza toda la página."
  },
  {
    pregunta: "¿Qué es la cascada en CSS y en qué orden se aplican las reglas?",
    respuesta: "La cascada determina qué regla gana cuando hay conflicto. Orden: 1) Origen (autor > usuario > navegador). 2) Especificidad (más específico gana). 3) Orden de aparición (la última regla gana si tienen igual especificidad)."
  },
  {
    pregunta: "¿Para qué sirve la función clamp() en CSS?",
    respuesta: "clamp(mínimo, ideal, máximo) define un valor fluido. Ejemplo: font-size: clamp(1rem, 2.5vw, 1.5rem) nunca bajará de 1rem ni subirá de 1.5rem, pero escala fluidamente entre esos límites sin necesitar media queries."
  },
  {
    pregunta: "¿Cuál es la diferencia entre una pseudo-clase y un pseudo-elemento en CSS?",
    respuesta: "Pseudo-clase (:hover, :focus, :nth-child): selecciona un elemento según su ESTADO o posición. Se usa con dos puntos (:). Pseudo-elemento (::first-letter, ::before, ::after): apunta a una PARTE del elemento. Se usa con doble dos puntos (::)."
  },
  {
    pregunta: "¿Qué significa Mobile First en CSS y cómo se implementa con media queries?",
    respuesta: "Mobile First: escribís el CSS base para pantallas pequeñas y usás @media (min-width: Xpx) para agregar estilos en pantallas más grandes. NUNCA usar max-width en Mobile First. Breakpoints comunes: 576px, 768px, 1024px, 1280px."
  },
  {
    pregunta: "¿Qué hace grid-template-columns: repeat(auto-fit, minmax(240px, 1fr))?",
    respuesta: "Crea una grilla automáticamente responsiva: las columnas tienen mínimo 240px y máximo 1fr. auto-fit añade o quita columnas según el espacio disponible, sin necesitar media queries para el layout de la grilla."
  },
  {
    pregunta: "¿Qué son las Container Queries y en qué se diferencian de las Media Queries?",
    respuesta: "Las Media Queries responden al VIEWPORT (ancho del navegador). Las Container Queries (@container) responden al CONTENEDOR del elemento. Son útiles para componentes reutilizables que deben adaptarse al espacio donde están embebidos."
  },

  // ── JAVASCRIPT (37-50) ────────────────────────────────────
  {
    pregunta: "¿Cuál es la diferencia entre const, let y var en JavaScript?",
    respuesta: "const: no se puede reasignar, scope de bloque (preferido por defecto). let: se puede reasignar, scope de bloque (usar cuando la variable cambia). var: scope de función, hoisting confuso, puede causar bugs. NUNCA usar var."
  },
  {
    pregunta: "¿Por qué siempre se debe usar === en lugar de == en JavaScript?",
    respuesta: "== hace conversión implícita de tipos (0 == false es TRUE, '' == false es TRUE). === compara valor Y tipo sin conversión (0 === false es FALSE). Usar == es una fuente clásica de bugs difíciles de detectar."
  },
  {
    pregunta: "¿Cuáles son las 3 formas de declarar una función en JavaScript?",
    respuesta: "1) Function Declaration: function suma(a,b){return a+b} — se puede usar antes de declararla (hoisting). 2) Function Expression: const suma = function(a,b){return a+b}. 3) Arrow Function: const suma = (a,b) => a+b — la más usada en el DOM."
  },
  {
    pregunta: "¿Cuál es la diferencia entre map() y filter() en arrays?",
    respuesta: "map(): TRANSFORMA cada elemento y devuelve un NUEVO ARRAY del mismo tamaño. filter(): FILTRA según una condición y devuelve un nuevo array MÁS PEQUEÑO. Ninguno modifica el array original."
  },
  {
    pregunta: "¿Para qué sirven forEach() y find() en arrays? ¿Cuándo usarlos?",
    respuesta: "forEach(): itera sin devolver nuevo array. Usar para efectos secundarios (mostrar en pantalla, modificar DOM). find(): devuelve el PRIMER elemento que cumple la condición (o undefined si no hay). Usar cuando buscás un elemento específico."
  },
  {
    pregunta: "¿Qué es el scope (alcance) de una variable en JavaScript?",
    respuesta: "El scope define desde qué parte del código podés acceder a una variable. let y const tienen scope de BLOQUE: solo existen dentro de las {} donde se declararon. Una variable global existe en todo el programa. Variables locales no son accesibles desde fuera de su función."
  },
  {
    pregunta: "¿Qué son los template literals (template strings) en JavaScript?",
    respuesta: "Son strings delimitados por backticks (`) que permiten incrustar expresiones con ${expresion}. Ejemplo: `Hola ${nombre}, tenés ${edad} años`. Permiten strings multilínea y expresiones complejas dentro de ${...}."
  },
  {
    pregunta: "¿Qué es el destructuring de objetos en JavaScript?",
    respuesta: "Sintaxis que extrae propiedades de un objeto en variables individuales. Ejemplo: const { nombre, edad } = persona. Es equivalente a: const nombre = persona.nombre; const edad = persona.edad. Hace el código más limpio y legible."
  },
  {
    pregunta: "¿Qué es 'this' en JavaScript y cuándo puede causar problemas?",
    respuesta: "'this' referencia al objeto actual dentro de un método. Problema: en arrow functions, 'this' NO tiene su propio contexto (hereda el del padre). Por eso los MÉTODOS de objetos deben declararse con function() no con arrow functions si necesitan usar 'this'."
  },
  {
    pregunta: "¿Cuál es la diferencia entre un bucle for...of y forEach para recorrer un array?",
    respuesta: "for...of es una estructura de control (puede usar break y continue para detener el loop). forEach es un método de array (no puede interrumpirse con break). for...of es más flexible; forEach es más idiomático cuando se procesa cada elemento sin excepciones."
  },
  {
    pregunta: "¿Qué es el método reduce() en arrays y cuándo se usa?",
    respuesta: "reduce() acumula todos los elementos del array en UN ÚNICO valor. Ejemplo: sumar todos los precios. const total = precios.reduce((acumulador, actual) => acumulador + actual, 0). El segundo argumento es el valor inicial del acumulador."
  },
  {
    pregunta: "¿Cuáles son los errores más comunes en JavaScript según la guía de estudio?",
    respuesta: "1) Usar == en vez de ===. 2) Usar var en lugar de const/let. 3) Olvidar el return en una función. 4) Acceder a un índice fuera del array (devuelve undefined). 5) Bucle infinito (while sin condición de salida). 6) Usar arrow function donde se necesita 'this'."
  },
  {
    pregunta: "¿Cómo funciona el método push() en un array y qué otros métodos de mutación existen?",
    respuesta: "push(valor): agrega un elemento al FINAL del array y devuelve el nuevo length. Otros métodos: pop() (elimina el último), unshift() (agrega al inicio), shift() (elimina el primero), splice() (inserta/elimina en posición específica). Todos MUTAN el array original."
  },
  {
    pregunta: "¿Qué es el método includes() en arrays y cómo difiere de find()?",
    respuesta: "includes(valor) devuelve true/false según si el valor EXISTE en el array. find(fn) devuelve el PRIMER ELEMENTO que cumple la condición de la función callback. includes() es para búsquedas simples de valores primitivos; find() para objetos o condiciones complejas."
  }
];


/* ================================================================
   2. UTILIDADES — Funciones auxiliares reutilizables
================================================================ */

/**
 * Selecciona aleatoriamente 'cantidad' elementos únicos de un array.
 * Usa el algoritmo Fisher-Yates shuffle y toma los primeros N.
 * @param {Array} array     - El array fuente
 * @param {number} cantidad - Cuántos elementos seleccionar
 * @returns {Array}         - Nuevo array con elementos aleatorios
 */
function seleccionarAleatorios(array, cantidad) {
  const copia = [...array];          // No mutamos el original
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];  // Swap
  }
  return copia.slice(0, cantidad);
}

/**
 * Genera 3 respuestas incorrectas únicas para una pregunta del quiz.
 * Las mezcla con la correcta y devuelve un array de 4 opciones.
 * @param {string} respuestaCorrecta
 * @param {number} indiceActual - Para excluir la pregunta actual del pool
 * @returns {Array<{texto: string, esCorrecta: boolean}>}
 */
function generarOpciones(respuestaCorrecta, indiceActual) {
  // Pool de respuestas incorrectas (todas excepto la actual)
  const poolIncorrecto = baseDeDatos
    .filter((_, i) => i !== indiceActual)
    .map(item => item.respuesta);

  const incorrectas = seleccionarAleatorios(poolIncorrecto, 3);

  // Armar las 4 opciones
  const todasLasOpciones = [
    { texto: respuestaCorrecta, esCorrecta: true },
    ...incorrectas.map(texto => ({ texto, esCorrecta: false }))
  ];

  // Mezclar para que la correcta no siempre esté primera
  return seleccionarAleatorios(todasLasOpciones, 4);
}


/* ================================================================
   3. MEMORY CARDS — Generación y manejo de flip-cards
================================================================ */

/** Referencia al contenedor del DOM donde se insertan las tarjetas */
const contenedorTarjetas = document.getElementById('contenedor-tarjetas');

/**
 * Genera las 10 flip-cards aleatorias y las inserta en el DOM.
 * Cada tarjeta tiene frente (pregunta) y reverso (respuesta).
 * Se llama al cargar la página y al hacer clic en "Nuevas Tarjetas".
 */
function generarTarjetas() {
  // Limpiar tarjetas anteriores
  contenedorTarjetas.innerHTML = '';

  // Seleccionar 10 preguntas al azar del banco de 50
  const tarjetasSeleccionadas = seleccionarAleatorios(baseDeDatos, 10);

  // Ícono del frente varía según el índice para más variedad visual
  const iconosFrente = ['🧠','💡','🎯','📚','⚡','🔑','🌐','💻','📝','🚀'];

  tarjetasSeleccionadas.forEach((item, indice) => {
    // Crear el elemento raíz de la tarjeta
    const tarjeta = document.createElement('div');
    tarjeta.classList.add('flip-card');
    tarjeta.setAttribute('role', 'button');
    tarjeta.setAttribute('tabindex', '0');
    tarjeta.setAttribute('aria-label', `Tarjeta ${indice + 1}: ${item.pregunta}`);

    // Construir el HTML interno con frente y reverso
    tarjeta.innerHTML = `
      <div class="flip-card__interior">

        <!-- FRENTE: pregunta -->
        <div class="flip-card__frente">
          <div class="flip-card__frente-icono">${iconosFrente[indice]}</div>
          <p class="flip-card__frente-pregunta">${item.pregunta}</p>
          <span class="flip-card__frente-hint">👆 Clic para ver respuesta</span>
        </div>

        <!-- REVERSO: respuesta -->
        <div class="flip-card__reverso">
          <div class="flip-card__reverso-icono">✅</div>
          <p class="flip-card__reverso-respuesta">${item.respuesta}</p>
        </div>

      </div>
    `;

    // Evento: girar al hacer clic
    tarjeta.addEventListener('click', () => {
      tarjeta.classList.toggle('flip-card--girada');
    });

    // Accesibilidad: girar también con Enter/Espacio
    tarjeta.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        tarjeta.classList.toggle('flip-card--girada');
      }
    });

    contenedorTarjetas.appendChild(tarjeta);
  });
}

// Botón "Nuevas Tarjetas Aleatorias"
document.getElementById('btn-nuevas-tarjetas').addEventListener('click', generarTarjetas);


/* ================================================================
   4. QUIZ — Lógica completa del cuestionario con cronómetro
================================================================ */

/* ── Estado del quiz ─────────────────────────────────────────── */
const estadoQuiz = {
  preguntasDelRound: [],   // 10 preguntas seleccionadas para esta sesión
  indiceActual: 0,         // Qué pregunta se está mostrando ahora
  puntaje: 0,              // Respuestas correctas acumuladas
  intervaloCronometro: null,  // Referencia al setInterval del timer
  tiempoRestante: 30,      // Segundos restantes para la pregunta actual
  respondido: false,       // Flag: ¿ya respondió o se agotó el tiempo?
  historialResultados: []  // Para el resumen final
};

/* ── Referencias DOM del quiz ───────────────────────────────── */
const panelInicio    = document.getElementById('quiz-inicio');
const panelPregunta  = document.getElementById('quiz-pregunta');
const panelResultado = document.getElementById('quiz-resultado');

const textoContador   = document.getElementById('quiz-contador');
const textoTiempo     = document.getElementById('quiz-tiempo');
const barraProgreso   = document.getElementById('barra-tiempo');
const textoPuntajeLive= document.getElementById('quiz-puntaje-vivo');
const textoPregunta   = document.getElementById('quiz-pregunta-texto');
const contenedorOpciones = document.getElementById('quiz-opciones-contenedor');
const panelFeedback   = document.getElementById('quiz-feedback');
const btnSiguiente    = document.getElementById('btn-siguiente-pregunta');

/* ── Funciones del cronómetro ───────────────────────────────── */

/**
 * Inicia el cronómetro de 30 segundos.
 * Actualiza la barra y el número cada segundo.
 * Al llegar a 0, llama a manejarTiempoAgotado().
 */
function iniciarCronometro() {
  estadoQuiz.tiempoRestante = 30;
  textoTiempo.textContent = 30;
  barraProgreso.style.width = '100%';
  barraProgreso.classList.remove('temporizador-barra-progreso--urgente');
  textoTiempo.classList.remove('temporizador-numero--urgente');

  estadoQuiz.intervaloCronometro = setInterval(() => {
    estadoQuiz.tiempoRestante--;
    textoTiempo.textContent = estadoQuiz.tiempoRestante;

    // Actualizar barra visual (% del tiempo transcurrido)
    const porcentajeRestante = (estadoQuiz.tiempoRestante / 30) * 100;
    barraProgreso.style.width = `${porcentajeRestante}%`;

    // Modo urgente cuando quedan 10 segundos o menos
    if (estadoQuiz.tiempoRestante <= 10) {
      barraProgreso.classList.add('temporizador-barra-progreso--urgente');
      textoTiempo.classList.add('temporizador-numero--urgente');
    }

    // Tiempo agotado
    if (estadoQuiz.tiempoRestante <= 0) {
      detenerCronometro();
      manejarTiempoAgotado();
    }
  }, 1000);
}

/** Detiene y limpia el intervalo del cronómetro */
function detenerCronometro() {
  clearInterval(estadoQuiz.intervaloCronometro);
  estadoQuiz.intervaloCronometro = null;
}

/* ── Flujo principal del quiz ───────────────────────────────── */

/**
 * Inicia una nueva sesión del quiz:
 * - Selecciona 10 preguntas aleatorias
 * - Resetea el estado
 * - Muestra la primera pregunta
 */
function iniciarQuiz() {
  // Reiniciar estado completo
  estadoQuiz.preguntasDelRound  = seleccionarAleatorios(baseDeDatos, 10);
  estadoQuiz.indiceActual       = 0;
  estadoQuiz.puntaje            = 0;
  estadoQuiz.respondido         = false;
  estadoQuiz.historialResultados = [];

  // Cambiar panel visible
  panelInicio.hidden    = true;
  panelResultado.hidden = true;
  panelPregunta.hidden  = false;

  mostrarPreguntaActual();
}

/**
 * Renderiza en el DOM la pregunta actual con sus opciones.
 * Llama a iniciarCronometro() para arrancar el timer.
 */
function mostrarPreguntaActual() {
  const preguntaActual = estadoQuiz.preguntasDelRound[estadoQuiz.indiceActual];
  const numeroPregunta = estadoQuiz.indiceActual + 1;
  const totalPreguntas = estadoQuiz.preguntasDelRound.length;

  // Actualizar meta-información
  textoContador.textContent    = `Pregunta ${numeroPregunta} / ${totalPreguntas}`;
  textoPuntajeLive.textContent = `✅ ${estadoQuiz.puntaje}`;

  // Mostrar texto de la pregunta
  textoPregunta.textContent = preguntaActual.pregunta;

  // Generar opciones mezcladas (1 correcta + 3 incorrectas)
  const indiceEnBase = baseDeDatos.indexOf(preguntaActual);
  const opciones = generarOpciones(preguntaActual.respuesta, indiceEnBase);

  // Limpiar opciones anteriores e insertar las nuevas
  contenedorOpciones.innerHTML = '';
  opciones.forEach(opcion => {
    const boton = document.createElement('button');
    boton.classList.add('opcion-btn');
    boton.textContent = opcion.texto;
    boton.dataset.esCorrecta = opcion.esCorrecta;

    boton.addEventListener('click', () => manejarRespuesta(boton, opcion.esCorrecta));
    contenedorOpciones.appendChild(boton);
  });

  // Ocultar feedback y botón "siguiente" de la pregunta anterior
  panelFeedback.hidden  = true;
  panelFeedback.className = 'quiz-feedback';
  btnSiguiente.hidden   = true;
  estadoQuiz.respondido = false;

  // Arrancar el cronómetro
  iniciarCronometro();
}

/**
 * Maneja la selección de una opción por el usuario.
 * Detiene el cronómetro, evalúa la respuesta y muestra feedback.
 * @param {HTMLElement} botonElegido  - El botón que hizo clic el usuario
 * @param {boolean}     esCorrecta   - Si la opción elegida es la correcta
 */
function manejarRespuesta(botonElegido, esCorrecta) {
  // Ignorar si ya respondió (evita doble clic)
  if (estadoQuiz.respondido) return;
  estadoQuiz.respondido = true;

  detenerCronometro();

  // Deshabilitar todos los botones de opción
  const todosLosBotones = contenedorOpciones.querySelectorAll('.opcion-btn');
  todosLosBotones.forEach(btn => {
    btn.disabled = true;
    // Resaltar la opción correcta en verde para que el usuario la vea siempre
    if (btn.dataset.esCorrecta === 'true') {
      btn.classList.add('opcion-btn--correcta-revelar');
    }
  });

  // Marcar el botón elegido como correcto o incorrecto
  botonElegido.classList.add(esCorrecta ? 'opcion-btn--correcta' : 'opcion-btn--incorrecta');

  // Actualizar puntaje y guardar en historial
  if (esCorrecta) {
    estadoQuiz.puntaje++;
    textoPuntajeLive.textContent = `✅ ${estadoQuiz.puntaje}`;
  }

  const preguntaActual = estadoQuiz.preguntasDelRound[estadoQuiz.indiceActual];
  estadoQuiz.historialResultados.push({
    pregunta:    preguntaActual.pregunta,
    esCorrecta:  esCorrecta,
    tipo:        'respuesta'
  });

  // Mostrar mensaje de feedback
  mostrarFeedback(esCorrecta ? 'correcto' : 'incorrecto', esCorrecta);

  // Mostrar botón "Siguiente"
  btnSiguiente.hidden = false;
}

/**
 * Maneja el caso en que el tiempo se agota sin que el usuario responda.
 * Marca como incorrecta, resalta la correcta y avanza.
 */
function manejarTiempoAgotado() {
  // Evitar doble ejecución si el usuario respondió justo cuando se agotó el tiempo
  if (estadoQuiz.respondido) return;
  estadoQuiz.respondido = true;

  // Deshabilitar botones y mostrar la correcta
  const todosLosBotones = contenedorOpciones.querySelectorAll('.opcion-btn');
  todosLosBotones.forEach(btn => {
    btn.disabled = true;
    if (btn.dataset.esCorrecta === 'true') {
      btn.classList.add('opcion-btn--correcta-revelar');
    }
  });

  // Guardar como incorrecta en historial
  const preguntaActual = estadoQuiz.preguntasDelRound[estadoQuiz.indiceActual];
  estadoQuiz.historialResultados.push({
    pregunta:    preguntaActual.pregunta,
    esCorrecta:  false,
    tipo:        'tiempo'
  });

  // Feedback especial para tiempo agotado
  mostrarFeedback('tiempo', false);

  // Mostrar botón "Siguiente"
  btnSiguiente.hidden = false;
}

/**
 * Muestra el panel de feedback debajo de las opciones.
 * @param {'correcto'|'incorrecto'|'tiempo'} tipo
 * @param {boolean} esCorrecta
 */
function mostrarFeedback(tipo, esCorrecta) {
  panelFeedback.hidden = false;

  const mensajes = {
    correcto:   '✅ ¡Muy bien! Respuesta correcta.',
    incorrecto: '❌ Respuesta incorrecta. La opción correcta está resaltada en verde.',
    tiempo:     '⏰ ¡Tiempo agotado! Revisá la respuesta correcta resaltada en verde.'
  };

  panelFeedback.textContent = mensajes[tipo];
  panelFeedback.className   = `quiz-feedback quiz-feedback--${tipo === 'correcto' ? 'correcto' : tipo === 'tiempo' ? 'tiempo' : 'incorrecto'}`;
}

/** Avanza a la siguiente pregunta o muestra el resultado final */
function siguientePregunta() {
  estadoQuiz.indiceActual++;

  if (estadoQuiz.indiceActual < estadoQuiz.preguntasDelRound.length) {
    // Todavía hay preguntas
    mostrarPreguntaActual();
  } else {
    // Terminó el quiz
    mostrarResultadoFinal();
  }
}

/**
 * Muestra la pantalla de resultados al finalizar las 10 preguntas.
 * Calcula el porcentaje, elige el emoji y el título según el desempeño.
 */
function mostrarResultadoFinal() {
  panelPregunta.hidden  = true;
  panelResultado.hidden = false;

  const totalPreguntas  = estadoQuiz.preguntasDelRound.length;
  const correctas       = estadoQuiz.puntaje;
  const porcentaje      = Math.round((correctas / totalPreguntas) * 100);

  // Puntaje grande
  document.getElementById('resultado-puntaje-texto').textContent =
    `${correctas} / ${totalPreguntas} correctas`;

  // Barra de progreso (animada con setTimeout para que se vea la transición)
  setTimeout(() => {
    document.getElementById('resultado-barra-relleno').style.width = `${porcentaje}%`;
  }, 100);

  // Emoji y título según desempeño
  let emoji, titulo;
  if (porcentaje === 100) { emoji = '🏆'; titulo = '¡Perfecto! ¡Sos un crack!'; }
  else if (porcentaje >= 80) { emoji = '🌟'; titulo = '¡Excelente resultado!'; }
  else if (porcentaje >= 60) { emoji = '😊'; titulo = '¡Muy bien, vas por buen camino!'; }
  else if (porcentaje >= 40) { emoji = '📚'; titulo = '¡Buen intento! Seguí repasando.'; }
  else { emoji = '💪'; titulo = '¡Ánimo! Repasá las tarjetas y volvé a intentarlo.'; }

  document.getElementById('resultado-emoji').textContent  = emoji;
  document.getElementById('resultado-titulo').textContent = titulo;

  // Resumen de cada pregunta
  const contenedorResumen = document.getElementById('resultado-resumen');
  contenedorResumen.innerHTML = '';

  estadoQuiz.historialResultados.forEach((item, i) => {
    const div = document.createElement('div');
    div.classList.add('resumen-item', item.esCorrecta ? 'resumen-item--correcto' : 'resumen-item--incorrecto');

    const icono = item.esCorrecta ? '✅' : (item.tipo === 'tiempo' ? '⏰' : '❌');

    div.innerHTML = `
      <span class="resumen-item__icono">${icono}</span>
      <div class="resumen-item__texto">
        <strong>${i + 1}. ${item.pregunta}</strong>
        ${!item.esCorrecta ? `<em>Repasá este tema en las Memory Cards</em>` : ''}
      </div>
    `;
    contenedorResumen.appendChild(div);
  });
}

/** Reinicia el quiz desde cero */
function reiniciarQuiz() {
  panelResultado.hidden = true;
  panelPregunta.hidden  = true;
  panelInicio.hidden    = false;
}

/* ── Event Listeners del Quiz ───────────────────────────────── */
document.getElementById('btn-iniciar-quiz').addEventListener('click', iniciarQuiz);
document.getElementById('btn-siguiente-pregunta').addEventListener('click', siguientePregunta);
document.getElementById('btn-reiniciar-quiz').addEventListener('click', reiniciarQuiz);


/* ================================================================
   5. INICIALIZACIÓN — Se ejecuta al cargar la página
================================================================ */
document.addEventListener('DOMContentLoaded', () => {
  // Generar las 10 tarjetas aleatorias al cargar
  generarTarjetas();
});