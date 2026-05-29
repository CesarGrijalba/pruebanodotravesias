# Cambios realizados en Nodo Travesías

## 1. Tema automático por hora de Colombia
- Se agregó detección de hora con `America/Bogota`.
- Tema claro: 6:00 a.m. a 5:59 p.m.
- Tema nocturno: 6:00 p.m. a 5:59 a.m.
- El tema se sincroniza cada minuto.

## 2. Selector de temas retirado de la interfaz principal
- Se eliminó el botón flotante que decía “CLARO”.
- En la pestaña **Ajustes** ahora aparece una tarjeta informativa de “Tema automático”.

## 3. Barra superior retirada
- Ya no se renderiza la franja de estado con “43 vecinos conectados / señal fuerte”.
- Ya no se renderiza la barra de noticias “EN VIVO”.

## 4. PWA instalable
- Se agregó `manifest.webmanifest`.
- Se agregó `sw.js` para caché básica y soporte offline.
- Se agregaron iconos en `public/icons/`.
- Se añadieron metadatos para Android e iOS en `index.html`.

## Cómo probar
1. Ejecutar: `npm start`.
2. Abrir la app en el navegador.
3. En Chrome/Edge, abrir DevTools > Application > Manifest y Service Workers.
4. Para instalar en Android, abrir desde HTTPS y usar “Agregar a pantalla de inicio”.
5. Para iPhone, abrir en Safari y usar Compartir > “Añadir a pantalla de inicio”.

## 5. Instalación desde Ajustes
- Se agregó una tarjeta “Instalar aplicación” en **Ajustes**.
- En Android muestra el botón `Instalar ahora` cuando el navegador permite el evento de instalación.
- En iPhone muestra la ruta manual: Safari > Compartir > Añadir a pantalla de inicio.

## Actualización: tema principal Travesías

- Se añadió el tema **Travesías** como paleta principal de la aplicación.
- La paleta usa únicamente verde institucional y morado/azulado como acento, evitando el rojo para reducir la carga visual.
- En modo automático, el tema de día pasa a ser **Travesías** y en la noche se conserva **Tinta/Oscuro**.
- En modo manual, el usuario puede elegir **Travesías**, Claro, Kraft o Tinta/Oscuro.
- Se actualizó el color de tema del manifest y la versión de caché del Service Worker.
