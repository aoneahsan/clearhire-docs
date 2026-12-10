---
id: webhooks
title: "Webhooks de ClearHire: cambios de etapa, firmas y reintentos"
description: "Los webhooks de ClearHire avisan a su servidor cuando cambia la etapa de una candidatura, se mueve una entrevista o recordatorio, o se edita una alerta. Van firmados y se reintentan."
slug: /developers/webhooks
sidebar_label: Webhooks
keywords: [webhooks clearhire, standard webhooks, verificación firma webhook, reintentos webhook]
last_update:
  date: 2026-12-04
  author: El equipo de ClearHire
---

# Webhooks

Un webhook de ClearHire es una solicitud `POST` firmada a una dirección suya. Se registra en la misma transacción que el cambio del que informa. Si mueve una candidatura a *Oferta*, su hoja de cálculo puede enterarse antes de que cierre la pestaña; un cambio que no se guardó no envía nada. Añada la dirección en **Ajustes → Otras aplicaciones**, elija los eventos y compruebe la firma de cada solicitud para saber que realmente procede de ClearHire.

## ¿Qué eventos hay?

Los webhooks cubren su propia cuenta. Las acciones del lado de la empresa no envían eventos de su empresa.

| Evento | Cuándo se envía |
|---|---|
| `application.created` · `application.updated` · `application.deleted` | Registra, edita o elimina una candidatura. |
| `application.stage_changed` | Una candidatura pasa a otra etapa. |
| `interview.created` · `interview.updated` · `interview.deleted` | Añade, cambia o elimina una entrevista. |
| `interview.outcome_recorded` | Registra el resultado de una entrevista. |
| `reminder.created` · `reminder.updated` · `reminder.deleted` | Añade, cambia o elimina un recordatorio. |
| `job_alert.created` · `job_alert.updated` · `job_alert.deleted` | Añade, cambia o elimina una alerta de empleo. |
| `webhook.test` | Envía un evento de prueba. |

La tabla sigue estas reglas:

