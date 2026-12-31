# CRM de Kubrex

Vive dentro de la web, en `/crm`, con el mismo ingreso de la web (Google o email y contraseña) y la misma base Neon.

| Archivo | Qué es |
|---|---|
| `crm/index.html` | Las pantallas. |
| `public/crm/backend.js` | Conecta las pantallas con la API. |
| `app/api/crm/` | API de datos y archivos. |
| `lib/crm.js` | Permisos: quién lee y cambia cada cosa. |

## Puesta en marcha (una sola vez)

1. Crear las tablas: `DATABASE_URL=... npm run db:setup` (no borra nada).
2. Crear la credencial de Google (gratis) en [console.cloud.google.com](https://console.cloud.google.com):
   - APIs y servicios › Pantalla de consentimiento de OAuth: tipo **Externo**, y **publicar** la app (si queda en "prueba", sólo entran los usuarios que cargues ahí).
   - Credenciales › Crear credenciales › ID de cliente de OAuth › **Aplicación web**.
   - URI de redireccionamiento autorizado: `https://tu-web/api/auth/google/callback` (la dirección exacta, una por cada dominio).
   - Copiar el ID y el secreto a las variables `GOOGLE_CLIENT_ID` y `GOOGLE_CLIENT_SECRET` en el hosting.
   Sin esas dos variables, el botón de Google no aparece.
   Después publicar la web.
3. Si todavía no hay administrador: `DATABASE_URL=... SITE_URL=https://tu-web npm run admin:invite -- "Nombre" email@dominio.com`
4. Importar franquicias y obra: `DATABASE_URL=... npm run crm:import -- ruta/datos-iniciales.json email@dominio.com`
   (`datos-iniciales.json` no se guarda en el repositorio porque tiene datos reales).

## Altas y bajas

- **Alta:** Equipo › Agregar persona (con su email de Google). Entra con "Entrar con Google"; el botón "Mensaje de invitación" arma el texto para mandarle.
- **Baja:** marcarla inactiva en Equipo. Pierde el acceso en el momento.

## Emails automáticos

Al dar de alta a alguien en Equipo se le manda la invitación por email. Sale de la cuenta de Google donde se publique el script; no usa contraseñas ni Google Cloud.

1. Entrar a [script.google.com](https://script.google.com/) con la cuenta remitente, crear un proyecto y pegar `scripts/apps-script/correo.gs`.
2. En **Configuración del proyecto › Propiedades de la secuencia de comandos**, crear `MAIL_SECRET` con una clave larga inventada.
3. En el editor, ejecutar la función `probar` y aceptar los permisos: llega un email de prueba.
4. **Implementar › Nueva implementación › Aplicación web**, ejecutar como **Yo** y acceso **Cualquier usuario**. Copiar la URL que termina en `/exec`.
5. En Vercel, cargar `GAS_URL` (esa URL) y `GAS_SECRET` (la misma clave) y volver a publicar.

Sin esas dos variables no se envía nada y queda el mensaje para copiar o mandar por WhatsApp. Una cuenta de Gmail común tiene un límite diario de envíos.

## Permisos

Son los del CRM original.

| Quién | Lee | Cambia |
|---|---|---|
| Administrador | Todo | Todo |
| Resto del equipo (vendedor, franquicia, cuadrilla) | Todo; de las invitaciones, sólo la suya | Obras, arquitectos, franquicias, tareas y su propia ficha |

Qué muestra la pantalla a cada función lo decide `crm/index.html`.

## Límites

- Fotos: se achican al subir. PDF y GIF: hasta 4 MB. Se guardan en la base Neon.
- Los cambios de otras personas aparecen en unos 15 segundos.
- No hay recuperación de contraseña por email: quien entra con Google no la necesita.
