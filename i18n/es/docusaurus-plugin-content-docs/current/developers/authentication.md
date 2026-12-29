---
id: authentication
title: "Claves de API de ClearHire: seis grupos de permisos y regla de diez minutos"
description: "Las claves de acceso de ClearHire tienen seis grupos de permisos. Solo se vuelven a mostrar durante diez minutos tras iniciar sesión de nuevo y caducan en un año si permiten escribir."
slug: /developers/authentication
sidebar_label: Claves de acceso
keywords: [clave de acceso clearhire, autenticación api clearhire, oauth clearhire, permisos api, límites api]
last_update:
  date: 2026-12-29
  author: El equipo de ClearHire
---

# Claves de acceso e inicio de sesión de aplicaciones

Una clave de acceso es un secreto largo que su programa envía en cada solicitud como `Authorization: Bearer <key>`. Usted la crea en **Ajustes → Otras aplicaciones**, elige a qué puede acceder y cuándo caduca, y puede revocarla cuando quiera. Una aplicación que se conecta en su nombre utiliza OAuth, por lo que no tiene que entregarle una clave.

## ¿Cómo se crea una clave?

1. Abra **Ajustes → Otras aplicaciones** y pulse **Crear una clave**.
2. Póngale un nombre que reconozca dentro de tres meses. *Hoja semanal* dice más que *clave 2*.
3. Marque los permisos que necesita y elija cuándo dejará de funcionar.
4. La clave se muestra una vez, con un botón para copiarla. Guárdela en un lugar seguro antes de cerrar el panel.

Después, la lista muestra el nombre de cada clave, sus permisos, los primeros caracteres, cuándo se creó y cuándo se utilizó por última vez. Nunca muestra la clave completa. ClearHire le envía un correo cada vez que se crea una, para que pueda detectar una que no haya generado usted.

### ¿Cuánto dura una clave?

Puede elegir **30 días, 90 días o un año**. Una clave de solo lectura también puede configurarse como **Nunca**. En cuanto marca un permiso que pueda cambiar datos, esa opción desaparece y la clave dura un año. Después de su fecha de caducidad, todas las solicitudes realizadas con ella reciben `401`.

### ¿Cómo se sustituye o revoca una clave?

- **Sustituir** crea una clave nueva. La anterior sigue funcionando 24 horas para que pueda actualizar su programa; después se revoca. Hasta entonces, ambas aparecen en la lista.
- **Revocar** detiene la clave de inmediato. La siguiente solicitud realizada con ella recibe `401`.

Al eliminar su cuenta de ClearHire también se revocan todas sus claves, aplicaciones conectadas, webhooks y calendarios.

## ¿Se puede volver a ver una clave? {#can-you-see-a-key-again}

Sí, durante los **diez minutos posteriores a un nuevo inicio de sesión**. La misma regla protege el [secreto de firma de un webhook](./webhooks.md) y la [dirección de un calendario](./calendar-feed.md).

| Cuándo | Qué sucede |
|---|---|
| Inició sesión hace menos de diez minutos. | Se muestra la clave y vuelve a ocultarse al cabo de un minuto o al salir del campo. |
| Inició sesión hace más tiempo. | ClearHire se lo indica y ofrece volver a entrar con Google; después lo devuelve a la misma fila. |
| Tiene activada la verificación en dos pasos. | También debe introducir un código de su aplicación de autenticación, incluso dentro de los diez minutos. |

Permanecer conectado durante semanas es cómodo, pero también se parece a un portátil olvidado abierto en una oficina compartida. Volver a iniciar sesión ayuda a demostrar que quien pide la clave es usted. La clave nunca se envía por correo. Incluso en un navegador marcado como *Recordar este navegador durante 30 días* se le pide el código antes de mostrarla.

## ¿Qué significan los permisos?

ClearHire divide su cuenta en los mismos seis grupos que la página de autorización. Cada uno tiene sus propios permisos:

