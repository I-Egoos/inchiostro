# Inchiostro — Biblioteca digital

> **Explora, descubre y organiza tus libros favoritos.**

Inchiostro es una aplicación web interactiva dedicada a la lectura. Permite consultar una colección de libros, buscar títulos o autores, filtrar por género, añadir libros propios y descubrir nuevas lecturas mediante la API pública de Open Library. La interfaz incluye un modo claro y oscuro, traducción entre español e inglés y una distribución adaptativa para móvil y escritorio.

Proyecto desarrollado para el **Endterm M04/0373 — Lenguajes de Marcas y Sistemas de Gestión de Información**.

## Enlaces del proyecto

| Recurso | Enlace |
| --- | --- |
| **Repositorio público de GitHub** | **PENDIENTE:** añadir URL del repositorio tras publicarlo. |
| **Web publicada en Vercel** | **PENDIENTE:** añadir URL de la aplicación tras desplegarla. |
| API de consulta | [Open Library — Search API](https://openlibrary.org/search.json) |

**Importante:** los dos primeros enlaces deben completarse y comprobarse antes de entregar el Endterm. No deben quedar como «pendiente» en la versión final.

## 1. Planificación y arquitectura — DIB01

| Requisito | Definición del proyecto |
| --- | --- |
| **Temática** | Biblioteca digital interactiva / catálogo personal de libros. |
| **Objetivo** | Facilitar la consulta, organización y búsqueda de una colección literaria; permitir añadir libros y descubrir obras a través de una API externa. |
| **Target / público objetivo** | Personas aficionadas a la lectura que quieran consultar y organizar títulos de forma sencilla, tanto desde ordenador como desde móvil. |
| **Alcance** | Global: aplicación accesible desde internet una vez desplegada, con interfaz en español e inglés. La colección añadida se guarda localmente en cada navegador. |
| **Nombre del sitio** | Inchiostro — Biblioteca digital. *Inchiostro* significa «tinta» en italiano. |
| **Logo del sitio** | `assets/logo.svg`, utilizado también como favicon de la pestaña. |
| **Paleta de colores** | Fondo oscuro `#17141B`; superficies `#231D28`; panel principal `#432632`; acento salmón `#F2B4A4`; texto crema `#FBF1E8`; bordes `#48394A`. La hoja CSS contiene también variables específicas para el modo claro. |
| **API externa: nombre y URL** | Open Library Search API — `https://openlibrary.org/search.json`. Se consulta mediante `fetch()` con los parámetros `q`, `limit` y `fields`. |
| **Tipografía principal** | **Lora** (regular, medium y semibold), utilizada en la marca y en los encabezados, con tamaños adaptados a cada pantalla. |
| **Tipografía secundaria** | **Inter** (regular, medium y semibold), utilizada en navegación, textos, formularios, botones y tablas. |
| **Repositorio GitHub** | **PENDIENTE:** insertar enlace público. |
| **Despliegue Vercel** | **PENDIENTE:** insertar enlace público. |

Esta tabla corresponde a **DIB01** y también debe incorporarse, junto a los enlaces definitivos, en el espacio habilitado del documento del Endterm.

## 2. Bocetos del diseño — DIB02 y DIB03

El diseño se ha planteado para dos contextos de uso. La versión móvil coloca las secciones en vertical, con dos tarjetas por fila y navegación plegable. La versión de escritorio sitúa la colección a la izquierda y el formulario a la derecha, con hasta cuatro tarjetas por fila. Los bocetos se elaboraron y refinaron utilizando Figma a partir de la idea visual del proyecto.

### DIB02 — Boceto móvil

<img src="assets/DIB02-boceto-mobile.png" alt="Boceto vertical de Inchiostro en pantalla móvil con portada, tarjetas de libros, formulario y tabla" width="320">

### DIB03 — Boceto de escritorio

![Boceto de Inchiostro para escritorio, con colección de libros y formulario distribuidos en columnas](assets/DIB03-boceto-desktop.png)

## 3. Funcionalidades implementadas

### Colección de libros

La página incluye una colección inicial con *Drácula*, *Orgullo y prejuicio*, *1984* y *El principito*. Cada tarjeta presenta una portada estilizada, el título, el autor y el género. El color de la portada y la etiqueta del género ayudan a distinguir las categorías visualmente.

### Búsqueda y filtrado

- El buscador filtra los libros de la colección mientras el usuario escribe y admite búsquedas por texto de título o autor.
- El menú desplegable permite elegir todos los géneros o filtrar por terror, romance, ciencia ficción y fábula.
- Las tarjetas y las filas de la tabla se sincronizan con los resultados visibles, sin recargar la página.
- Un indicador de estado informa del número de resultados y un contador muestra el total de libros.

### Formulario y almacenamiento local

El formulario incluye tres controles con sus etiquetas asociadas: **título**, **autor** y **género** (este último es un `<select>` obligatorio). Se emplean atributos de validación nativa (`required`, `minlength`, `maxlength`) y comprobaciones adicionales en JavaScript. Al registrar correctamente un libro, se crea una nueva tarjeta, se añade su fila a la tabla y aparece un mensaje de confirmación.

Los libros introducidos se almacenan mediante `localStorage` bajo la clave `inchiostro-libros-usuario`, por lo que se recuperan al recargar la página en el **mismo navegador y dispositivo**. No existe una cuenta de usuario ni sincronización en la nube.

### Interacción y personalización

- **Menú adaptable:** el botón de navegación permite desplegar y plegar los enlaces en pantallas estrechas.
- **Modo claro/oscuro:** el tema visual puede cambiarse y la preferencia se guarda en `localStorage` (`inchiostro-tema`).
- **Idioma español/inglés:** los textos de la interfaz y las etiquetas de género cambian mediante JavaScript y se guarda la elección (`inchiostro-idioma`). Los títulos y autores originales no se traducen automáticamente.
- **Navegación interna:** los enlaces de la cabecera desplazan a las secciones principales mediante anclas.

### Exploración mediante API externa

La sección **Explorar libros** consulta la API pública de **Open Library**. El usuario escribe un título o autor y obtiene hasta **6 resultados** con título, autor, primera fecha de publicación y portada, cuando esos datos están disponibles.

El código realiza la solicitud asíncrona con `fetch()` y `async/await`, transforma la respuesta con `.json()` y crea los elementos del resultado manipulando el DOM. El bloque `try...catch...finally` gestiona los errores, el mensaje de carga y el estado del botón de búsqueda.

**Diferencia entre las dos búsquedas:** el buscador de la colección consulta los libros que ya están en Inchiostro; el explorador busca resultados externos en Open Library. La selección de un resultado externo no lo añade automáticamente a la colección.

## 4. Capturas de pantalla y pruebas de funcionamiento

Las imágenes documentan las vistas y las acciones principales. Las capturas de la interfaz se han obtenido a partir del HTML, CSS y JavaScript del proyecto durante las comprobaciones; la consulta de la API procede de una prueba real anterior al último ajuste visual.

### Vista de escritorio — tema oscuro

![Inchiostro en escritorio: cabecera, catálogo, formulario, explorador API y tabla](assets/capturas/01-escritorio-oscuro.png)

### Vista de móvil — tema oscuro

<img src="assets/capturas/02-movil-oscuro.png" alt="Vista móvil completa de Inchiostro con distribución vertical y dos tarjetas por fila" width="320">

### Filtrado por género

Al seleccionar **Romance**, la interfaz muestra únicamente los títulos que coinciden con ese género y actualiza la cantidad de resultados.

![Prueba del filtro Romance y actualización de resultados](assets/capturas/03-filtro-romance.png)

### Añadir un libro

Ejemplo de prueba: se introduce **Frankenstein**, de **Mary Shelley**, y la página confirma el alta, crea la tarjeta y actualiza el contador y la tabla. Los campos obligatorios impiden enviar datos incompletos mediante la validación del navegador.

![Prueba de alta de Frankenstein en la colección con mensaje de confirmación](assets/capturas/04-libro-anadido.png)

### Menú adaptable

<img src="assets/capturas/05-menu-movil.png" alt="Menú móvil de Inchiostro desplegado con navegación, tema e idioma" width="320">

### Modo claro e idioma inglés

![Versión de escritorio con el tema claro](assets/capturas/06-modo-claro.png)

![Versión de escritorio con los textos de la interfaz en inglés](assets/capturas/07-idioma-ingles.png)

### Consulta de Open Library

En una prueba se buscó *Carmilla*: el servicio devolvió seis resultados con portadas y datos bibliográficos. **Esta captura corresponde al diseño anterior a los últimos ajustes estéticos**, pero muestra el funcionamiento real de la consulta externa.

<img src="assets/capturas/08-api-openlibrary-prueba-previa.webp" alt="Prueba real de búsqueda Carmilla mediante Open Library con seis resultados" width="420">

## 5. Tecnologías y organización del proyecto

La aplicación está desarrollada con **HTML5**, **CSS3** y **JavaScript Vanilla**, sin frameworks ni gestores de contenido. Se han utilizado elementos semánticos, formularios nativos, CSS Grid, Flexbox, variables CSS, media queries, eventos, métodos del DOM y Web Storage.

```text
inchiostro/
├── index.html
├── README.md
├── css/
│   └── styles.css
├── js/
│   └── main.js
└── assets/
    ├── logo.svg
    ├── DIB02-boceto-mobile.png
    ├── DIB03-boceto-desktop.png
    └── capturas/
        ├── 01-escritorio-oscuro.png
        ├── 02-movil-oscuro.png
        ├── 03-filtro-romance.png
        ├── 04-libro-anadido.png
        ├── 05-menu-movil.png
        ├── 06-modo-claro.png
        ├── 07-idioma-ingles.png
        └── 08-api-openlibrary-prueba-previa.webp
```

La estructura mantiene separados el marcado, la presentación, la lógica y los recursos. Los archivos del proyecto se enlazan mediante rutas relativas para facilitar su publicación.

### Ejecución local

1. Abre la carpeta `inchiostro` en **Visual Studio Code**.
2. Inicia un servidor local con una extensión como **Live Server** o **Live Preview**; como alternativa, desde la raíz del proyecto ejecuta `python -m http.server 3000` si tienes Python instalado.
3. Abre `http://localhost:3000` (o la dirección indicada por la extensión).
4. Comprueba los controles y utiliza la sección **Explorar libros** con conexión a internet para consultar Open Library.

No se necesitan dependencias de npm ni proceso de compilación.

### Funcionamiento de la API

Ejemplo de endpoint utilizado por JavaScript:

```text
https://openlibrary.org/search.json?q=Carmilla&limit=6&fields=title,author_name,first_publish_year,cover_i
```

Las imágenes de portada de Open Library, cuando existen, se solicitan desde el servicio de cubiertas (`covers.openlibrary.org`). La disponibilidad y los datos de las obras dependen de la API externa.

## 6. Validaciones y comprobaciones

| Prueba | Resultado observado |
| --- | --- |
| Búsqueda por título y por autor | Filtrado dinámico sin recargar la página. |
| Búsqueda sin coincidencias | Mensaje indicando que no hay resultados. |
| Filtro por género | Tarjetas y tabla actualizadas. |
| Formulario vacío o incompleto | Validación nativa del navegador; no se registra el libro. |
| Registro de un libro | Se crea la tarjeta y la fila y se muestra confirmación. |
| Persistencia de un libro añadido | Comprobada al recargar el navegador. |
| Cambio de idioma y tema | Comprobado en las dos opciones. |
| Menú desplegable móvil | Apertura y cierre comprobados. |
| Pruebas de ancho de pantalla | Sin desbordamiento horizontal en comprobaciones de 320 y 1440 px. |
| Consulta a Open Library | Pruebas reales previas con resultados y portadas; depende de conexión externa. |

La aplicación incorpora etiquetas `label` vinculadas por `for`/`id`, descripciones alternativas para las imágenes externas y mensajes de estado con `role="status"` y `aria-live="polite"`. El navegador se encarga de parte de la validación de los campos obligatorios.

## 7. Control de versiones y despliegue

El proyecto se desarrolla localmente con **Git**. Cada fase importante se registra con commits descriptivos (estructura, HTML, estilos, lógica, integración de la API, etc.). El historial deberá subirse al repositorio público de GitHub, manteniendo los **6 a 8 commits progresivos** solicitados por el Endterm.

**Antes de entregar:**

- [ ] Confirmar que el repositorio de GitHub es público y contiene el historial de commits.
- [ ] Conectar el repositorio con Vercel y comprobar que la web está operativa en una URL pública.
- [ ] Sustituir los dos enlaces «PENDIENTE» de este README y de DIB01 por las direcciones reales.
- [ ] Comprobar la API, el formulario, el menú, ambos temas y ambos idiomas en la versión desplegada.
- [ ] Comprobar que los bocetos y las capturas se ven correctamente en GitHub.

La publicación en Vercel deberá mantenerse vinculada a GitHub para que los cambios posteriores del repositorio puedan desplegarse automáticamente.

## 8. Declaración transparente de uso de Inteligencia Artificial

Para realizar este proyecto se han consultado y utilizado herramientas de apoyo, que se indican de forma expresa:

- **ChatGPT (OpenAI):** apoyo en la planificación del proyecto, propuestas de estructura y diseño, generación y revisión de fragmentos de código HTML/CSS/JavaScript, explicación y depuración de funcionalidades (formulario, filtros, idiomas, temas y Open Library), ajustes visuales y preparación de esta documentación y sus capturas.
- **Figma y sus funciones de asistencia al diseño:** creación y refinamiento de alternativas de los bocetos de interfaz móvil y escritorio a partir de un planteamiento visual previo, incluyendo revisión de distribución, tipografías, espaciado y colores.

El proyecto se ha trabajado y revisado de manera iterativa, comprobando la interfaz desde el navegador y realizando pruebas con los distintos controles. La utilización de estas herramientas se declara porque forman parte del proceso real de desarrollo y aprendizaje.

## 9. Límites y posibles mejoras

Inchiostro es un proyecto académico de frontend. Los libros añadidos se guardan en el almacenamiento local del navegador, no en una base de datos remota. La API ofrece resultados de consulta, pero no importa automáticamente los títulos al catálogo personal. Como ampliaciones futuras se podrían incorporar edición y eliminación de libros, personalización de portadas y sincronización entre dispositivos.

---

*Inchiostro — Biblioteca digital. Proyecto académico de Lenguajes de Marcas y Sistemas de Gestión de Información.*
