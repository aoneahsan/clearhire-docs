---
id: privacy
title: "Resumen de privacidad de ClearHire: almacenamiento, verificación y exportación"
description: "Qué guarda ClearHire, qué servicios utiliza, qué ve una empresa al verificar un puesto y cómo exportar la cuenta o eliminar los datos sujetos a eliminación."
slug: /privacy
sidebar_label: Privacidad
---

# Resumen de privacidad de ClearHire

ClearHire guarda su perfil, currículums, candidaturas, reseñas y registros de verificación en una base de datos Postgres de Supabase. Los archivos que sube y las grabaciones de Speak se almacenan en FilesHub. No utiliza redes publicitarias externas. Sus proveedores de análisis funcionan para todas las personas y no hay un control en la aplicación para desactivar el análisis de uso. Esta página es un resumen en lenguaje sencillo, no la política legal. La política vinculante, con los detalles jurídicos sobre conservación, tratamiento y derechos, está en la aplicación: [clearhire.aoneahsan.com/privacy](https://clearhire.aoneahsan.com/privacy). Si hubiera una diferencia, prevalece esa política.

## Qué guarda ClearHire

ClearHire almacena en una base de datos Postgres de Supabase los datos necesarios para el producto, entre ellos:

- Su [perfil](/features/profile-management): experiencia, formación, proyectos, habilidades, idiomas, certificaciones y premios.
- Los currículums que crea y sus ajustes.
- Las [candidaturas](/features/applications-tracking) que sigue y sus etapas.
- Las [reseñas](/features/company-reviews) vinculadas a empleo verificado.
- Las solicitudes y confirmaciones de [verificación](/features/employment-verification).
- Las revisiones de currículums y coincidencias con ofertas que solicita. Se conservan hasta que elimine el currículum al que se aplicaron o su cuenta. Una coincidencia guarda como título la primera línea de la oferta, nunca el texto completo.

Los archivos que sube —currículums, archivos de portfolio y fotografías de perfil—, así como las grabaciones de Speak y sus transcripciones, se almacenan en **FilesHub**, no en la base de datos.

ClearHire también guarda recuentos agregados de [visitas al perfil](/features/analytics). Una visita de alguien sin sesión se registra sin ningún identificador: un evento por visita a la página, marcado solo como visita sin sesión y con una procedencia aproximada. Así no se crea un perfil de quien la visitó. Una recarga o visita posterior vuelve a contar.

## Servicios que utiliza ClearHire

Para funcionar, ClearHire depende de un conjunto limitado de proveedores:

| Proveedor | Finalidad |
| --- | --- |
| Inicio de sesión con Google | Acceso a la cuenta. ClearHire recibe su nombre, correo y fotografía de perfil, nunca su contraseña. |
| Supabase | Base de datos, autenticación y funciones de servidor de la aplicación. |
| FilesHub | Archivos que sube, grabaciones y transcripciones de Speak y correo transaccional. |
| Cloudflare | Publicación del sitio web. Ve la dirección IP de cada solicitud, como cualquier proveedor de alojamiento web. |
| OneSignal | Notificaciones push, si usted las activa. |
| Google Play | Distribución y actualización de la aplicación de Android. |
| Sentry | Informes de fallos y errores. |
| Amplitude | Análisis del producto: qué funciones se usan y en qué punto se abandona un proceso. |
| Microsoft Clarity | Grabación de sesiones y mapas de interacción en páginas accesibles sin iniciar sesión. Se detiene cuando usted inicia sesión. |
| Google Analytics 4 | Tráfico agregado: qué páginas se visitan, desde dónde y con qué dispositivo. |
| Anthropic | Funciones de IA: el texto que usted envía a una herramienta —por ejemplo, un currículum para revisar o una oferta para comparar— y transcripciones de Speak. No lo utiliza para entrenar sus modelos. |
| Groq | Conversión de grabaciones de Speak a texto. No utiliza ni el audio ni las palabras para entrenar sus modelos. |
| OpenAI | Proveedor alternativo de IA cuando Anthropic no está disponible, y proveedor de todas las solicitudes de IA si usa su propia clave de OpenAI. No entrena sus modelos con las solicitudes de API. |
| Reconocimiento de voz de su navegador | Primera transcripción de una grabación de Speak. Chrome envía el audio al servicio de voz de Google; ClearHire solo recibe las palabras. |

Esta lista se mantiene en consonancia con la tabla de proveedores de la [política de privacidad de la aplicación](https://clearhire.aoneahsan.com/privacy), que es la vinculante. Si alguna vez difieren, la política es la correcta y este resumen está desactualizado.

ClearHire envía correos transaccionales mediante FilesHub. Cada uno trata sobre su cuenta o una acción suya: acuses de candidaturas, alertas que guardó, solicitudes y respuestas de verificación laboral, invitaciones a equipos y avisos de seguridad. No envía correo de marketing. La lista completa está en [Notificaciones y correos](/features/notifications).

Estos servicios ayudan a que la aplicación funcione, permiten conocer su uso y detectar fallos. ClearHire **no** utiliza redes publicitarias externas; las únicas promociones son anuncios propios de otras aplicaciones del desarrollador.

## Cómo se comparten los datos de verificación

La [verificación laboral](/features/employment-verification) implica a dos partes: usted y la empresa consultada. Quien responde ve únicamente el puesto por el que pregunta, su nota y los documentos que adjuntó. No ve los demás datos de su perfil. Los documentos se eliminan al cerrar la solicitud. Una confirmación añade al puesto el nombre y cargo de quien respondió y la fecha. La empresa conserva su propia copia de lo confirmado, incluso si usted elimina su cuenta más adelante. Una solicitud caducada o rechazada permanece entre usted y esa empresa; nunca se muestra a otros empleadores en la búsqueda de talento.

## Solo promociones propias

ClearHire muestra promociones de las otras aplicaciones del desarrollador, incluida una tarjeta que aparece poco después de abrir el producto. No utiliza redes publicitarias externas. Por tanto, sus datos no se venden ni comparten para orientar anuncios de terceros.

Los proveedores de análisis mencionados antes funcionan para todas las personas, con independencia de las promociones que vean. Microsoft Clarity graba sesiones solo en páginas accesibles sin iniciar sesión y se detiene al iniciar sesión. La aplicación no tiene un control para desactivar el análisis de uso del producto.

## Sus derechos: exportar y eliminar

- **Exporte** su cuenta desde `/settings/export` como archivo JSON o carpeta legible de archivos CSV. Crear la exportación no borra nada y funciona con cualquier plan.
- **Elimine** su cuenta en tres pasos, en ese orden, al confirmar la acción: primero los archivos que subió; después la cuenta y los datos sujetos a eliminación; por último, el cierre de sesión. La cuenta eliminada no se puede restaurar; siguen aplicándose las reglas de conservación de la política de privacidad.
- **Deje de aparecer en las búsquedas** sin eliminar datos: desactive su perfil público y los enlaces de currículums publicados.

La guía de [exportación y eliminación de datos](/guides/data-export-and-deletion) detalla qué incluye y excluye el archivo y explica los pasos de eliminación.

## Preguntas frecuentes

### ¿Esta página es la política oficial de privacidad?
No. Es un resumen en lenguaje sencillo. La política oficial y vinculante está en [clearhire.aoneahsan.com/privacy](https://clearhire.aoneahsan.com/privacy).

### ¿ClearHire vende mis datos o usa redes publicitarias?
No. No utiliza redes publicitarias externas y solo muestra promociones propias de las otras aplicaciones del desarrollador.

### ¿Dónde se guardan los archivos que subo?
En FilesHub. Los demás datos —perfil, currículums, candidaturas y reseñas— se guardan en la base de datos de Supabase.

### ¿ClearHire envía mi currículum a un proveedor de IA?
Solo cuando usted utiliza una herramienta de IA. La revisión de currículums y la coincidencia con ofertas envían el texto a Anthropic o a OpenAI si Anthropic no está disponible o si utiliza su propia clave de OpenAI. Anthropic no lo usa para entrenar sus modelos y OpenAI no entrena sus modelos con solicitudes de API. El resultado se conserva hasta que elimine el currículum al que se aplicó o su cuenta.

### ¿Qué se comparte durante una verificación?
La persona que responde ve el puesto consultado, su nota y los documentos que adjunte. Estos se eliminan al cerrar la solicitud. Consulte [verificación laboral](/features/employment-verification).

### ¿Cómo elimino mis datos?
Abra **Ajustes → Zona de riesgo → Eliminar mi cuenta**. El proceso comienza al confirmar, tiene tres pasos y no se puede deshacer. Si quiere una copia, expórtela antes. Consulte [exportación y eliminación de datos](/guides/data-export-and-deletion).

> Creado y mantenido por [el equipo de ClearHire](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
