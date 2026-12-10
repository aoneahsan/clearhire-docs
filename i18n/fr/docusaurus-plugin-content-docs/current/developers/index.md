---
id: index
title: "ClearHire pour les développeurs : votre recherche d’emploi dans vos propres outils"
description: "Retrouvez votre recherche d’emploi ClearHire dans un script, un assistant IA, votre serveur ou un calendrier. Vous activez chaque accès, et aucun ne peut confirmer une expérience professionnelle."
slug: /developers
sidebar_label: Présentation
keywords: [clearhire api, clearhire mcp, clearhire webhooks, clearhire calendar feed, job search api]
last_update:
  date: 2026-12-04
  author: L’équipe ClearHire
---

# ClearHire pour les développeurs

Une recherche d’emploi crée beaucoup de petits enregistrements : la candidature envoyée lundi, le deuxième entretien jeudi, le rappel pour relancer le recruteur si personne ne répond. ClearHire les rassemble dans un tableau. Cette section vous aide à les retrouver aussi ailleurs : un tableur avec chaque candidature et son étape, vos entretiens dans le calendrier du téléphone, ou un assistant capable de répondre à *« Quelles candidatures sont sans réponse depuis deux semaines ? »* sans que vous ouvriez le suivi.

Chaque accès est activé par vous dans **Paramètres → Autres applications** et peut y être fermé.

## De quoi avez-vous besoin ?

| Votre objectif | Utiliser | Ce qu’il peut faire | Commencer par |
|---|---|---|---|
| Lire ou modifier vos candidatures, entretiens et rappels depuis votre code | Une clé d’accès et l’API | Ce que les périmètres de la clé autorisent | [Clés d’accès](./authentication.md), puis [l’API](./api.md) |
| Interroger Claude, ChatGPT, Claude Code ou Cursor sur votre recherche d’emploi | Le serveur MCP | Ce que vous avez approuvé sur la page de consentement | [Assistants IA](./mcp.md) |
| Avertir votre serveur dès qu’une étape change | Des webhooks | Recevoir des événements, rien de plus | [Webhooks](./webhooks.md) |
| Voir les entretiens et rappels dans Google Calendar, Apple Calendar ou Outlook | Un flux de calendrier | Lire uniquement ces deux types d’informations | [Flux de calendrier](./calendar-feed.md) |

## À quoi cela ressemble-t-il sur une semaine ?

Avec une adresse de webhook, un flux de calendrier et un assistant connecté, voici un exemple de semaine :

- **Lundi.** Vous trouvez un poste sur un autre site et l’ajoutez à ClearHire. Votre serveur reçoit `application.created`, avec `source` égal à `external`.
- **Mercredi.** Une entreprise auprès de laquelle vous avez postulé via ClearHire vous fait passer à l’étape `screening`. C’est elle qui effectue ce changement dans ClearHire, mais votre serveur reçoit `application.stage_changed`, car la candidature vous appartient.
- **Jeudi.** La même entreprise programme un entretien. Rien n’arrive dans votre calendrier ou sur votre serveur avant votre acceptation ; l’entretien apparaît alors dans votre [flux de calendrier](./calendar-feed.md).
- **Vendredi.** Vous demandez à votre assistant quelles candidatures sont sans réponse depuis deux semaines ; il lit les étapes et dates auxquelles vous lui avez donné accès.

Toutes les valeurs de `stage` et les cinq phases du tableau auxquelles elles appartiennent sont indiquées sur la page des [webhooks](./webhooks.md).

## À quoi ces accès donnent-ils accès ?

**Votre compte :** candidatures, entretiens, rappels, contacts, CV, alertes emploi et profil. Certaines opérations restent dans l’application, quels que soient les droits accordés ; [la page MCP les détaille](./mcp.md#what-can-an-assistant-do-in-your-clearhire-account).

**Votre entreprise, en lecture seule.** Si vous êtes administrateur ou membre d’une entreprise sur ClearHire, une clé ou un assistant peut lire ses offres et les candidatures reçues. Aucun outil extérieur ne publie d’offre, ne change l’étape d’un candidat et ne modifie l’entreprise. Ces actions restent dans ClearHire et sont effectuées par une personne.

**Jamais** au compte d’une autre personne ni à la confirmation d’un poste. Une personne nommée dans l’entreprise répond à la vérification dans ClearHire ; aucune clé ne peut répondre à sa place.

## Quelles règles s’appliquent à tous ces accès ?

- **Un nouveau compte n’ouvre aucun accès.** Aucune clé, connexion, webhook ou flux n’existe avant que vous le créiez.
- **La suppression n’est jamais implicite.** Le droit d’écrire n’inclut pas celui de supprimer. La suppression possède sa propre permission, non cochée tant que vous ne la cochez pas ; un assistant ne peut rien supprimer avant votre confirmation dans ClearHire.
- **Tous les accès sont visibles.** Paramètres → Autres applications liste chaque clé, application connectée, webhook et flux, avec sa dernière utilisation.
- **Chaque requête est traitée en votre nom**, selon les mêmes règles qui déterminent ce que vous pouvez voir dans l’application.

La [connexion en deux étapes](./two-step-sign-in.md) protège ces accès : lorsqu’elle est activée, un code est demandé pour révéler à nouveau une clé ou approuver une nouvelle connexion. Les changements sont consignés dans le [journal des développeurs](./changelog.md).

> Créé et maintenu par [l’équipe ClearHire](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
