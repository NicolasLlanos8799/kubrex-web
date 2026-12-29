# CRM de Kubrex

Vive dentro de la web, en `/crm`, con el mismo ingreso (email y contraseña) y la misma base Neon.

| Archivo | Qué es |
|---|---|
| `crm/index.html` | Las pantallas. |
| `public/crm/backend.js` | Conecta las pantallas con la API. |
| `app/api/crm/` | API de datos, archivos e invitaciones. |
| `lib/crm.js` | Permisos: quién ve y cambia cada cosa. |

## Puesta en marcha (una sola vez)

1. Crear las tablas: `DATABASE_URL=... npm run db:setup` (no borra nada).
2. Publicar la web.
3. Si todavía no hay administrador: `DATABASE_URL=... SITE_URL=https://tu-web npm run admin:invite -- "Nombre" email@dominio.com`
4. Importar franquicias y obra: `DATABASE_URL=... npm run crm:import -- ruta/datos-iniciales.json email@dominio.com`
   (`datos-iniciales.json` no se guarda en el repositorio porque tiene datos reales).

## Altas y bajas

- **Alta:** Equipo › Agregar persona › Mensaje de invitación. La persona crea su contraseña con ese link (7 días, un solo uso).
- **Baja:** marcarla inactiva en Equipo. Pierde el acceso en el momento.

## Qué ve cada función

| Función | Ve | Cambia |
|---|---|---|
| Administrador | Todo | Todo |
| Vendedor / Franquicia | Sus obras y arquitectos, sus comisiones y pagos, sus tareas | Sus obras, arquitectos y tareas |
| Cuadrilla | Sus tareas y las de su sede; de esas obras, sin montos | Sus tareas; dar por terminada la obra |

## Límites

- Fotos: se achican al subir. PDF y GIF: hasta 4 MB. Se guardan en la base Neon.
- Los cambios de otras personas aparecen en unos 15 segundos.
- No hay recuperación de contraseña por email.
