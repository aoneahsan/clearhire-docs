---
id: verify-a-licence
title: "Verificar una licencia de marca blanca de ClearHire por clave o dominio"
description: "Compruebe una copia de ClearHire por clave o dominio. Sepa cómo se verifica al iniciar y al volver a Android, y qué ocurre si la comprobación falla."
slug: /white-label/verify-a-licence
sidebar_label: Verificar una licencia
last_update:
  date: 2026-12-04
  author: El equipo de ClearHire
---

# Verificar una licencia

**Verificar una licencia consiste en preguntar a nuestro servicio de licencias, no al sitio que se comprueba, si una copia de ClearHire está cubierta.** Que una instalación diga tener licencia es solo una afirmación. La [página de verificación](https://clearhire.aoneahsan.com/verify-license) muestra la respuesta.

## Comprobar por clave de licencia

Pegue la clave, que empieza por `CLEARHIRE-WL-`. Puede recibir una de estas respuestas:

| Respuesta | Qué significa |
| --- | --- |
| Válida | La clave está activa y cubre los dominios enumerados. |
| Pendiente de configuración | Se compró la licencia, pero la copia aún no está publicada. |
| Revocada | Se retiró la licencia; una copia que la utiliza ya no está licenciada. |
| No encontrada | Ninguna licencia tiene esa clave. |
| No es una clave de licencia | El texto no tiene el formato de una clave de ClearHire. |

## Comprobar por dominio

Pegue el dominio donde funciona la copia, por ejemplo, `careers.example.org`. El servicio lee por HTTPS su archivo público de licencia en `/.well-known/clearhire-white-label-license.json` y comprueba la clave que contiene. Las posibles respuestas son *con licencia*, *dominio incorrecto*, *revocada*, *licencia no válida*, *no hay archivo de licencia* o *no se pudo acceder al sitio*.

## Qué muestra la respuesta

Solo información que puede compartir con cualquiera: titular de la licencia, dominios, plataformas, fecha de emisión, fecha hasta la que se incluyen actualizaciones y estado. Nunca muestra correo, teléfono ni precio. Una licencia activa también enlaza su certificado público en PDF.

## Preguntas frecuentes

### ¿Se puede falsificar el archivo de licencia?
Alguien puede publicar un archivo, pero la clave que contiene se comprueba contra nuestros registros y solo cubre los dominios para los que fue emitida. Una copia del archivo en otro dominio devuelve *dominio incorrecto*.

### ¿Una copia licenciada se comprueba a sí misma?
Sí. Cada copia consulta al servicio de licencias al iniciarse; la aplicación de Android vuelve a hacerlo cada vez que pasa al primer plano. Nunca consulta mediante un temporizador. La respuesta tiene un plazo de cinco segundos. Solo detienen la copia una respuesta que indique que la clave está revocada, es desconocida, no tiene formato de licencia o no cubre esa dirección. En ese caso, un aviso de pantalla completa enlaza a la página de verificación con la clave ya introducida; no se borra ningún dato. Ante un fallo de red, tiempo de espera agotado o error del servidor, la copia sigue funcionando y vuelve a consultar la próxima vez.

### ¿El sitio propio de ClearHire hace esta comprobación?
No. Está desactivada en la versión propia de ClearHire, que no hace ninguna solicitud. Solo se activa en la versión de una copia licenciada, que incorpora la clave correspondiente.

> Creado y mantenido por [el equipo de ClearHire](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
