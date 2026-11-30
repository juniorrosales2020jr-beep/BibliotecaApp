# BibliotecaApp

Aplicación móvil Android con NativeScript 9.1, Angular 22, TypeScript 6 y NgRx Store 22.0.1. Proyecto del módulo 3: HTTP, persistencia y Redux.

## Repositorio del servidor

[BookAPI — Node.js y Express](https://github.com/juniorrosales2020jr-beep/BookAPI). El servidor debe ejecutarse junto con Ngrok; GitHub aloja el código, no el servicio HTTP.

## Instalación en Windows (CMD)

1. En el proyecto independiente BookAPI, ejecuta `npm ci` y `npm start`.
2. En otra consola ejecuta `ngrok http 3000`. Comprueba la URL HTTPS y actualiza `src/app/config/api.config.ts` si cambia.
3. En BibliotecaApp ejecuta `npm ci` y `npx tsc --noEmit`.
4. Inicia el emulador Android, comprueba `adb devices` y ejecuta `ns run android`.
5. Mantén BookAPI y Ngrok activos mientras consultas el catálogo.

## Funcionalidades y arquitectura

- BookAPI: Express, GET /libros?q=texto y GET /libros/:id. Filtrado por título, autor y categoría.
- Explorar y Buscar: catálogo HTTP mediante LibrosService, sin solicitudes directas desde los componentes.
- Configuración y perfil: nombre persistente mediante ApplicationSettings.
- Favoritos: SQLite nativo Android, tabla favoritos con ID y datos JSON. Permite guardar, listar y eliminar.
- Inicio: NgRx Store, acciones leerAhora y quitarLectura, reducer inmutable y selector seleccionarLecturas. La lista se mantiene en memoria durante la sesión; no incluye lector de textos completos.
- Recursos Android: icono de libro y pantalla de arranque índigo.

## Verificación y limitaciones

La versión funcional anterior a los acabados finales fue comprobada por el usuario en el emulador: catálogo, búsqueda, guardado y listado de favoritos, Leer ahora, Inicio, edición de nombre y persistencia de favoritos y nombre tras reinicio. El usuario confirmó posteriormente la ejecución de los acabados finales en Android. No se ha probado iOS; SQLite depende de Android. No se requieren Effects para las acciones síncronas.

La instalación anterior reportó 26 vulnerabilidades (14 moderadas, 9 altas, 3 críticas). Ejecutar `npm audit` y `npm audit --omit=dev` para revisar el estado actual; no aplicar arreglos forzados sin evaluar compatibilidad. La auditoría de producción posterior (`npm audit --omit=dev`) reportó 8 vulnerabilidades: 7 moderadas y 1 alta. Se conservan las versiones actuales para evitar incompatibilidades; las vulnerabilidades siguen pendientes de corrección. No se recomienda distribuir esta versión en producción sin una revisión y actualización controlada. No se han actualizado dependencias en esta revisión. No publicar credenciales ni claves de firma.
