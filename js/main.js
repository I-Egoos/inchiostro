"use strict";

// ========================================
// ELEMENTOS DE LA INTERFAZ
// ========================================

const botonMenu = document.querySelector("#menu-toggle");
const navegacion = document.querySelector("#nav-principal");
const botonTema = document.querySelector("#tema-toggle");
const botonIdioma = document.querySelector("#idioma-toggle");

// Preferencias guardadas
let idioma = localStorage.getItem("inchiostro-idioma") === "en" ? "en" : "es";

const temaGuardado = localStorage.getItem("inchiostro-tema");

if (temaGuardado === "claro") {
  document.body.classList.add("tema-claro");
}

// ========================================
// TRADUCCIONES
// ========================================

const traducciones = {
  es: {
    menuInicio: "Inicio",
    menuLibros: "Libros",
    menuAnadir: "Añadir libro",
    bienvenida: "Tu biblioteca digital",
    descripcion: "Explora, descubre y organiza tus libros favoritos.",
    explorar: "Explorar libros",
    descripcionApi: "Descubre nuevas lecturas con Open Library.",
    etiquetaApi: "Título o autor",
    placeholderApi: "Busca un libro o autor",
    botonApi: "Buscar",
    buscar: "Buscar libros",
    placeholderBuscar: "Buscar un libro...",
    filtrar: "Filtrar por género",
    estado: "Mostrando la colección de libros.",
    coleccion: "Colección de libros",
    anadir: "Añadir libro",
    titulo: "Título del libro",
    autor: "Autor",
    genero: "Género",
    seleccionar: "Selecciona un género",
    todos: "Todos los géneros",
    botonAnadir: "Añadir a la colección",
    informacion: "Información de libros",
    tituloTabla: "Título",
    pie: "Inchiostro - Biblioteca digital",
    modoClaro: "Activar modo claro",
    modoOscuro: "Activar modo oscuro",
    abrirMenu: "Abrir menú",
    cerrarMenu: "Cerrar menú",
    generos: {
      terror: "Terror",
      romance: "Romance",
      "ciencia-ficcion": "Ciencia ficción",
      fabula: "Fábula",
    },
  },

  en: {
    menuInicio: "Home",
    menuLibros: "Books",
    menuAnadir: "Add book",
    bienvenida: "Your digital library",
    descripcion: "Explore, discover and organize your favorite books.",
    explorar: "Explore books",
    descripcionApi: "Discover new books with Open Library.",
    etiquetaApi: "Title or author",
    placeholderApi: "Search for a book or author",
    botonApi: "Search",
    buscar: "Search books",
    placeholderBuscar: "Search for a book...",
    filtrar: "Filter by genre",
    estado: "Showing the book collection.",
    coleccion: "Book collection",
    anadir: "Add book",
    titulo: "Book title",
    autor: "Author",
    genero: "Genre",
    seleccionar: "Select a genre",
    todos: "All genres",
    botonAnadir: "Add to collection",
    informacion: "Book information",
    tituloTabla: "Title",
    pie: "Inchiostro - Digital library",
    modoClaro: "Switch to light mode",
    modoOscuro: "Switch to dark mode",
    abrirMenu: "Open menu",
    cerrarMenu: "Close menu",
    generos: {
      terror: "Horror",
      romance: "Romance",
      "ciencia-ficcion": "Science fiction",
      fabula: "Fable",
    },
  },
};

// ========================================
// MENÚ MÓVIL
// ========================================

function actualizarBotonMenu() {
  const abierto = botonMenu.getAttribute("aria-expanded") === "true";

  botonMenu.setAttribute(
    "aria-label",
    abierto ? traducciones[idioma].cerrarMenu : traducciones[idioma].abrirMenu,
  );
}

function cerrarMenu() {
  navegacion.classList.remove("abierto");
  botonMenu.setAttribute("aria-expanded", "false");
  actualizarBotonMenu();
}

botonMenu.addEventListener("click", () => {
  const abierto = botonMenu.getAttribute("aria-expanded") === "true";

  navegacion.classList.toggle("abierto", !abierto);
  botonMenu.setAttribute("aria-expanded", String(!abierto));

  actualizarBotonMenu();
});

navegacion.querySelectorAll("a").forEach((enlace) => {
  enlace.addEventListener("click", cerrarMenu);
});

// ========================================
// MODO CLARO Y OSCURO
// ========================================

