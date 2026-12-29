---
id: two-step-sign-in
title: "Cómo funciona la verificación en dos pasos de su cuenta de ClearHire"
description: "La verificación en dos pasos utiliza una aplicación de autenticación y códigos de recuperación de un solo uso. Puede recordar un navegador durante 30 días y es obligatoria para los administradores."
slug: /developers/two-step-sign-in
sidebar_label: Verificación en dos pasos
keywords: [verificación en dos pasos clearhire, autenticación de dos factores, aplicación de autenticación, códigos de recuperación]
last_update:
  date: 2026-12-29
  author: El equipo de ClearHire
---

# Verificación en dos pasos

Después de iniciar sesión con Google, la verificación en dos pasos le pide un código de seis dígitos de una aplicación de autenticación. Su cuenta de ClearHire contiene los puestos confirmados por empresas y todas sus candidaturas en curso. Con esta protección activada, alguien que consiga entrar en su cuenta de Google todavía necesitará el código de su teléfono para acceder a ClearHire. En su cuenta personal es opcional. En las cuentas de administración es obligatoria.

## ¿Cómo se activa?

1. Abra **Ajustes → Seguridad**.
2. Escanee el código QR con una aplicación de autenticación: Google Authenticator, Microsoft Authenticator, 1Password, Bitwarden u otra que genere códigos de seis dígitos. Si no puede escanearlo, introduzca la clave que aparece debajo.
3. Introduzca el código de la aplicación. Cuando ClearHire lo acepte, la verificación en dos pasos quedará activada.

## ¿Para qué sirven los códigos de recuperación?

Al activar la función se muestra una serie de **códigos de recuperación**, una sola vez. Son una llave de reserva por si pierde, restablece o sustituye el teléfono. Descárguelos o cópielos en un lugar distinto del teléfono.

- Cada código permite iniciar sesión una vez, en lugar de un código de la aplicación.
- La verificación en dos pasos sigue activada después de usar uno. El siguiente inicio de sesión volverá a pedir un código.
- Crear una serie nueva sustituye la anterior y desactiva los códigos antiguos. Primero se le pedirá un código vigente.

## ¿Qué hace «Recordar este navegador»?

Después de introducir un código, la pantalla de acceso ofrece **recordar este navegador durante 30 días**. La casilla empieza desmarcada y solo cambia si usted la marca.

| Si la deja | En el siguiente inicio de sesión |
|---|---|
| Desmarcada | ClearHire vuelve a pedir un código. |
| Marcada | Este navegador de este dispositivo omite el código durante 30 días. Los demás navegadores y dispositivos siguen pidiéndolo. |

Cerrar sesión termina ese recuerdo en el navegador. Desactivar la verificación en dos pasos borra todos los navegadores recordados. **Ajustes → Seguridad** muestra cada uno, cuándo se recordó y cuándo caduca, y permite olvidar uno o todos.

Incluso un navegador recordado pide un código para mostrar una clave de acceso o un secreto de webhook, cambiar la propia verificación en dos pasos o abrir el panel de administración.

## ¿En qué otros casos se pide un código?

- **Volver a mostrar una clave, un secreto de webhook o la dirección de un calendario.** Consulte [Claves de acceso](./authentication.md#can-you-see-a-key-again).
- **Aprobar una aplicación o asistente de IA nuevo** en la página de autorización. Consulte [Asistentes de IA](./mcp.md#what-does-the-consent-page-ask).
- **Desactivar la verificación en dos pasos.** Para hacerlo se requiere un código vigente.

## ¿Perdió el teléfono y los códigos?

Escriba al equipo de ClearHire a [aoneahsan@gmail.com](mailto:aoneahsan@gmail.com) desde la dirección con la que entra en su cuenta. Antes de desactivar la verificación en dos pasos, el equipo comprueba que la cuenta realmente es suya. Tarda más que usar un código de recuperación deliberadamente: es la misma comprobación que tendría que superar un desconocido.

## ¿Es obligatoria para los administradores?

Sí. Nadie puede abrir el panel de administración de ClearHire sin introducir un código durante esa sesión. Allí no cuenta haber recordado el navegador.

> Creado y mantenido por [el equipo de ClearHire](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
