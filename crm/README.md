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

Al dar de alta a alguien en Equipo se le manda la invitación por email, desde la cuenta de Gmail que un administrador conecta con el botón **Conectar Gmail** (en Equipo). Sólo se pide permiso para enviar.

Configuración, una sola vez, en el proyecto de Google Cloud donde está `GOOGLE_CLIENT_ID`:

1. **APIs y servicios › Biblioteca:** habilitar **Gmail API**.
2. **Google Auth Platform › Acceso a los datos:** agregar el permiso `https://www.googleapis.com/auth/gmail.send`.
3. **Clientes › (el cliente web) › URI de redireccionamiento autorizados:** agregar `https://TU-WEB/api/crm/gmail/callback`.
4. **Público:** dejar la app **En producción** (en modo de prueba la conexión vence a los 7 días).

Mientras la app no esté verificada por Google, al conectar aparece un aviso: **Configuración avanzada › Ir a…** para continuar. Sin cuenta conectada no se envía nada y queda el mensaje para copiar o mandar por WhatsApp.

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