function actualizarBotonTema() {
  const esClaro = document.body.classList.contains("tema-claro");
  const textos = traducciones[idioma];

  const etiqueta = esClaro ? textos.modoOscuro : textos.modoClaro;

  // Cambiamos solo la etiqueta; los iconos SVG permanecen intactos.
  botonTema.querySelector(".texto-tema").textContent = etiqueta;
  botonTema.setAttribute("aria-label", etiqueta);
}

botonTema.addEventListener("click", () => {
  document.body.classList.toggle("tema-claro");

  const esClaro = document.body.classList.contains("tema-claro");

  localStorage.setItem("inchiostro-tema", esClaro ? "claro" : "oscuro");

  actualizarBotonTema();
});

// ========================================
// CAMBIO DE IDIOMA
// ========================================

function aplicarIdioma() {
  const t = traducciones[idioma];

  document.documentElement.lang = idioma;
  document.title = t.pie;

  // Navegación
  const enlaces = navegacion.querySelectorAll("a");
  enlaces[0].textContent = t.menuInicio;
  enlaces[1].textContent = t.menuLibros;
  enlaces[2].textContent = t.menuAnadir;

  // Presentación
  document.querySelector("#inicio h2").textContent = t.bienvenida;
  document.querySelector("#inicio p").textContent = t.descripcion;
  document.querySelector("#inicio a").textContent = t.explorar;

  // Buscador
  document.querySelector('label[for="buscar-libro"]').textContent = t.buscar;
  document.querySelector("#buscar-libro").placeholder = t.placeholderBuscar;
  document.querySelector('label[for="filtro-genero"]').textContent = t.filtrar;
  document.querySelector("#estado-busqueda").textContent = t.estado;

  // Explorador de libros - API externa
  document.querySelector("#titulo-explorar").textContent = t.explorar;
  document.querySelector("#descripcion-explorar").textContent =
    t.descripcionApi;
  document.querySelector("#etiqueta-api").textContent = t.etiquetaApi;
  document.querySelector("#busqueda-api").placeholder = t.placeholderApi;
  document.querySelector("#boton-api").textContent = t.botonApi;

  // Limpiar resultados al cambiar de idioma
  document.querySelector("#mensaje-api").textContent = "";
  document.querySelector("#resultados-api").replaceChildren();

  // Encabezados
  document.querySelector("#coleccion h2").textContent = t.coleccion;
  document.querySelector("#anadir h2").textContent = t.anadir;
  document.querySelector("#informacion h2").textContent = t.informacion;

  // Formulario
  document.querySelector('label[for="titulo-libro"]').textContent = t.titulo;
  document.querySelector("#titulo-libro").placeholder = idioma === "es" ? "p. ej., Drácula" : "e.g., Dracula";

  document.querySelector('label[for="autor-libro"]').textContent = t.autor;
  document.querySelector("#autor-libro").placeholder = idioma === "es" ? "p. ej., Bram Stoker" : "e.g., Bram Stoker";

  document.querySelector('label[for="genero-libro"]').textContent = t.genero;
  document.querySelector("#formulario-libro button").textContent =
    t.botonAnadir;

  // Opciones de los dos desplegables
  document.querySelectorAll("#filtro-genero option").forEach((opcion) => {
    opcion.textContent =
      opcion.value === "todos" ? t.todos : t.generos[opcion.value];
  });

  document.querySelectorAll("#genero-libro option").forEach((opcion) => {
    opcion.textContent =
      opcion.value === "" ? t.seleccionar : t.generos[opcion.value];
  });

  // Géneros de las tarjetas
  document.querySelectorAll(".tarjeta-libro").forEach((tarjeta) => {
    const genero = tarjeta.dataset.genero;
    tarjeta.querySelector(".datos-libro p:last-child").textContent =
      t.generos[genero];
  });

  // Encabezados de la tabla
  const cabeceras = document.querySelectorAll("#informacion th");

  cabeceras[0].textContent = t.tituloTabla;
  cabeceras[1].textContent = t.autor;
  cabeceras[2].textContent = t.genero;

  // Géneros de las cuatro filas iniciales
  const ordenGeneros = ["terror", "romance", "ciencia-ficcion", "fabula"];

  document.querySelectorAll("#cuerpo-tabla tr").forEach((fila, indice) => {
    if (ordenGeneros[indice]) {
      fila.lastElementChild.textContent = t.generos[ordenGeneros[indice]];
    }
  });

  // Pie de página
  document.querySelector("footer p").textContent = t.pie;

  // Botón de idiomas: muestra el idioma al que podemos cambiar
  botonIdioma.textContent = idioma === "es" ? "EN" : "ES";
  botonIdioma.lang = idioma === "es" ? "en" : "es";

  botonIdioma.setAttribute(
    "aria-label",
    idioma === "es" ? "Switch to English" : "Cambiar a español",
  );

  actualizarBotonTema();
  actualizarBotonMenu();
}