- Un evento `.deleted` solo lleva el `id`. Los demás eventos de registros incluyen el registro completo, pero nunca un campo que la [API](./api.md#where-is-the-full-reference) no devuelva.
- Una entrevista programada por una empresa no envía nada mientras espera su respuesta. Al aceptarla, el primer evento es `interview.updated`, porque el registro ya existía. Si la rechaza, no se envía ningún evento.
- `job_alert.updated` se emite al cambiar algo que usted configuró. La ejecución programada de la alerta no es un cambio.
- Una confirmación firmada no es un evento. La respuesta de la empresa le llega por correo y dentro de la aplicación, como explica [verificación laboral](/features/employment-verification), nunca a una dirección de webhook.

## ¿Qué contiene un evento de candidatura?

Contiene la candidatura tal como la devuelve la API. Su campo `stage` tiene uno de doce valores, agrupados en cinco fases en el [tablero de candidaturas](/features/applications-tracking). La fase no se incluye en el evento; obténgala a partir de la etapa:

| Fase del tablero | Valores de `stage` |
|---|---|
| En consideración | `saved`, `preparing` |
| Postulada | `applied`, `acknowledged`, `screening` |
| Entrevistas | `assessment`, `interview-1`, `interview-2`, `final` |
| Decisión | `offer` |
| Cerradas | `closed`, `archived` |

`status` es otro campo con nueve valores propios: `draft`, `submitted`, `received`, `in-review`, `shortlisted`, `interviewing`, `offer`, `rejected` y `withdrawn`. `source` vale `clearhire` para candidaturas enviadas desde ClearHire y `external` para las registradas desde otro sitio.

`application.stage_changed` se entrega junto con `application.updated` cada vez que cambia la etapa. También ocurre cuando una empresa mueve en ClearHire una candidatura que usted le envió: la candidatura es suya. Una empresa puede moverla a cualquier etapa salvo `saved` y `preparing`, que solo le pertenecen a usted. Para saber quién hizo el cambio, consulte el historial de etapas de la candidatura mediante la API. Cada entrada incluye `by_employer`.

## ¿Qué direcciones se admiten?

- Solo `https://`, en los puertos 443 o 8443, sin nombre de usuario ni contraseña en la dirección.
- Nunca una dirección privada o local: `localhost`, `127.0.0.1`, `10.x.x.x`, `192.168.x.x`, direcciones de enlace local o un nombre que resuelva a cualquiera de ellas. ClearHire lo comprueba al guardar la dirección y antes de cada envío. También rechaza una redirección hacia una dirección privada.
- Su servidor dispone de diez segundos para responder.

## ¿Cómo se comprueba una solicitud?

### ¿Qué incluye?

ClearHire sigue la especificación [Standard Webhooks](https://www.standardwebhooks.com/). Cada solicitud lleva tres cabeceras:

| Cabecera | Contenido |
|---|---|
| `webhook-id` | Identificador del evento. Es el mismo en todos los reintentos; úselo para ignorar duplicados. |
| `webhook-timestamp` | Momento del envío, en segundos desde 1970. |
| `webhook-signature` | `v1,` y una firma HMAC-SHA256 en base64; puede haber varias separadas por espacios. |

El secreto de firma empieza por `whsec_`. Puede volver a verlo según la misma [regla de diez minutos](./authentication.md#can-you-see-a-key-again) que protege una clave de acceso. Al rotarlo se crea uno nuevo y las solicitudes se firman con ambos durante 24 horas. Así, un receptor que acepte cualquiera seguirá funcionando mientras actualiza el secreto.

### Comprobar la firma

Compruebe la firma antes de interpretar el cuerpo y utilice los bytes exactos recibidos. Si convierte el cuerpo a JSON y vuelve a escribirlo, ya no coincidirá con la firma. Estas son las bibliotecas de Standard Webhooks: `standardwebhooks` en npm y PyPI, y `standard-webhooks/standard-webhooks` en Packagist.

### Node

```js
import { Webhook } from 'standardwebhooks';

const wh = new Webhook(process.env.CLEARHIRE_WEBHOOK_SECRET); // the whsec_… value

app.post('/hooks/clearhire', express.raw({ type: 'application/json' }), (req, res) => {
  let event;
  try {
    event = wh.verify(req.body, req.headers); // throws on a bad signature or an old timestamp
  } catch {
    return res.sendStatus(400);
  }
  if (alreadyHandled(req.headers['webhook-id'])) return res.sendStatus(200);
  queue.add(event); // answer fast, do the work later
  res.sendStatus(200);
});
```

### Python

```python
import os
from standardwebhooks.webhooks import Webhook

wh = Webhook(os.environ["CLEARHIRE_WEBHOOK_SECRET"])
payload = wh.verify(request.get_data(), dict(request.headers))
```

### PHP

```php
$wh = new \StandardWebhooks\Webhook(getenv('CLEARHIRE_WEBHOOK_SECRET'));
$payload = $wh->verify(file_get_contents('php://input'), getallheaders());
```

### Cualquier otro lenguaje

1. `secret = base64decode(the whsec value without its "whsec_" prefix)`.
2. `signed = webhook-id + "." + webhook-timestamp + "." + raw body`.
3. `expected = base64(HMAC_SHA256(secret, signed))`.
4. Compare `expected` con cada valor `v1,` de `webhook-signature` en tiempo constante. Basta con que coincida uno.
5. Rechace la solicitud si `|now − webhook-timestamp| > 300`.

## ¿Qué sucede si su servidor no responde?

Cualquier respuesta `2xx` cuenta como entrega. Un estado distinto, tiempo de espera agotado o conexión rechazada cuenta como intento fallido. ClearHire reintenta según este calendario:

| Intento | Envío |
|---|---|
| 1 | Inmediato. |
| 2 | Cinco segundos después. |
| 3 | Cinco minutos después. |
| 4 | Treinta minutos después. |
| 5 | Dos horas después. |
| 6 | Cinco horas después. |
| 7 | Diez horas después. |
| 8 | Diez horas después. |

Dos cosas desactivan una dirección:

- **`410 Gone`**, de inmediato. Devuélvalo cuando retire una dirección deliberadamente.
- **Cinco días de fallos** sin ninguna entrega correcta. ClearHire le envía por correo el último error y una forma de volver a activar la dirección.

## ¿Cómo se prueba, reenvía y pausa?

- **Enviar un evento de prueba** publica `webhook.test` en la dirección ahora.
- El **historial de entregas** de cada dirección enumera todos los intentos: estado, número de intento, código de respuesta, duración y fecha del próximo reintento.
- **Reenviar** repite una entrega con el mismo `webhook-id`; así sigue funcionando su comprobación de duplicados. Tras una interrupción, reenvíe las entregas fallidas para ponerse al día.
- **Pausar** detiene los envíos hasta que reanude la dirección. Los cambios ocurridos durante la pausa no se acumulan. Para ponerse al día, consulte mediante la API las candidaturas, empezando por las actualizadas más recientemente.

> Creado y mantenido por [el equipo de ClearHire](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
