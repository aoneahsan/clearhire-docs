---
id: calendar-feed
title: "Flux de calendrier ClearHire : entretiens et rappels au format ICS"
description: "Abonnez Google Calendar, Apple Calendar ou Outlook à vos entretiens, rappels ou aux deux. Chaque entretien affiche son libellé et l’entreprise."
slug: /developers/calendar-feed
sidebar_label: Flux de calendrier
keywords: [clearhire calendar feed, interview calendar subscription, ics feed, google calendar subscription]
last_update:
  date: 2026-12-04
  author: L’équipe ClearHire
---

# Flux de calendrier

Le flux de calendrier ClearHire est une adresse privée `.ics` qui place vos entretiens, vos rappels ou les deux dans le calendrier que vous utilisez déjà, à côté de vos rendez-vous professionnels et personnels. Créez un flux dans **Paramètres → Autres applications**, copiez son adresse et abonnez-y Google Calendar, Apple Calendar, Outlook ou toute application acceptant un abonnement `.ics`. Le flux est en lecture seule : votre calendrier affiche les données conservées dans ClearHire sans pouvoir les modifier.

## Comment s’abonner ?

1. Dans ClearHire, ouvrez **Paramètres → Autres applications** et choisissez **Créer un flux de calendrier**.
2. Sous *Contenu du flux*, sélectionnez les entretiens, les rappels ou les deux.
3. Copiez l’adresse affichée.
4. Dans votre application de calendrier, ajoutez un calendrier à partir d’une URL. Google Calendar appelle cette option *À partir de l’URL* ; Apple Calendar l’appelle *Nouvel abonnement à un calendrier*. Collez l’adresse.

C’est votre application de calendrier, et non ClearHire, qui décide de la fréquence des vérifications. Certaines vérifient toutes les quelques minutes ; Google Calendar peut prendre plusieurs heures. Le déplacement d’un entretien dans ClearHire peut donc mettre du temps à y apparaître.

## À quoi ressemble un événement ?

**Un entretien** apparaît sous le libellé que vous lui avez donné dans ClearHire, à son heure, avec une fin calculée selon sa durée et le nom de l’entreprise dans sa description. Un deuxième tour que vous avez enregistré forme un événement distinct : un long recrutement apparaît aux dates où les entretiens ont réellement eu lieu.

**Un rappel** apparaît sous son propre libellé au moment prévu, qu’il soit lié à un entretien ou indépendant, comme *les relancer jeudi*.

Deux types d’informations n’apparaissent jamais. Un créneau réservé par une entreprise dans ClearHire reste absent du flux tant que vous ne l’avez pas accepté, comme dans l’API. Vos candidatures, contacts, CV, messages et données côté entreprise sont également absents. Pour connaître les étapes de vos candidatures, utilisez l’[API](./api.md) ou les [webhooks](./webhooks.md).

Chaque réponse contient un `ETag`. Si l’application de calendrier le renvoie dans `If-None-Match`, elle reçoit `304 Not Modified` quand rien n’a changé. Les vérifications fréquentes restent ainsi peu coûteuses des deux côtés.

## L’adresse est-elle secrète ?

Oui. Une application de calendrier ne peut pas envoyer de clé d’accès ; le secret du flux figure donc dans son adresse. Toute personne qui connaît cette adresse peut lire son contenu. C’est pourquoi le flux révèle le moins possible :

- il donne accès en lecture seule aux entretiens et rappels, et à rien d’autre ;
- il n’est pas une clé d’accès et ne fonctionne pas avec l’[API](./api.md) ;
- vous ne pouvez le revoir que selon la même [règle des 10 minutes](./authentication.md#can-you-see-a-key-again) qu’une clé.

Votre formule détermine le nombre de flux que vous pouvez conserver. Paramètres → Autres applications indique combien vous en utilisez.

## Comment arrêter un flux ?

Révoquez-le depuis sa ligne. Son adresse renvoie alors `404`, et votre application de calendrier retire les événements lors de sa prochaine vérification. Si l’adresse a été partagée là où elle ne devait pas l’être, révoquez-la et créez-en une autre. Un flux par application de calendrier permet d’en retirer un sans interrompre les autres.

## Questions fréquentes

### Mon application de calendrier peut-elle modifier un entretien dans ClearHire ?
Non. Le flux est en lecture seule. Déplacez ou annulez l’entretien dans ClearHire ; votre calendrier suivra lors de sa prochaine vérification.

### Pourquoi un entretien réservé par une entreprise manque-t-il ?
Il attend votre réponse. Acceptez-le dans ClearHire pour qu’il entre dans le flux ; si vous le refusez, il n’y apparaîtra jamais.

### Puis-je séparer entretiens et rappels dans deux calendriers ?
Oui. Créez un flux pour les entretiens et un autre pour les rappels, puis abonnez-vous à chacun comme à un calendrier distinct, dans la limite du nombre de flux inclus dans votre formule.

> Créé et maintenu par [l’équipe ClearHire](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
