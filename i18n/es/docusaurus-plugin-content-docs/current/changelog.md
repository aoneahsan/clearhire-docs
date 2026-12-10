---
id: changelog
title: "Historial de ClearHire: versiones y lanzamientos destacados"
description: "Historial de versiones de ClearHire: la 2.15.0 que llegó a Google Play el 27 de octubre de 2026, lo que añadió y retiró la nueva versión, y la serie 1.12.x anterior."
slug: /changelog
sidebar_label: Historial de cambios
---

# Historial de cambios de ClearHire

ClearHire funciona con la nueva versión: la 2.15.0 llegó a Google Play el 27 de octubre de 2026 y la aplicación web utiliza la misma versión. No se trasladaron datos desde las anteriores porque esta versión utiliza otra base de datos. Este historial explica lo que añadió y retiró, la serie 1.12.x previa y lo que ClearHire no distribuye: una aplicación para iOS o una extensión de navegador. Para conocer una función concreta, siga los enlaces a las [páginas de funciones](/features/resume-builder).

## Versión actual

### 2.15.0 — nueva versión

La nueva versión llegó a Google Play como 2.15.0 el 27 de octubre de 2026. La aplicación web utiliza la misma versión. Notas anteriores la llamaban 2.0.0: se cambió el número para que su cifra central coincidiera con el número de compilación de Android. No cambió nada más de la versión por ese motivo.

> **Esta versión sustituye el sistema de datos. Las instalaciones existentes empiezan con una cuenta vacía: los datos de versiones anteriores no se trasladan. Exporte lo que necesite antes de actualizar.**

Esta es la consecuencia principal para quienes usaron ClearHire antes. Es una decisión deliberada, no un fallo: la versión 2 se creó de nuevo sobre otra base de datos y no hubo migración.

**Cambios internos:** el producto utiliza Supabase, una base de datos Postgres con seguridad por filas, en lugar de Firestore. Cada página se reconstruyó conforme a un diseño aprobado, en vez de trasladarse sin cambios. Por eso algunas pantallas se leen de otra manera aunque la función sea la misma.

**Novedades para quienes lo usan:**

- **[Vista de aplicación en el teléfono](/features/phone-app-view):** barra superior, pestañas y una acción al alcance del pulgar (octubre de 2026).
- **[Solicitud de un plan de pago](/features/paid-plans):** Pro y Team se solicitan en la aplicación y el equipo de ClearHire los configura en su cuenta (octubre de 2026).
- **[Retos, insignias y niveles](/features/gamification)** con una clasificación opcional y, para dejarlo claro, sin rachas. Los puntos se ganan al completar tareas, no al abrir la aplicación.
- **[Avisos del sistema](/features/notifications)** con tres niveles de importancia, uno de los cuales no se puede cerrar.
- **[Estadísticas](/features/analytics)** sobre el origen de las visitas al perfil, el tiempo en cada etapa de una candidatura y el rendimiento de cada currículum.
- **Programa de invitaciones:** enlace para invitar, puntos e insignia por cada persona invitada que cumpla las condiciones.

**Función retirada:** la [extensión de navegador](/features/browser-extension) no forma parte de ClearHire 2.0. Nunca se publicó; su página explica qué utilizar en su lugar.

### La serie 1.x

**Versión 1.12.x, 2026.** Esta serie ofrecía un creador de currículums basado en el perfil, verificación laboral, búsqueda y seguimiento de candidaturas, reseñas mutuas, herramientas de carrera, retos y estadísticas. La aplicación web utiliza la nueva versión desde septiembre de 2026. Android se unió con la 2.15.0 el 27 de octubre de 2026.

La aplicación de Android está publicada en [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.clearhire), pero la versión disponible allí puede quedar por detrás de la web mientras se revisa una actualización. **La ficha de Play es la fuente autorizada para saber qué versión de Android está publicada ahora:** compruébela allí en lugar de dar por hecho que coincide con esta página. Algunas versiones anteriores, 1.9.0 y 1.9.1, se prepararon internamente y nunca se publicaron; por eso no figuran aquí como lanzamientos.

### Incorporaciones recientes

La versión actual añadió varias formas de mantenerle informado, la plataforma para desarrolladores y mejoras internas de entrega:

- **[Notificaciones en la aplicación](/features/notifications)** sobre cambios en candidaturas, resultados de verificación laboral, reseñas y avisos ocasionales de administración.
- **[Notificaciones push opcionales](/features/notifications)** que puede activar en Ajustes de notificaciones. Están desactivadas por defecto y la aplicación funciona sin ellas.
- **[Correos transaccionales](/features/notifications)** sobre su cuenta: acuses de candidaturas, alertas guardadas, respuestas de verificación laboral, invitaciones a equipos y avisos de seguridad. No se envía correo de marketing.
- **[Recuento anónimo de visitas al perfil](/features/analytics):** ahora incluye visitantes sin sesión, un recuento por visita a la página y sin guardar quién era la persona.
- **Actualizaciones inalámbricas en Android** para que las correcciones de la capa web lleguen a la aplicación instalada sin esperar una versión de la tienda.
- **[Recorridos de página y Cómo funciona ClearHire](/features/page-tours-and-walkthrough):** recorrido de la página actual desde un botón de la cabecera y guía pública de seis pasos del producto.
- **[Plataforma para desarrolladores](/developers)**, disponible desde el 20 de noviembre de 2026: claves de acceso, API, servidor MCP para asistentes de IA, webhooks, calendario y verificación en dos pasos. Sus cambios figuran en el [historial para desarrolladores](/developers/changelog).