| Grupo | Incluye | Permisos |
|---|---|---|
| `applications` | Candidaturas, historial de etapas, enlaces y nombres de adjuntos; entrevistas; recordatorios; empresas que sigue. | `:read` `:write` `:delete` |
| `contacts` | Personas asociadas a una candidatura, sus notas sobre ellas y mensajes guardados. | `:read` `:write` `:delete` |
| `resumes` | Currículums y cartas de presentación. | `:read` `:write`; sin permiso de eliminación. |
| `cv` | Perfil, puestos, formación, proyectos, habilidades, idiomas, certificaciones y premios. | `:read` `:write` `:delete` |
| `alerts` | Alertas de empleo. | `:read` `:write` `:delete` |
| `calendar` | Entrevistas y recordatorios abiertos en una lista, franjas semanales disponibles para entrevistas y días que excluya de ellas. | `:read` `:write` `:delete` |

Por ejemplo, `applications:write` permite a un programa cambiar una etapa y `cv:read` leer su CV. Si pertenece a una empresa en ClearHire, se ofrecen dos permisos más, ambos de solo lectura: `company_jobs:read` para las ofertas de su empresa y `company_applications:read` para las candidaturas recibidas. No existe un permiso para publicar ofertas, mover postulantes, editar empresas ni confirmar registros laborales. El permiso de cada ruta está en el [archivo OpenAPI](./api.md#where-is-the-full-reference).

**Escritura incluye lectura. Eliminación nunca está incluida por defecto.** Un permiso de escritura permite a la clave leer los datos que cambia. Para eliminar necesita marcar el permiso aparte; comienza desmarcado. Los permisos de una clave nunca aumentan después de crearla. Si necesita más, cree una nueva y revoque la anterior.

## ¿Cómo se conecta una aplicación sin clave?

Mediante OAuth 2.1, el mismo acceso que utilizan los asistentes de IA. La aplicación lo envía a la página de autorización de ClearHire. Allí verá su nombre, la dirección a la que lo devolverá, la cuenta que se conectará y los seis grupos de la tabla anterior en tres columnas: qué puede ver, cambiar y eliminar. La eliminación nunca se marca por usted. **Aprobar** y **Denegar** están uno junto al otro. La página dura diez minutos y, si está activada la verificación en dos pasos, se le pide un código antes de aprobar.

La aplicación aparece después en Ajustes → Otras aplicaciones, donde puede revocarla. La revocación detiene su acceso en la siguiente solicitud, no cuando hubiera caducado su sesión. Consulte la [página de asistentes de IA](./mcp.md#what-does-the-consent-page-ask) para saber más sobre la autorización.

## ¿Cuáles son los límites de frecuencia? {#what-are-the-rate-limits}

Cada clave y aplicación conectada puede enviar **120 solicitudes por minuto**. Además, su cuenta tiene un total diario determinado por el plan y compartido entre todas las claves y aplicaciones. Crear más claves no lo aumenta. Su plan también fija cuántas claves, aplicaciones conectadas, direcciones de webhook y calendarios puede mantener a la vez. Ajustes → Otras aplicaciones muestra cada límite junto al uso actual; los planes figuran en la [página de precios](https://clearhire.aoneahsan.com/pricing).

| Cabecera | Significado |
|---|---|
| `RateLimit-Limit` | Solicitudes permitidas en el periodo actual. |
| `RateLimit-Remaining` | Solicitudes restantes. |
| `RateLimit-Reset` | Segundos hasta que empieza el siguiente periodo. |

Si supera un límite, la API responde `429` e incluye la cabecera `Retry-After`. Espere los segundos indicados antes de reintentar.

## ¿Qué aspecto tiene un error? {#what-does-an-error-look-like}

Todos los errores, en todas las rutas, tienen esta estructura:

```json
{
  "error": {
    "code": "reauth_required",
    "message": "Sign in again to see this key.",
    "details": { "max_age_seconds": 600 },
    "correlation_id": "…"
  }
}
```

En un programa, use `code`; `message` está escrito para las personas y puede cambiar. Si nos escribe sobre una solicitud fallida, indique el `correlation_id`: nos permite encontrar esa solicitud concreta y ninguna otra.

| Estado | Significado habitual |
|---|---|
| `401` | Falta la clave, es incorrecta, está revocada o ha caducado. |
| `403` | La clave no tiene un permiso necesario —indicado en `details`— o se requiere un inicio de sesión reciente. |
| `404` | No existe un registro con ese identificador en su cuenta; también cubre los que pertenecen a otra persona. |
| `429` | Se alcanzó un límite de frecuencia; consulte `Retry-After`. |

Todos los códigos están enumerados en el [archivo OpenAPI](./api.md#where-is-the-full-reference).

> Creado y mantenido por [el equipo de ClearHire](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
