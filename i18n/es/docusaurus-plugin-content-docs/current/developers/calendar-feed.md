---
id: calendar-feed
title: "Calendario de ClearHire: entrevistas y recordatorios en ICS"
description: "Suscríbase a entrevistas, recordatorios o ambos desde Google Calendar, Apple Calendar u Outlook. Cada entrevista muestra su etiqueta y el nombre de la empresa."
slug: /developers/calendar-feed
sidebar_label: Calendario
keywords: [calendario clearhire, suscripción entrevistas, calendario ics, google calendar]
last_update:
  date: 2026-12-04
  author: El equipo de ClearHire
---

# Calendario de ClearHire

El calendario de ClearHire es una dirección privada `.ics` que muestra sus entrevistas, recordatorios o ambos en el calendario que ya utiliza, junto a las citas de trabajo y personales. Cree uno en **Ajustes → Otras aplicaciones**, copie la dirección y suscríbase desde Google Calendar, Apple Calendar, Outlook o cualquier aplicación que admita suscripciones `.ics`. Es de solo lectura: la aplicación de calendario muestra los datos de ClearHire, pero no puede cambiarlos.

## ¿Cómo se suscribe?

1. En ClearHire, abra **Ajustes → Otras aplicaciones** y pulse **Crear un calendario**.
2. En *Qué incluir*, elija entrevistas, recordatorios o ambos.
3. Copie la dirección que aparece.
4. En su aplicación de calendario, añada un calendario desde una URL. Google Calendar llama a la opción *Desde URL* y Apple Calendar, *Nueva suscripción de calendario*. Pegue la dirección.

La aplicación de calendario, no ClearHire, determina cada cuánto consulta la dirección. Algunas lo hacen cada pocos minutos y Google Calendar puede tardar horas. Por tanto, si cambia la fecha de una entrevista en ClearHire, el cambio puede tardar en aparecer allí.

## ¿Qué aspecto tiene un evento?

**Una entrevista** aparece con la etiqueta que usted le asignó en ClearHire, a la hora indicada y con la duración que registró. La descripción contiene el nombre de la empresa. La segunda ronda que haya anotado será otro evento: un proceso largo se verá en las fechas en que ocurrieron sus entrevistas.

**Un recordatorio** aparece con su propia etiqueta a la hora prevista. Puede estar asociado a una entrevista o ser independiente, por ejemplo, *escribirles el jueves*.

Hay dos tipos de datos que nunca aparecen. Una entrevista programada por una empresa en ClearHire queda fuera del calendario hasta que usted la acepte, igual que ocurre en la API. Tampoco se incluyen candidaturas, contactos, currículums, mensajes ni datos de la empresa. Para consultar las etapas, utilice la [API](./api.md) o los [webhooks](./webhooks.md).

Cada respuesta incluye un `ETag`. Si la aplicación de calendario lo devuelve en `If-None-Match` y nada cambió, recibe `304 Not Modified`. Así las consultas frecuentes consumen pocos recursos en ambos lados.

## ¿La dirección es secreta?

Sí. Una aplicación de calendario no puede enviar una clave de acceso. Por eso la credencial forma parte de la dirección y cualquiera que la tenga puede leer su contenido. El calendario expone lo mínimo:

- Solo permite leer entrevistas y recordatorios, nada más.
- No es una clave de acceso y no funciona en la [API](./api.md).
- Solo puede volver a mostrar la dirección según la misma [regla de diez minutos](./authentication.md#can-you-see-a-key-again) que protege una clave.

Su plan determina cuántos calendarios puede mantener. Ajustes → Otras aplicaciones muestra el uso actual.

## ¿Cómo se detiene un calendario?

Revóquelo en su fila. Desde ese momento la dirección responde `404`, y su aplicación de calendario retira los eventos la próxima vez que consulte. Si la dirección ha llegado a un lugar indebido, revóquela y cree otra. Puede usar un calendario por aplicación para que revocar uno no afecte a los demás.

## Preguntas frecuentes

### ¿Mi aplicación de calendario puede cambiar una entrevista en ClearHire?
No. El calendario es de solo lectura. Cambie o cancele la entrevista en ClearHire; el calendario reflejará el cambio en su siguiente consulta.

### ¿Por qué no aparece una entrevista programada por una empresa?
Está esperando su respuesta. Si la acepta en ClearHire, se añadirá al calendario. Si la rechaza, no aparecerá.

### ¿Puedo separar entrevistas y recordatorios en dos calendarios?
Sí. Cree uno solo para entrevistas y otro solo para recordatorios; suscríbase a cada uno por separado, dentro del límite de su plan.

> Creado y mantenido por [el equipo de ClearHire](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
