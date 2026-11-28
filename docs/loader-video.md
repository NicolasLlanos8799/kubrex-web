# Loader con video real

Hoy el loader dibuja una pistola pintando una chapa (canvas). La idea es reemplazarlo por un video real de la aplicación.

1. Generar el clip con Veo (imagen a video) a partir de una foto del aplicador en un taller oscuro, 16:9, 1080p, sin texto ni logos.
2. Recortar a 4 o 5 segundos, blanco y negro de alto contraste, con grano y viñeta. Exportar MP4 (H.264) sin audio, de menos de 3 MB, y una versión vertical 9:16.
3. El video corre de fondo a pantalla completa y el logo real (`assets/wordmark.png`) aparece al final, con el contador y la persiana de salida. Si el video no carga, se usa el loader actual.
