---
id: two-step-sign-in
title: "Comprendre la connexion en deux étapes de votre compte ClearHire"
description: "La connexion en deux étapes de ClearHire utilise une application d’authentification et des codes de secours à usage unique. Elle peut mémoriser un navigateur pendant 30 jours et est obligatoire pour les administrateurs."
slug: /developers/two-step-sign-in
sidebar_label: Connexion en deux étapes
keywords: [clearhire two-step sign-in, two-factor authentication, authenticator app, recovery codes]
last_update:
  date: 2026-12-29
  author: L’équipe ClearHire
---

# Connexion en deux étapes

Après votre connexion avec Google, la connexion en deux étapes demande un code à six chiffres fourni par une application d’authentification. Votre compte ClearHire contient les postes confirmés par des entreprises et vos candidatures en cours. Lorsque cette protection est active, une personne qui accède à votre compte Google ne peut toujours pas entrer dans ClearHire sans votre téléphone. Vous choisissez de l’activer pour votre compte personnel. Pour les comptes administrateurs, elle est obligatoire.

## Comment l’activer ?

1. Ouvrez **Paramètres → Sécurité**.
2. Scannez le code QR avec une application d’authentification : Google Authenticator, Microsoft Authenticator, 1Password, Bitwarden ou toute autre application produisant des codes à six chiffres. Si vous ne pouvez pas scanner le code, saisissez la clé affichée en dessous.
3. Saisissez le code affiché par l’application. Dès que ClearHire l’accepte, la connexion en deux étapes est active.

## À quoi servent les codes de secours ?

À l’activation, un jeu de **codes de secours** s’affiche une seule fois. Ce sont vos clés de réserve si votre téléphone est perdu, effacé ou remplacé. Téléchargez-les ou copiez-les ailleurs que sur ce téléphone.

- Chaque code permet une seule connexion à la place du code de l’application.
- La connexion en deux étapes reste active après l’utilisation d’un code de secours. Un nouveau code sera demandé à la connexion suivante.
- Créer un nouveau jeu remplace l’ancien : les anciens codes cessent de fonctionner. Un code actuel est demandé au préalable.

## Que fait « Mémoriser ce navigateur » ?

Après la saisie du code, l’écran de connexion propose de **mémoriser ce navigateur pendant 30 jours**. La case est décochée par défaut et le reste jusqu’à ce que vous la cochiez.

| Votre choix | À la prochaine connexion |
|---|---|
| Case décochée | ClearHire demande de nouveau un code |
| Case cochée | Ce navigateur sur cet appareil n’exige pas de code pendant 30 jours. Les autres navigateurs et appareils continuent de le demander |

La déconnexion met fin à cette mémorisation pour le navigateur concerné ; désactiver la connexion en deux étapes oublie tous les navigateurs mémorisés. **Paramètres → Sécurité** les liste avec la date de mémorisation et d’expiration, et permet d’en retirer un ou tous.

Même mémorisé, un navigateur demande un code pour afficher une clé d’accès ou le secret d’un webhook, modifier la connexion en deux étapes et ouvrir le panneau administrateur.

## Dans quels autres cas un code est-il demandé ?

- **Afficher à nouveau une clé, le secret d’un webhook ou une adresse de flux.** Consultez les [clés d’accès](./authentication.md#can-you-see-a-key-again).
- **Autoriser une nouvelle application ou un assistant IA** sur la page de consentement. Consultez les [assistants IA](./mcp.md#what-does-the-consent-page-ask).
- **Désactiver la connexion en deux étapes.** Sa désactivation exige un code actuel.

## Vous avez perdu votre téléphone et vos codes ?

Écrivez à l’équipe ClearHire à [aoneahsan@gmail.com](mailto:aoneahsan@gmail.com), depuis l’adresse utilisée pour vous connecter à votre compte. Avant de désactiver la connexion en deux étapes d’un compte, l’équipe vérifie qu’il vous appartient réellement. Cela prend volontairement plus de temps qu’un code de secours : un inconnu devrait passer le même contrôle.

## Les administrateurs doivent-ils l’utiliser ?

Oui. Personne n’ouvre le panneau administrateur ClearHire sans avoir saisi un code dans la session en cours. Un navigateur mémorisé ne suffit pas.

> Créé et maintenu par [l’équipe ClearHire](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
