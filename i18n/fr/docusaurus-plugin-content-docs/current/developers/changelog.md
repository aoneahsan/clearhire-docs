---
id: changelog
title: "Journal des développeurs ClearHire : changements de l’API v1"
description: "Les changements de l’API v1 de ClearHire, du serveur MCP, des webhooks, du flux de calendrier et de la connexion en deux étapes, du plus récent au plus ancien."
slug: /developers/changelog
sidebar_label: Journal des développeurs
keywords: [clearhire api changelog, clearhire api changes, api versions, idempotency-key]
last_update:
  date: 2026-12-04
  author: L’équipe ClearHire
---

# Journal des développeurs

Cette page énumère les changements de l’API ClearHire, du serveur MCP, des webhooks, du flux de calendrier et de la connexion en deux étapes, du plus récent au plus ancien. Deux événements sont enregistrés : le lancement du 20 novembre 2026 et l’ajout de l’en-tête `Idempotency-Key` six jours plus tard. La version de l’API figure dans son adresse, `/v1`, et le [fichier OpenAPI](./api.md#where-is-the-full-reference) décrit toujours la version à laquelle il appartient.

## 26 novembre 2026

- **Chaque route de création accepte un en-tête `Idempotency-Key`.** Il est facultatif : toute chaîne unique de 1 à 128 caractères imprimables convient. Pendant 24 heures, une nouvelle tentative avec la même clé et le même corps renvoie le premier enregistrement au lieu d’en créer un second, avec l’en-tête `Idempotent-Replayed: true`. La même clé avec un autre corps, ou pendant l’exécution de la première requête, renvoie `409` ; une clé mal formée renvoie `400`. Les clés sont séparées par clé d’accès ou application connectée : une même chaîne envoyée avec deux identifiants différents constitue deux clés distinctes.
- Son utilité : si un script enregistre une candidature puis dépasse son délai d’attente, il peut réessayer sans créer deux copies du même poste dans votre [tableau de candidatures](/features/applications-tracking).

## 20 novembre 2026

- Clés d’accès dans **Paramètres → Autres applications**, API `/v1` et fichier OpenAPI, [serveur MCP](./mcp.md) pour assistants IA, [webhooks](./webhooks.md) pour candidatures, entretiens, rappels et alertes emploi, [flux de calendrier](./calendar-feed.md) pour entretiens et rappels, et [connexion en deux étapes](./two-step-sign-in.md) dans **Paramètres → Sécurité**.
- Les administrateurs et membres d’une entreprise peuvent lire ses offres et les candidatures reçues. Aucun système extérieur à l’application ne peut publier une offre, faire avancer un candidat ou modifier l’entreprise.
- Aucune route, aucun événement et aucun outil ne peut confirmer un enregistrement d’emploi. Une personne nommée dans l’entreprise doit répondre dans ClearHire.

## Où trouver les autres changements ?

- **L’application elle-même :** le [journal principal](/changelog) décrit les changements visibles par les utilisateurs de ClearHire.
- **Les routes et champs actuels :** le [fichier OpenAPI](./api.md#where-is-the-full-reference) est généré à partir de la même source que l’API ; il ne peut donc pas être en retard sur elle.

> Créé et maintenu par [l’équipe ClearHire](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
