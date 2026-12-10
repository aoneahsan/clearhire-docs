---
id: api
title: "API de ClearHire: dirección base, OpenAPI y paginación"
description: "La API REST de ClearHire tiene una dirección base versionada, paginación por cursor de 20 registros por defecto y 50 como máximo, y un archivo OpenAPI con todas las rutas."
slug: /developers/api
sidebar_label: La API
keywords: [api clearhire, api rest clearhire, openapi, paginación api, next_cursor]
last_update:
  date: 2026-11-20
  author: El equipo de ClearHire
---

# La API de ClearHire

La API de ClearHire es una API REST con una sola dirección base. Todas sus rutas, campos y errores están descritos en un archivo OpenAPI. Ese archivo, y no esta página, es la referencia completa. Aquí encontrará dónde está, cómo leerlo y la regla que siguen todas las listas.

## ¿Cuál es la dirección base?

```text
https://lxvdadoeyghxqyanpyla.supabase.co/functions/v1/api/v1
```

El `v1` final indica la versión de la API. Cada solicitud necesita una clave de acceso o una conexión de aplicación. Consulte [Claves de acceso](./authentication.md).

```bash
curl -H "Authorization: Bearer $CLEARHIRE_KEY" \
  https://lxvdadoeyghxqyanpyla.supabase.co/functions/v1/api/v1/openapi.json
```

## ¿Dónde está la referencia completa? {#where-is-the-full-reference}

| Archivo | Dirección | Puede leerlo con |
|---|---|---|
| OpenAPI 3.1, JSON | [`/v1/openapi.json`](https://lxvdadoeyghxqyanpyla.supabase.co/functions/v1/api/v1/openapi.json) | Swagger UI, Redocly, Postman, Insomnia o un generador de clientes. |
| El mismo contenido en Markdown | [`/v1/openapi.md`](https://lxvdadoeyghxqyanpyla.supabase.co/functions/v1/api/v1/openapi.md) | Un navegador, un editor de texto o un asistente de IA al que se lo proporcione. |

Ambos se generan a partir de la misma fuente que la API. Por eso no pueden incluir rutas inexistentes ni omitir otras que sí existan.

## ¿Cómo se lee el archivo OpenAPI?

- **`paths`:** cada ruta, su método y el permiso que requiere.
- **`components.schemas`:** todos los campos que puede contener una respuesta y sus tipos. Un campo no enumerado nunca se envía.
- **`components.securitySchemes`:** las dos formas de acceso, una clave bearer y OAuth.
- **Respuestas de error:** todos los valores de `code` que puede incluir el [formato de error](./authentication.md#what-does-an-error-look-like), ruta por ruta.

La API permite acceder exactamente a lo que enumera el archivo: sus propias candidaturas, entrevistas, recordatorios, contactos, currículums, alertas de empleo, CV y perfil y, en modo de solo lectura, las ofertas y candidaturas de una empresa a la que pertenece. Todo lo que no figure allí queda deliberadamente fuera del alcance.

## ¿Cómo funciona la paginación?

Todas las listas se entregan por páginas:

- **20 registros por página** por defecto, **50 como máximo**.
- Si quedan más resultados, la respuesta incluye `next_cursor`. Envíe ese valor para obtener la página siguiente.
- Una página sin `next_cursor` es la última.

El cursor es un marcador, no un número de página. Así, una candidatura que añada mientras un programa recorre la lista no desplaza todas las filas. Los nombres de los parámetros figuran en el archivo OpenAPI, en cada ruta de lista.

## ¿Y los límites de frecuencia y los errores?

Siguen las mismas reglas en todas las rutas. Consulte [Claves de acceso](./authentication.md#what-are-the-rate-limits).

> Creado y mantenido por [el equipo de ClearHire](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
