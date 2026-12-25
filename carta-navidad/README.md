# Carta navideña para mi bolita ❤️

Una pequeña página romántica e interactiva hecha con HTML, CSS y JavaScript. No necesita frameworks ni instalación.

## Personalizar los regalos

Abre `js/script.js` y modifica el arreglo `gifts`:

```js
const gifts = [
  { name: "El regalo que elegiste", image: "img/regalo1.jpg" },
  { name: "Segundo regalo", image: "img/regalo2.jpg" },
  { name: "Tercer regalo", image: "img/regalo3.jpg" },
  { name: "Cuarto regalo", image: "img/regalo4.jpg" }
];
```

Coloca tus cuatro fotos dentro de la carpeta `img` y cambia también las imágenes de las tarjetas en `index.html` (los `src="img/regaloX.svg"`). Puedes reemplazar los SVG por `.jpg`, `.png` o `.webp`.

**Consejo:** usa imágenes cuadradas o casi cuadradas para que se vean bien en las tarjetas.

## Agregar música

Por derechos de autor, el proyecto no incluye una canción comercial. Coloca un archivo MP3 que tengas permiso de usar en `audio/` y llámalo `musica.mp3`.

La música se activa con el botón de la esquina superior derecha. Los navegadores suelen bloquear la reproducción automática hasta que la persona toca un botón, por eso se inicia manualmente.

## Probar en tu computadora

Abre `index.html` en tu navegador. También puedes usar la extensión Live Server de VS Code.

## Publicar gratis con GitHub Pages

1. Crea un repositorio en GitHub, por ejemplo `carta-navidad`.
2. Sube **todo el contenido** de esta carpeta, incluyendo `index.html`, `css`, `js`, `img` y `audio`.
3. En GitHub entra a **Settings → Pages**.
4. En **Build and deployment**, elige **Deploy from a branch**.
5. Selecciona la rama `main` y la carpeta `/ (root)`. Guarda.
6. Espera a que GitHub Pages publique la página. El enlace tendrá esta forma:
   `https://TU-USUARIO.github.io/carta-navidad/`

Si el repositorio se llama distinto, el final del enlace también cambia.

## Comportamiento

- Al tocar una tarjeta una vez, queda seleccionada; al tocarla otra vez, se revela.
- El botón de sorteo anima las cuatro tarjetas y selecciona una al azar.
- El botón de música permite reproducir o pausar el MP3.