botonIdioma.addEventListener("click", () => {
  idioma = idioma === "es" ? "en" : "es";

  localStorage.setItem("inchiostro-idioma", idioma);

  aplicarIdioma();
});

// Inicializar la interfaz
aplicarIdioma();

// ========================================
// BUSCADOR Y FILTRO DINÁMICO
// ========================================

const campoBusqueda = document.querySelector("#buscar-libro");
const filtroGenero = document.querySelector("#filtro-genero");
const estadoBusqueda = document.querySelector("#estado-busqueda");

// Ignorar las diferencias entre mayúsculas y acentos
function normalizarTexto(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function filtrarLibros() {
  const busqueda = normalizarTexto(campoBusqueda.value);
  const generoSeleccionado = filtroGenero.value;

  const tarjetas = document.querySelectorAll(".tarjeta-libro");
  const filas = document.querySelectorAll("#cuerpo-tabla tr");

  let encontrados = 0;

  tarjetas.forEach((tarjeta, indice) => {
    const textoLibro = normalizarTexto(
      tarjeta.querySelector(".datos-libro").textContent,
    );

    const generoLibro = tarjeta.dataset.genero;

    const coincideTexto = textoLibro.includes(busqueda);

    const coincideGenero =
      generoSeleccionado === "todos" || generoLibro === generoSeleccionado;

    const mostrar = coincideTexto && coincideGenero;

    tarjeta.hidden = !mostrar;

    // Mantener sincronizada la tabla
    if (filas[indice]) {
      filas[indice].hidden = !mostrar;
    }

    if (mostrar) {
      encontrados++;
    }
  });

  document.querySelector("#contador-libros").textContent = `${tarjetas.length} ${idioma === "es" ? (tarjetas.length === 1 ? "libro" : "libros") : (tarjetas.length === 1 ? "book" : "books")}`;
  estadoBusqueda.textContent =
    idioma === "es"
      ? `Resultados: ${encontrados} de ${tarjetas.length} libros.`
      : `Results: ${encontrados} of ${tarjetas.length} books.`;
}

// Filtrar mientras escribimos
campoBusqueda.addEventListener("input", filtrarLibros);

// Filtrar al seleccionar un género
filtroGenero.addEventListener("change", filtrarLibros);

// Actualizar el mensaje al cambiar de idioma
botonIdioma.addEventListener("click", filtrarLibros);

// Mostrar el estado inicial
filtrarLibros();


// ========================================
// AÑADIR LIBROS A LA COLECCIÓN
// ========================================

const formularioLibro = document.querySelector("#formulario-libro");
const mensajeFormulario = document.querySelector("#mensaje-formulario");
const listaLibros = document.querySelector("#lista-libros");
const cuerpoTabla = document.querySelector("#cuerpo-tabla");

// Relación entre géneros y colores de portada
const clasesPortada = {
  terror: "portada-terror",
  romance: "portada-romance",
  "ciencia-ficcion": "portada-ciencia",
  fabula: "portada-fabula",
};

// Identificar los géneros de las filas iniciales
const generosIniciales = ["terror", "romance", "ciencia-ficcion", "fabula"];

cuerpoTabla.querySelectorAll("tr").forEach((fila, indice) => {
  fila.dataset.genero = generosIniciales[indice];
});

// ========================================
// CREAR UNA TARJETA Y UNA FILA
// ========================================

function mostrarLibro(libro) {
  // Crear la tarjeta
  const tarjeta = document.createElement("article");

  tarjeta.className = "tarjeta-libro";
  tarjeta.dataset.genero = libro.genero;

  // Crear portada
  const portada = document.createElement("div");

  portada.className = "portada " + clasesPortada[libro.genero];
  portada.setAttribute("aria-hidden", "true");
  portada.textContent = libro.titulo.toUpperCase();

  // Crear información del libro
  const datos = document.createElement("div");
  datos.className = "datos-libro";

  const titulo = document.createElement("h3");
  titulo.textContent = libro.titulo;

  const autor = document.createElement("p");
  autor.textContent = libro.autor;

  const genero = document.createElement("p");
  genero.textContent = traducciones[idioma].generos[libro.genero];

  datos.append(titulo, autor, genero);
  tarjeta.append(portada, datos);

  listaLibros.appendChild(tarjeta);

  // Crear una fila para la tabla
  const fila = document.createElement("tr");
  fila.dataset.genero = libro.genero;

  const valores = [
    libro.titulo,
    libro.autor,
    traducciones[idioma].generos[libro.genero],
  ];

  valores.forEach((valor) => {
    const celda = document.createElement("td");
    celda.textContent = valor;
    fila.appendChild(celda);
  });

  cuerpoTabla.appendChild(fila);
}

// ========================================
// ALMACENAMIENTO LOCAL
// ========================================

const claveLibros = "inchiostro-libros-usuario";

let librosGuardados = [];

try {
  const datos = JSON.parse(localStorage.getItem(claveLibros) || "[]");

  if (Array.isArray(datos)) {
    librosGuardados = datos.filter(
      (libro) =>
        libro !== null &&
        typeof libro.titulo === "string" &&
        typeof libro.autor === "string" &&
        Object.hasOwn(clasesPortada, libro.genero),
    );
  }
} catch (error) {
  console.warn("No se pudieron recuperar los libros:", error);
}

// Recuperar libros al cargar la página
librosGuardados.forEach(mostrarLibro);

// Actualizar el número de resultados
filtrarLibros();

// ========================================
// ENVIAR FORMULARIO
// ========================================

formularioLibro.addEventListener("submit", (evento) => {
  // Evitar que la página se recargue
  evento.preventDefault();

  const titulo = document.querySelector("#titulo-libro").value.trim();
  const autor = document.querySelector("#autor-libro").value.trim();
  const genero = document.querySelector("#genero-libro").value;

  // Validación adicional
  if (titulo.length < 2 || autor.length < 2 || !clasesPortada[genero]) {
    mensajeFormulario.textContent =
      idioma === "es"
        ? "Introduce datos válidos en todos los campos."
        : "Please enter valid information in all fields.";

    mensajeFormulario.className = "mensaje-error";
    return;
  }

  // Crear el nuevo libro
  const nuevoLibro = {
    titulo: titulo,
    autor: autor,
    genero: genero,
  };

  // Mostrarlo
  mostrarLibro(nuevoLibro);

  // Guardarlo
  librosGuardados.push(nuevoLibro);

  try {
    localStorage.setItem(claveLibros, JSON.stringify(librosGuardados));
  } catch (error) {
    console.warn("No se pudo guardar el libro:", error);
  }

  // Limpiar formulario y filtros
  formularioLibro.reset();
  campoBusqueda.value = "";
  filtroGenero.value = "todos";

  filtrarLibros();

  // Confirmación
  mensajeFormulario.className = "mensaje-exito";

  mensajeFormulario.textContent =
    idioma === "es"
      ? `«${titulo}» se ha añadido a tu colección.`
      : `«${titulo}» has been added to your collection.`;
});

// ========================================
// TRADUCIR LOS GÉNEROS DE LA TABLA
// ========================================

botonIdioma.addEventListener("click", () => {
  cuerpoTabla.querySelectorAll("tr").forEach((fila) => {
    const genero = fila.dataset.genero;

    if (traducciones[idioma].generos[genero]) {
      fila.lastElementChild.textContent = traducciones[idioma].generos[genero];
    }
  });
});

// ========================================
// API EXTERNA - OPEN LIBRARY
// ========================================

const formularioApi = document.querySelector("#formulario-api");
const busquedaApi = document.querySelector("#busqueda-api");
const botonApi = document.querySelector("#boton-api");
const mensajeApi = document.querySelector("#mensaje-api");
const resultadosApi = document.querySelector("#resultados-api");

formularioApi.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const consulta = busquedaApi.value.trim();

  if (consulta.length < 2) {
    mensajeApi.textContent =
      idioma === "es"
        ? "Introduce al menos dos caracteres."
        : "Enter at least two characters.";
    return;
  }

  resultadosApi.replaceChildren();

  mensajeApi.textContent =
    idioma === "es" ? "Buscando libros..." : "Searching for books...";

  botonApi.disabled = true;

  try {
    // Construir la URL de la petición
    const url = new URL("https://openlibrary.org/search.json");

    url.searchParams.set("q", consulta);
    url.searchParams.set("limit", "6");
    url.searchParams.set(
      "fields",
      "title,author_name,first_publish_year,cover_i",
    );

    // Consultar la API
    const respuesta = await fetch(url);

    if (!respuesta.ok) {
      throw new Error("Error HTTP: " + respuesta.status);
    }

    // Convertir la respuesta a JSON
    const datos = await respuesta.json();

    if (datos.docs.length === 0) {
      mensajeApi.textContent =
        idioma === "es" ? "No se encontraron libros." : "No books found.";

      return;
    }

    // Mostrar los resultados
    datos.docs.forEach((libro) => {
      const tarjeta = document.createElement("article");
      tarjeta.className = "libro-api";

      if (libro.cover_i) {
        const portada = document.createElement("img");

        portada.src = `https://covers.openlibrary.org/b/id/${libro.cover_i}-M.jpg`;

        portada.alt = libro.title;
        portada.loading = "lazy";

        tarjeta.appendChild(portada);
      }

      const informacion = document.createElement("div");

      const titulo = document.createElement("h3");
      titulo.textContent = libro.title;

      const autor = document.createElement("p");

      autor.textContent =
        libro.author_name?.join(", ") ||
        (idioma === "es" ? "Autor desconocido" : "Unknown author");

      const anio = document.createElement("p");

      anio.textContent =
        libro.first_publish_year ||
        (idioma === "es" ? "Año desconocido" : "Unknown year");

      informacion.append(titulo, autor, anio);
      tarjeta.appendChild(informacion);
      resultadosApi.appendChild(tarjeta);
    });

    mensajeApi.textContent =
      idioma === "es"
        ? `${datos.docs.length} libros encontrados.`
        : `${datos.docs.length} books found.`;
  } catch (error) {
    mensajeApi.textContent =
      idioma === "es"
        ? "No se pudieron cargar los libros. Inténtalo de nuevo."
        : "Unable to load books. Please try again.";

    console.error(error);
  } finally {
    botonApi.disabled = false;
  }
});

