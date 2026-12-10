---
id: mcp
title: "Servidor MCP de ClearHire: qué puede hacer un asistente"
description: "Conecte Claude, ChatGPT, Claude Code o Cursor a ClearHire. Un asistente puede registrar y mover sus candidaturas, pero nunca confirmar un puesto ni postularse por usted."
slug: /developers/mcp
sidebar_label: Asistentes de IA (MCP)
keywords: [servidor mcp clearhire, conectar claude a clearhire, conector chatgpt, mcp claude code, mcp cursor]
last_update:
  date: 2026-12-04
  author: El equipo de ClearHire
---

# Conectar un asistente de IA (MCP)

El servidor MCP de ClearHire permite que un asistente le ayude con la búsqueda de empleo cuando usted se lo pida: *«¿Qué candidaturas llevan dos semanas sin respuesta?»*, *«Mueve la candidatura de Northwind a la segunda entrevista»*, *«Recuérdame que les escriba el jueves»*. Usted le proporciona una dirección, inicia sesión en ClearHire y marca en la página de autorización a qué puede acceder. Funciona con Claude, ChatGPT, Claude Code, Cursor y otros asistentes compatibles con MCP. Nunca puede confirmar con firma un registro laboral, postularse por usted ni acceder a la cuenta de otra persona.

## ¿Qué puede hacer un asistente en su cuenta de ClearHire? {#what-can-an-assistant-do-in-your-clearhire-account}

Lo que usted marque, área por área. La página de autorización muestra seis áreas:

| Área de autorización | A qué da acceso |
|---|---|
| Sus candidaturas, entrevistas y recordatorios | Candidaturas que registró desde otros sitios y sus etapas, entrevistas y resultados, recordatorios, enlaces guardados y empresas que sigue. De los adjuntos solo se muestran el nombre y tamaño; los archivos se abren en ClearHire. |
| Sus contactos y notas | Personas que conoció durante la búsqueda, lo que anotó sobre ellas y mensajes guardados en una candidatura. |
| Sus currículums y cartas | Cada currículum por título, con el titular y resumen que lo encabezan, y cada carta de presentación. Puede cambiarse el nombre de un currículum y editarse el texto de una carta. |
| Su CV y perfil | Puestos, formación, habilidades, proyectos, idiomas, certificaciones, premios, nombre, titular, resumen, ubicación y pronombres. |
| Alertas de empleo | Búsquedas que ClearHire ejecuta por usted y frecuencia de los avisos. |
| Calendario | Entrevistas y recordatorios abiertos en orden cronológico, y franjas semanales que ofrece a las empresas para entrevistarlo. |

Si administra una empresa en ClearHire o es miembro de ella, hay dos casillas más para consultar, en modo de solo lectura, sus ofertas y las candidaturas recibidas. El nombre de un postulante solo aparece si su perfil público está activado. Sus notas, contactos y mensajes nunca aparecen allí.

Sea cual sea el permiso que conceda, estas acciones siguen dentro de ClearHire y las realiza una persona:

- **Confirmar con firma.** Un puesto de su CV es una declaración suya; solo la empresa indicada puede confirmarlo.
- **Postularse a una oferta de ClearHire o retirar esa candidatura**, porque ambas acciones comunican algo a la empresa. Las candidaturas registradas por un asistente siempre llevan la marca `external`.
- **Publicar su perfil** y elegir su nombre de usuario.
- **Cambiar el diseño, plantilla, publicación o enlace público de un currículum.**
- **Responder a una entrevista propuesta por una empresa.** No aparece en la lista de entrevistas ni el calendario hasta que usted la acepte.
- **Publicar una oferta o mover un postulante** de una empresa a la que pertenece.

## ¿Cómo se conecta cada asistente?

Estas aplicaciones cambian de menús entre versiones. Si algún paso no coincide con lo que ve, busque **Connectors** en los ajustes de la aplicación.

### La dirección

```text
https://lxvdadoeyghxqyanpyla.supabase.co/functions/v1/mcp
```

La misma dirección aparece en **Ajustes → Otras aplicaciones**, con un botón para copiarla. Nunca pegue una clave en el asistente: obtiene el inicio de sesión de ClearHire desde esa dirección y lo envía allí.

