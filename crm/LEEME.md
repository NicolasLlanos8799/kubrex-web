# Kubrex CRM en tu propia web

Este paquete contiene el CRM completo, listo para que funcione fuera de Claude.

- **Login:** se entra con la cuenta de Google de cada persona.
- **Datos:** se guardan en Firebase, el servicio de Google para apps.
- **Fotos y comprobantes:** también quedan en Firebase.

Lo recomendable es que el CRM viva en una subdirección, por ejemplo **crm.kubrex.com.ar**. En tu web principal ponés un botón "Acceso equipo" que lleve ahí.

No conviene pegarlo dentro de una página de Squarespace o WordPress, porque necesita su propia base de datos.

## Qué hay en la carpeta

| Archivo | Para qué sirve |
|---|---|
| `index.html` | El CRM, igual al que usás en Claude. |
| `kubrex-backend.js` | Lo conecta con Firebase. No se toca. |
| `firebase-config.js` | **Lo único que tenés que completar.** |
| `firestore.rules` | Seguridad de la base de datos. Hay que poner los emails de los administradores. |
| `storage.rules` | Seguridad de las fotos. Solo se aceptan imágenes y PDF de hasta 15 MB. |
| `firebase.json` | Configuración para subirlo. |
| `datos-iniciales.json` | Tus franquicias y la obra cargada hasta hoy. Se importan solas la primera vez que entra un administrador. |
| `manifest.json` e íconos | Permiten instalarlo en el celular como una app. |

## Paso a paso (unos 30 minutos, una sola vez)

### 1. Crear el proyecto en Firebase
1. Entrá a **console.firebase.google.com** con tu cuenta de Google y tocá **Crear proyecto**. Ponele de nombre "kubrex-crm".
2. Pasalo al plan **Blaze** (pago por uso). Google lo exige para guardar fotos.
   - Te pide una tarjeta, pero con el uso de un equipo chico normalmente queda dentro de la parte gratis.
   - Por las dudas, poné una **alerta de presupuesto** de USD 5 en Facturación.

### 2. Activar lo que usa el CRM
1. **Authentication › Comenzar › Google › Habilitar.**
2. **Firestore Database › Crear base de datos.** Elegí la ubicación `southamerica-east1` (San Pablo) y el modo **producción**.
3. **Storage › Comenzar.** Usá la misma ubicación.

Las reglas de Storage consultan la lista del equipo en la base de datos. La primera vez que hagas `firebase deploy`, Firebase te va a preguntar si le das ese permiso: respondé que **sí**. Si publicás las reglas desde la consola, aceptá el aviso de permisos que aparece.

### 3. Completar la configuración
1. En **⚙ Configuración del proyecto › Tus apps**, tocá el ícono **</>** (app web) y registrala.
2. Te va a mostrar un bloque `firebaseConfig`. Copiá esos datos en `firebase-config.js`.
3. En el mismo archivo poné los **emails de Google de los 3 administradores** y la dirección final del CRM.
4. Abrí `firestore.rules` y poné **esos mismos 3 emails**, en minúscula.

### 4. Subirlo
La forma más simple es **Firebase Hosting**. En una computadora con Node.js instalado:

Antes de subir, copiá tu `datos-iniciales.json` dentro de la carpeta `crm` (no se guarda en el repositorio porque tiene datos reales).

```
npm install -g firebase-tools
firebase login
cd crm
firebase use --add        (elegí kubrex-crm)
firebase deploy
```

Esto sube la página y las reglas de seguridad. Te da una dirección del tipo `kubrex-crm.web.app`.

### 5. Usar tu dominio
1. En **Hosting › Agregar dominio personalizado**, escribí `crm.kubrex.com.ar`.
2. Firebase te da 1 o 2 registros DNS. Cargalos donde tenés el dominio: el panel de Squarespace o donde esté tu dominio ".com.ar".
3. Después, en **Authentication › Configuración › Dominios autorizados**, agregá `crm.kubrex.com.ar`.

> Si tu web nueva está en otro hosting (Hostinger, cPanel, etc.), igual podés subir los archivos ahí: copialos a una carpeta o subdominio. En ese caso las reglas se publican por separado. Desde la consola de Firebase, abrí **Firestore › Reglas** y pegá el contenido de `firestore.rules`. Hacé lo mismo en **Storage › Reglas** con `storage.rules`. Agregá también ese dominio en "Dominios autorizados".

### 6. Primera entrada
1. Entrá vos con tu Google. El CRM importa tus franquicias y la obra cargada hasta hoy.
2. Después **borrá `datos-iniciales.json`** del sitio y volvé a subirlo.

## Cómo se da de alta a la gente
- Andá a **Equipo › Agregar persona** y cargá nombre, **email de Google**, función (vendedor o cuadrilla) y sede.
- Mandale el link por WhatsApp con el botón del CRM.
- Esa persona entra con "Entrar con Google" y ya ve lo que le corresponde. No hay que compartir nada en otro lado.
- Si alguien entra con un email que no cargaste, ve un aviso y no accede a nada.
- Para cortarle el acceso a alguien, marcalo **inactivo** en Equipo.
- Los **administradores** no se eligen en el CRM. Son los emails que pusiste en `firebase-config.js` y en `firestore.rules`. Para agregar uno, editás esos dos archivos y volvés a subir.

## Instalarlo en el celular
- **iPhone:** abrí el link en Safari › Compartir › **Agregar a pantalla de inicio**.
- **Android:** abrí el link en Chrome › menú › **Instalar app**.

## Lo que no se pasa
- Las fotos y comprobantes que se subieron en la versión de Claude se quedan allá. Por ahora no hay ninguno cargado.
- Los usuarios de Claude tampoco se pasan. Cada persona se da de alta de nuevo con su email de Google.