// ========================================
// NAVEGACIÓN: INDICAR LA SECCIÓN ACTIVA
// ========================================

// El enlace activo se marca sin añadir ni modificar texto visible.
const enlacesSecciones = [...navegacion.querySelectorAll('a[href^="#"]')];
let seccionElegida = window.location.hash || "#inicio";

function marcarSeccionActiva(destino) {
  enlacesSecciones.forEach((enlace) => {
    if (enlace.getAttribute("href") === destino) {
      enlace.setAttribute("aria-current", "location");
    } else {
      enlace.removeAttribute("aria-current");
    }
  });
}

function actualizarSeccionAlDesplazarse() {
  // En escritorio, colección y formulario están en la misma fila.
  // Si el usuario pulsó "Añadir libro", mantenemos esa elección
  // mientras dicho formulario esté en el área visible.
  const limite = window.innerHeight * .3;
  const coleccion = document.querySelector("#coleccion").getBoundingClientRect();
  const anadir = document.querySelector("#anadir").getBoundingClientRect();
  let destino = "#inicio";

  if (coleccion.top <= limite && coleccion.bottom > 0) {
    destino = (seccionElegida === "#anadir" && anadir.top <= limite && anadir.bottom > 0)
      ? "#anadir"
      : "#coleccion";
  } else if (anadir.top <= limite && anadir.bottom > 0) {
    destino = "#anadir";
  }

  if (window.scrollY === 0) destino = "#inicio";
  marcarSeccionActiva(destino);
}

let revisionPendiente = false;
window.addEventListener("scroll", () => {
  if (revisionPendiente) return;
  revisionPendiente = true;
  window.requestAnimationFrame(() => {
    actualizarSeccionAlDesplazarse();
    revisionPendiente = false;
  });
}, { passive: true });

window.addEventListener("resize", actualizarSeccionAlDesplazarse);
window.addEventListener("hashchange", () => {
  seccionElegida = window.location.hash || "#inicio";
  marcarSeccionActiva(seccionElegida);
});

enlacesSecciones.forEach((enlace) => {
  enlace.addEventListener("click", () => {
    seccionElegida = enlace.getAttribute("href");
    marcarSeccionActiva(seccionElegida);
  });
});

// Inicio mantiene el mismo color activo que antes de la revisión.
marcarSeccionActiva(seccionElegida);