### Claude

1. Abra **Settings → Connectors** y añada un conector personalizado.
2. Pegue la dirección anterior.
3. Inicie sesión en ClearHire cuando se le pida y apruebe la conexión en la página de autorización.

### ChatGPT

1. Abra **Settings → Connectors**. En algunas cuentas tendrá que activar antes el modo de desarrollador.
2. Añada un conector con la dirección anterior.
3. Inicie sesión en ClearHire cuando se le pida y apruebe la conexión en la página de autorización.

### Claude Code

```bash
claude mcp add --transport http clearhire https://lxvdadoeyghxqyanpyla.supabase.co/functions/v1/mcp
```

Después ejecute `/mcp` en Claude Code, elija **clearhire** e inicie sesión en el navegador que se abra.

### Cursor

Añada ClearHire a su archivo `mcp.json`:

```json
{
  "mcpServers": {
    "clearhire": {
      "url": "https://lxvdadoeyghxqyanpyla.supabase.co/functions/v1/mcp"
    }
  }
}
```

Cursor le pedirá iniciar sesión la primera vez que lo use.

## ¿Qué pregunta la página de autorización? {#what-does-the-consent-page-ask}

Antes de que un asistente acceda a su cuenta, ClearHire muestra:

- **Qué aplicación lo solicita** y a dónde lo devolverá.
- **A qué cuenta de ClearHire** se conectará. Debajo verá *¿No es usted? Inicie sesión con otra cuenta de Google*, útil si tiene cuentas personal y laboral.
- **Tres columnas de casillas:** *Qué puede ver*, *Qué puede cambiar* y *Qué puede eliminar*, una fila por área. La eliminación nunca se marca por usted y marcar Cambiar no la activa.
- **Aprobar** y **Denegar**, uno junto al otro.

La página dura diez minutos. Si el tiempo termina, empiece de nuevo desde el asistente; no se habrá compartido nada. Con la [verificación en dos pasos](./two-step-sign-in.md) activada, aprobar pide un código, salvo que el navegador sea de confianza y la aplicación solo solicite lectura. El asistente recibe únicamente las herramientas que autorizó: si solo aprobó lectura, no tendrá forma de cambiar datos.

## ¿Cómo se gestionan las eliminaciones?

Un asistente puede **solicitar** una eliminación; solo usted puede **confirmarla**. Si le pide borrar una candidatura o un recordatorio, le muestra qué se eliminaría y le da un enlace a ClearHire. Allí usted pulsa **Eliminarlo**. Si no lo hace, nada se borra, y se informa al asistente del resultado. Una instrucción escondida en una oferta o un correo pegado no puede convencerlo de vaciar su tablero: el asistente no puede confirmar su propia solicitud.

Si no marcó la casilla de eliminación en la página de autorización, el asistente ni siquiera puede solicitarla.

### Desconectar

Abra **Ajustes → Otras aplicaciones** y revoque la conexión en su fila. El acceso termina en la siguiente solicitud. La lista muestra los permisos de cada aplicación conectada, cuándo se conectó y cuándo se utilizó por última vez.

## ¿Por qué no funciona?

| Lo que ve | Qué hacer |
|---|---|
| El asistente le pide iniciar sesión de nuevo. | Su sesión caducó. Vuelva a entrar en ClearHire desde el asistente. |
| Indica que le falta un permiso. | No se concedió ese permiso. Desconéctelo, vuelva a conectarlo y márquelo en la página de autorización. |
| No puede mover un postulante ni publicar una oferta. | Ninguna herramienta externa puede hacerlo. Hágalo en la aplicación. |
| No puede postularse a una oferta de ClearHire ni retirar una candidatura. | Ambas acciones comunican algo a la empresa y permanecen en la aplicación. |
| ClearHire desapareció de sus herramientas o fallan todas las solicitudes. | Se revocó la conexión. Compruebe Ajustes → Otras aplicaciones y vuelva a conectarla. |
| Una eliminación no produjo ningún cambio. | No se confirmó dentro de ClearHire. Solicítela de nuevo y confírmela. |

El [historial para desarrolladores](./changelog.md) registra los cambios de estas herramientas.

> Creado y mantenido por [el equipo de ClearHire](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
