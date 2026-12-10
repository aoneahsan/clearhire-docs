---
id: faq
title: "Preguntas frecuentes de ClearHire: planes, plazos, exportación y retos"
description: "Respuestas sobre las solicitudes de Pro sin tarjeta, los plazos de verificación de siete y tres días, la exportación de datos, los calendarios y las rachas."
slug: /faq
sidebar_label: Preguntas frecuentes
---

# Preguntas frecuentes de ClearHire

Estas respuestas amplían las de la [página de preguntas de la aplicación](https://clearhire.aoneahsan.com/faq): cómo solicitar un plan de pago sin formulario de tarjeta, por qué una empresa dispone de siete días para responder una verificación y una persona de tres, qué contiene la exportación de datos y cómo acceder a su búsqueda desde un programa, un calendario o un asistente de IA. Si es nuevo, empiece por [qué es ClearHire](/intro).

## Planes y pagos

### ¿Cómo obtengo Pro o Team si no hay formulario de tarjeta?
Solicítelo. En Ajustes → Plan, las tarjetas Pro y Team tienen **Solicitar este plan** y la opción **Solicitarlo por mes**. Después verá **Solicitado el** con la fecha. Un administrador configura el plan en su cuenta y la tarjeta pasa a **Concedido el**. Si no se concede, la tarjeta se lo indica y puede volver a solicitarlo. El proceso completo está en [Solicitar un plan de pago](/features/paid-plans).

### ¿Las empresas pagan algo?
No por aparecer en ClearHire, publicar ofertas ni responder solicitudes de verificación. La ficha de empresa es gratuita y seguirá siéndolo, sin plan para empresas ni posiciones promocionadas. La publicación de ofertas tampoco tiene límite en Free. La única función de pago para empresas es la búsqueda de talento: encontrar candidatos por empleos confirmados con firma, con búsquedas guardadas, listas y solicitudes de contacto. Requiere Pro o Team. Consulte [ClearHire para empresas](/features/for-companies).

## Plazos de verificación

### ¿Por qué una empresa tiene siete días y una persona solo tres?
Responden preguntas distintas. A la empresa se le pide que consulte sus registros, a menudo de hace años. Por eso, una solicitud que usted envía tiene un plazo de siete días. A una persona se le pregunta si un dato sobre ella es correcto; ya conoce la respuesta. Un registro iniciado por una empresa sobre usted espera tres días. [Verificación laboral](/features/employment-verification) explica ambos plazos y los cinco estados.

### ¿Qué puedo hacer mientras espero una respuesta?
Puede enviar un recordatorio cada 24 horas, sin cambiar el plazo; cancelar la solicitud, que devuelve el puesto a Sin declarar y no deja rastro en la empresa; o esperar. Deliberadamente no hay confirmaciones de lectura. Verá la fecha de entrega y el tiempo restante, pero no quién abrió la solicitud hasta que alguien responda.

### ¿Cómo aparece un puesto confirmado con firma en un currículum DOCX?
Como el texto «Confirmado con la firma de», seguido de la empresa y la fecha. Word no puede incluir el enlace al registro, de modo que quien lea esa línea solo podrá comprobarla mediante su enlace de currículum compartido. [El creador de currículums](/features/resume-builder) explica los seis formatos de exportación.

## Sus datos

### ¿Qué contiene la exportación de datos?
Ajustes → Zona de riesgo → **Exportar mis datos** abre `/settings/export` y crea el archivo en su navegador. Elija **JSON · completo**, que se guarda como `clearhire-export-` seguido de la fecha, o **Carpeta legible**: un archivo `.zip` con un `README.html` y un CSV por cada tabla con registros. No cuenta para su cupo mensual de exportación y solo usted puede generarlo; no existe esta opción en el panel de administración. [Exportación y eliminación de datos](/guides/data-export-and-deletion) enumera el contenido.

### ¿Qué pasa si se interrumpe la eliminación de la cuenta?
El proceso tiene tres pasos, en este orden: los archivos que subió, la cuenta y los datos sujetos a eliminación, y el cierre de sesión en este dispositivo. Si falla un paso de los archivos, algunos ya pueden haberse eliminado, pero su cuenta permanece para que pueda reintentar. El paso de la base de datos se completa entero o no hace nada. Si uno falla, la página de eliminación indica cuál fue, ofrece **Reintentar la eliminación** y da una dirección de correo para completarla manualmente.

## Otras aplicaciones

### ¿Puedo llevar mis candidaturas a una hoja de cálculo o a mi propio programa?
Sí. Cree una clave de acceso en Ajustes → Otras aplicaciones y consulte la API. La clave solo permite las acciones incluidas en sus permisos; eliminar datos requiere un permiso separado que debe activar usted. Si quiere recibir avisos en vez de consultar, un [webhook](/developers/webhooks) comunica a su servidor los cambios de etapa. Ambas opciones se explican en [ClearHire para desarrolladores](/developers).

### ¿Puedo ver mis entrevistas en Google Calendar u Outlook?
Sí. Un [calendario](/developers/calendar-feed) muestra sus entrevistas y recordatorios en Google Calendar, Apple Calendar u Outlook. Solo lee esos dos tipos de datos.

### ¿Claude o ChatGPT pueden leer mi búsqueda de empleo?
Sí, cuando conecte el asistente al [servidor MCP de ClearHire](/developers/mcp) y apruebe sus permisos en la página de autorización. Claude, ChatGPT, Claude Code y Cursor pueden conectarse. El asistente actúa en su nombre, no puede eliminar nada hasta que usted lo confirme dentro de ClearHire y nunca puede responder una solicitud de verificación.

## La aplicación

### ¿ClearHire tiene rachas?
No. Los puntos se ganan al completar retos, nunca por abrir la aplicación. No hay rachas que romper y los puntos no disminuyen con el tiempo. Una corrección administrativa fechada puede reducir los puntos y cambiar el nivel; aparece como una entrada en su historial. La página de [retos, insignias y niveles](/features/gamification) explica lo demás.

### ¿Por qué ClearHire parece una aplicación en mi teléfono?
Elige la distribución antes de mostrar la página. Los navegadores de teléfono en pantallas táctiles de hasta 767 px y la aplicación de Android muestran la [vista de aplicación](/features/phone-app-view): barra superior, pestañas y una acción al alcance del pulgar. Una ventana de ordenador estrecha conserva la vista web.

### ¿Cómo hago un recorrido por la página que tengo abierta?
Pulse **Hacer un recorrido por esta página** en la cabecera. El recorrido explica la página parte por parte, puede omitirlo en cualquier paso y conserva el paso actual en la dirección para que un enlace lo abra a mitad de camino. [Recorridos de página](/features/page-tours-and-walkthrough) enumera las páginas que ofrecen uno.

### ¿Hay una aplicación para iOS o una extensión de navegador?
No. No existe una versión para iOS ni una fecha prevista; en iPhone o iPad puede utilizar la aplicación web desde Safari. Se preparó un prototipo de extensión de navegador en la versión 1.x, pero nunca se publicó y no forma parte de la nueva versión. La página de [extensiones de navegador](/features/browser-extension) indica qué puede usar en su lugar.

### ¿Cuál es la versión actual?
La nueva versión llegó a Google Play como 2.15.0 el 27 de octubre de 2026, con una base de datos nueva y sin datos trasladados desde versiones anteriores. El [historial de cambios de ClearHire](/changelog) registra lo que se añadió y retiró. La ficha de Play muestra la versión de Android publicada actualmente.

## Quién lo crea

### ¿Quién creó ClearHire?
ClearHire está creado y mantenido por un desarrollador independiente que trabaja como equipo de ClearHire. Consulte [sobre el equipo](/about-the-author).

> Creado y mantenido por [el equipo de ClearHire](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
