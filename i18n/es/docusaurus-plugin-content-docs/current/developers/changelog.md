---
id: changelog
title: "Historial para desarrolladores de ClearHire: cambios de la API v1"
description: "Cambios de la API v1, servidor MCP, webhooks, calendario y verificación en dos pasos de ClearHire, empezando por Idempotency-Key en todas las rutas de creación."
slug: /developers/changelog
sidebar_label: Historial para desarrolladores
keywords: [historial api clearhire, cambios api clearhire, versiones api, idempotency-key]
last_update:
  date: 2026-12-04
  author: El equipo de ClearHire
---

# Historial de cambios para desarrolladores

Esta página enumera los cambios de la API, el servidor MCP, los webhooks, el calendario y la verificación en dos pasos de ClearHire, primero los más recientes. Hasta ahora hay dos: el lanzamiento el 20 de noviembre de 2026 y la incorporación de la cabecera `Idempotency-Key` seis días después. La versión de la API forma parte de su dirección, `/v1`. El [archivo OpenAPI](./api.md#where-is-the-full-reference) siempre describe la versión de la ruta donde se encuentra.

## 26 de noviembre de 2026

- **Todas las rutas de creación aceptan la cabecera `Idempotency-Key`.** Es opcional: cualquier cadena única de entre 1 y 128 caracteres imprimibles. Durante 24 horas, repetir la solicitud con la misma clave y el mismo cuerpo devuelve el primer registro, en lugar de crear otro, junto con la cabecera `Idempotent-Replayed: true`. Utilizar la misma clave con otro cuerpo, o mientras la primera solicitud sigue en curso, devuelve `409`; una clave mal formada devuelve `400`. Las claves se guardan por clave de acceso o aplicación conectada. Por tanto, la misma cadena enviada con dos credenciales distintas se trata como dos claves diferentes.
- Su utilidad aquí: si un programa registra una candidatura y se agota el tiempo de espera, puede repetir la solicitud sin dejar dos copias del mismo puesto en su [tablero de candidaturas](/features/applications-tracking).

## 20 de noviembre de 2026

- Claves de acceso en **Ajustes → Otras aplicaciones**; la API `/v1` con su archivo OpenAPI; el [servidor MCP](./mcp.md) para asistentes de IA; [webhooks](./webhooks.md) para candidaturas, entrevistas, recordatorios y alertas; el [calendario](./calendar-feed.md) de entrevistas y recordatorios; y la [verificación en dos pasos](./two-step-sign-in.md) en **Ajustes → Seguridad**.
- Los administradores y miembros de una empresa pueden leer sus ofertas y las candidaturas recibidas. Ninguna herramienta externa publica ofertas, mueve postulantes ni cambia la empresa.
- Ninguna ruta, evento o herramienta puede confirmar con firma un registro laboral. Esa respuesta la da una persona identificada de la empresa dentro de ClearHire.

## ¿Dónde se enumeran los demás cambios?

- **La aplicación:** el [historial principal](/changelog) muestra los cambios visibles para quienes usan ClearHire.
- **Las rutas y campos vigentes:** el [archivo OpenAPI](./api.md#where-is-the-full-reference) se genera a partir de la misma fuente que la API, por lo que no puede quedarse atrás.

> Creado y mantenido por [el equipo de ClearHire](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