## Funciones disponibles

Esta lista agrupa por área las funciones disponibles hoy en ClearHire; no asigna a cada una una fecha exacta.

### Candidatos

- **Gestión del perfil** en siete secciones. Consulte [gestión del perfil](/features/profile-management).
- **Creador de currículums** desde su perfil, con vista previa fiel a las páginas, seis formatos de exportación desde PDF y DOCX hasta JSON y XML, y un enlace compartido revocable. Consulte [creador de currículums](/features/resume-builder).
- **Verificación laboral** en cinco estados y dos plazos: siete días para la respuesta de la empresa y tres para la suya. Consulte [verificación laboral](/features/employment-verification).
- **Búsqueda de empleo** con filtros por empresa verificada, ubicación, trabajo remoto, salario y nivel, más búsquedas guardadas y alertas. Consulte [búsqueda de empleo](/features/job-search).
- **Seguimiento de candidaturas** en doce etapas agrupadas en cinco fases, tanto para candidaturas enviadas desde ClearHire como registradas desde otros sitios. Consulte [seguimiento de candidaturas](/features/applications-tracking).
- **Herramientas de carrera:** comprobación ATS, preparación de entrevistas, calculadora salarial, cartas y guías, en su mayoría sin cuenta. Cuatro herramientas se abren en ZTools. Consulte [herramientas de carrera](/features/career-tools).
- **Retos y niveles:** cinco retos, ocho insignias, seis niveles y clasificación opcional, sin rachas. Consulte [retos y niveles](/features/gamification).
- **Estadísticas** en cuatro pantallas, con cada cifra marcada como Medido, Calculado o No medido. Consulte [estadísticas](/features/analytics).
- **Plataforma para desarrolladores:** claves de acceso, API `/v1`, servidor MCP para asistentes de IA, webhooks y calendarios. Consulte [ClearHire para desarrolladores](/developers) y el [historial para desarrolladores](/developers/changelog).
- **Notificaciones y correos:** notificaciones internas, push opcional y algunos correos transaccionales. Consulte [notificaciones y correos](/features/notifications).

### Empresas

- **Fichas de empresa** con descripción, sector, tamaño, ubicaciones, logotipo y colores. Para reclamarlas se necesita una dirección del dominio propio de la empresa. Hasta que se confirme, solo se pueden cambiar descripción y logotipo.
- **Publicación de ofertas** con requisitos e intervalos salariales.
- **Gestión de postulantes**, **búsqueda de talento** y **verificación por la empresa**. Consulte [para empresas](/features/for-companies).
- **Reseñas** en ambos sentidos, con una respuesta por cada una y sin puntuación global. Consulte [reseñas de empresas](/features/company-reviews).

## Plataformas

| Plataforma | Estado |
| --- | --- |
| Web (PWA) | Disponible en [clearhire.aoneahsan.com](https://clearhire.aoneahsan.com). |
| Android | Disponible en [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.clearhire); la ficha muestra la versión publicada. |
| iOS | No creada. No hay lanzamiento previsto ni fecha. |
| Extensión de navegador | **Retirada en la versión 2.0.** El prototipo de la serie 1.x (1.2.0) nunca se publicó; consulte [extensiones de navegador](/features/browser-extension). |

## Funciones todavía no disponibles

- **Aplicación para iOS:** no existe una versión. No está en revisión ni en pruebas beta y no tiene fecha prevista.
- **Extensión de navegador:** un prototipo de la serie 1.x que nunca se publicó en ninguna tienda y **no forma parte de ClearHire 2.0**. Consulte [extensiones de navegador](/features/browser-extension).

Si alguna llega a publicarse, actualizaremos este historial y las páginas correspondientes con el enlace real de la tienda.

## Preguntas frecuentes

### ¿Qué versión utiliza ClearHire?
Esta documentación describe la nueva versión, la 2 y posteriores, que usa la aplicación web. Para conocer la versión de Android actualmente publicada, consulte la [ficha de Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.clearhire). Es la fuente autorizada y puede quedar por detrás de la web durante una revisión.

### ¿Por qué algunas entradas no tienen fecha?
Se indica una fecha cuando está registrada: la 2.15.0 llegó a Google Play el 27 de octubre de 2026, la web usa la nueva versión desde septiembre de 2026 y la plataforma para desarrolladores se publicó el 20 de noviembre de 2026. Las demás funciones se agrupan por área para no inventar fechas.

### ¿Incluye esta versión una aplicación para iOS?
No. No existe una versión para iOS, no está en revisión y no tiene fecha prevista. ClearHire se distribuye en web y Android.

### ¿Dónde informo de un problema o propongo una función?
Escriba al equipo de ClearHire mediante [aoneahsan.com](https://aoneahsan.com) o los enlaces de la [página del equipo](/about-the-author).

> Creado y mantenido por [el equipo de ClearHire](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
