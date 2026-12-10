---
id: index
title: "ClearHire para desarrolladores: su búsqueda en sus propias herramientas"
description: "Lleve su búsqueda de ClearHire a un programa, un asistente de IA, su servidor o una aplicación de calendario. Usted habilita cada acceso y ninguno puede confirmar registros laborales."
slug: /developers
sidebar_label: Descripción general
keywords: [api clearhire, mcp clearhire, webhooks clearhire, calendario clearhire, api búsqueda de empleo]
last_update:
  date: 2026-12-04
  author: El equipo de ClearHire
---

# ClearHire para desarrolladores

Una búsqueda de empleo genera muchos registros pequeños: la candidatura que envió el lunes, la entrevista de segunda ronda del jueves, el recordatorio de escribir al reclutador si nadie responde. ClearHire los reúne en un tablero. Esta sección le ayuda a usarlos también en otros lugares: una hoja de cálculo con todas sus candidaturas y etapas, sus entrevistas en el calendario del teléfono o un asistente que pueda responder *«¿Qué candidaturas llevan dos semanas sin novedades?»* sin que usted abra el tablero.

Cada vía de acceso la abre usted desde **Ajustes → Otras aplicaciones**, y desde allí mismo puede cerrarla.

## ¿Cuál necesita?

| Quiere | Utilice | Le permite | Empiece aquí |
|---|---|---|---|
| Leer o cambiar candidaturas, entrevistas y recordatorios desde su propio programa. | Una clave de acceso y la API. | Lo que permitan los permisos de la clave. | [Claves de acceso](./authentication.md) y después [la API](./api.md). |
| Preguntar a Claude, ChatGPT, Claude Code o Cursor sobre su búsqueda. | El servidor MCP. | Lo que apruebe en la página de autorización. | [Asistentes de IA](./mcp.md). |
| Avisar a su servidor en cuanto cambie una etapa. | Webhooks. | Recibir eventos, nada más. | [Webhooks](./webhooks.md). |
| Ver entrevistas y recordatorios en Google Calendar, Apple Calendar u Outlook. | Un calendario. | Leer esos dos tipos de datos, nada más. | [Calendario](./calendar-feed.md). |

## ¿Cómo sería una semana real?

Con una dirección de webhook, un calendario y un asistente conectado, la semana podría transcurrir así:

- **Lunes.** Encuentra un puesto en otro sitio y lo registra en ClearHire. Su servidor recibe `application.created` con `source` igual a `external`.
- **Miércoles.** Una empresa a la que se postuló desde ClearHire cambia su candidatura a `screening`. El cambio lo hizo la empresa dentro de ClearHire, pero su servidor recibe `application.stage_changed` porque la candidatura es suya.
- **Jueves.** La misma empresa programa una entrevista. No llega nada a su calendario ni a su servidor hasta que usted la acepta; entonces se añade a su [calendario](./calendar-feed.md).
- **Viernes.** Pregunta a su asistente qué candidaturas llevan dos semanas sin respuesta. El asistente lee las etapas y fechas a las que usted le dio acceso.

Todos los valores de `stage` y las cinco fases del tablero están enumerados en [webhooks](./webhooks.md).

## ¿A qué puede acceder?

**A su propia cuenta:** candidaturas, entrevistas, recordatorios, contactos, currículums, alertas de empleo, CV y perfil. Algunas acciones siempre permanecen dentro de la aplicación, sea cual sea el permiso que conceda; [la página de MCP las enumera](./mcp.md#what-can-an-assistant-do-in-your-clearhire-account).

**A su empresa, en modo de solo lectura.** Si administra una empresa en ClearHire o es miembro de ella, una clave o un asistente puede leer sus ofertas y las candidaturas recibidas. Ninguna herramienta externa publica una oferta, cambia la etapa de un postulante ni modifica la empresa. Esas acciones las realiza una persona dentro de ClearHire.

**Nunca** puede acceder a la cuenta de otra persona ni confirmar un registro laboral. La verificación la responde una persona identificada de la empresa, dentro de ClearHire. Ninguna clave puede hacerlo en su nombre.

## ¿Qué reglas se mantienen en todos los casos?

- **Una cuenta nueva no tiene ningún acceso abierto.** No existe una clave, conexión, webhook ni calendario hasta que usted lo cree.
- **Eliminar requiere un permiso explícito.** El permiso de escritura no incluye eliminación. Esta tiene su propia casilla, desactivada hasta que usted la marque. Un asistente no puede eliminar nada hasta que lo confirme dentro de ClearHire.
- **Puede ver todas las vías de acceso.** Ajustes → Otras aplicaciones enumera las claves, aplicaciones conectadas, webhooks y calendarios, con su última fecha de uso.
- **Cada solicitud se procesa como si la hiciera usted**, según las mismas reglas que determinan lo que puede ver en la aplicación.

La [verificación en dos pasos](./two-step-sign-in.md) protege todo esto: si está activada, para volver a mostrar una clave o aprobar una conexión nueva se le pide un código. Los cambios de estas funciones se registran en el [historial para desarrolladores](./changelog.md).

> Creado y mantenido por [el equipo de ClearHire](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
