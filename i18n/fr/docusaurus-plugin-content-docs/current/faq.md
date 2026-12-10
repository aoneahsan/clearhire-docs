---
id: faq
title: "FAQ ClearHire : demandes de formule, délais, export et points"
description: "Des réponses sur ClearHire : demander Pro sans formulaire bancaire, comprendre les délais de vérification, exporter vos données, utiliser les calendriers et gagner des points."
slug: /faq
sidebar_label: FAQ
---

# Questions fréquentes sur ClearHire

Cette FAQ complète la [page de questions de l’application](https://clearhire.aoneahsan.com/faq) : comment demander une formule payante sans formulaire bancaire, pourquoi une entreprise dispose de sept jours pour répondre à une demande de vérification et une personne de trois, ce que contient le fichier d’export et comment accéder à votre recherche d’emploi depuis un script, un calendrier ou un assistant IA. Vous découvrez ClearHire ? Commencez par [sa présentation](/intro).

## Formules et paiement

### Comment obtenir Pro ou Team sans formulaire bancaire ?
Vous en faites la demande. Dans Paramètres → Formule, les cartes Pro et Team proposent **Demander cette formule**, avec **Demander la formule mensuelle** à côté. La carte affiche ensuite **Demandée le** et la date. Un administrateur attribue la formule à votre compte ; la carte indique alors **Accordée le**. Si la réponse est négative, elle l’indique et vous pouvez faire une nouvelle demande. La procédure complète figure dans [Demander une formule payante](/features/paid-plans).

### Les entreprises paient-elles quelque chose ?
Pas pour figurer dans l’annuaire, publier des offres ou répondre à une demande de vérification. La fiche d’entreprise est gratuite et le restera, sans formule d’entreprise ni placement sponsorisé ; les annonces sont illimitées avec Free. La seule fonction payante destinée aux entreprises est la recherche de talents : trouver des candidats grâce aux expériences confirmées par une entreprise, enregistrer des recherches, créer des sélections et demander un contact. Elle exige Pro ou Team. Consultez [ClearHire pour les entreprises](/features/for-companies).

## Délais de vérification

### Pourquoi l’entreprise a-t-elle sept jours et la personne trois ?
Elles ne répondent pas à la même question. L’entreprise doit parfois retrouver des dossiers vieux de plusieurs années : une demande que vous lui envoyez reste ouverte sept jours. Une personne doit confirmer une information qui la concerne et qu’elle connaît déjà : lorsqu’une entreprise crée un enregistrement à votre sujet, vous avez trois jours pour répondre. La [vérification d’emploi](/features/employment-verification) explique les deux délais et les cinq états possibles.

### Que puis-je faire pendant qu’une demande attend une réponse ?
Envoyer un rappel, au plus une fois toutes les 24 heures, sans repousser la date limite. Vous pouvez aussi l’annuler : le poste redevient « Non déclaré » et aucune trace ne reste chez l’entreprise. Ou simplement attendre. Il n’y a volontairement pas d’accusé de lecture : vous voyez la date d’envoi et le temps restant, mais pas qui a ouvert la demande avant qu’une personne réponde.

### Comment un poste confirmé apparaît-il dans un CV DOCX ?
Avec la mention « Confirmé par », le nom de l’entreprise et la date. Word ne peut pas transporter le lien vers l’enregistrement. Le lecteur ne peut donc vérifier cette mention qu’à partir du lien de partage de votre CV, seul format capable d’apporter une preuve. Le [créateur de CV](/features/resume-builder) présente les six formats d’export.

## Vos données

### Que contient l’export de données ?
Paramètres → Zone sensible → **Exporter mes données** ouvre `/settings/export`, où le fichier est constitué dans votre navigateur. Choisissez **JSON · complet**, enregistré sous un nom commençant par `clearhire-export-` suivi de la date, ou **Dossier lisible** : une archive `.zip` contenant un `README.html` et un CSV par table non vide. Cet export ne décompte aucune limite mensuelle d’export et vous seul pouvez le produire ; aucun écran administrateur ne le propose. La page [export et suppression des données](/guides/data-export-and-deletion) détaille son contenu.

### Que se passe-t-il si la suppression de mon compte s’arrête en cours de route ?
La suppression se fait en trois étapes, dans cet ordre : vos fichiers téléversés, puis votre compte et les données qui doivent être supprimées, puis votre déconnexion sur cet appareil. Si l’étape des fichiers échoue, certains peuvent déjà avoir disparu, mais votre compte reste accessible pour réessayer. L’étape en base de données s’achève entièrement ou ne change rien. En cas d’échec, la page de suppression indique l’étape concernée, propose **Réessayer la suppression** et fournit une adresse e-mail pour permettre de la terminer manuellement.

## Autres applications

### Puis-je transférer mes candidatures dans un tableur ou mon propre code ?
Oui. Créez une clé d’accès dans Paramètres → Autres applications et appelez l’API. La clé ne permet que les opérations autorisées par ses périmètres ; la suppression exige une permission distincte que vous cochez vous-même. Pour être averti sans interroger l’API, un [webhook](/developers/webhooks) informe votre serveur dès qu’une étape change. Les deux méthodes sont présentées dans [ClearHire pour les développeurs](/developers).

### Puis-je voir mes entretiens dans Google Calendar ou Outlook ?
Oui. Un [flux de calendrier](/developers/calendar-feed) affiche vos entretiens et rappels dans Google Calendar, Apple Calendar ou Outlook. Il ne lit que ces deux types d’informations.

### Claude ou ChatGPT peuvent-ils lire ma recherche d’emploi ?
Oui, une fois connectés au [serveur MCP de ClearHire](/developers/mcp) et après votre autorisation sur la page de consentement. Claude, ChatGPT, Claude Code et Cursor peuvent s’y connecter. L’assistant agit en votre nom, ne peut rien supprimer tant que vous ne confirmez pas l’opération dans ClearHire et ne peut jamais répondre à une demande de vérification.

## L’application elle-même

### ClearHire utilise-t-il des séries de jours consécutifs ?
Non. Vous gagnez des points en terminant un défi, jamais en ouvrant simplement l’application. Il n’y a aucune série à interrompre et les points ne diminuent pas avec le temps. Une correction datée par un administrateur peut réduire vos points et modifier votre niveau ; elle apparaît dans votre historique. La page [défis, badges et niveaux](/features/gamification) explique le reste.

### Pourquoi ClearHire ressemble-t-il à une application sur mon téléphone ?
La disposition est choisie avant l’affichage de la page. Un navigateur sur téléphone tactile de 767 px de large au maximum, ainsi que l’application Android, utilisent la [vue application mobile](/features/phone-app-view) : barre supérieure, barre d’onglets et action accessible sous le pouce. Une fenêtre d’ordinateur simplement rétrécie garde la disposition web.

### Comment visiter la page où je me trouve ?
Choisissez **Visiter cette page** dans l’en-tête. La visite explique les éléments un à un ; vous pouvez l’arrêter à chaque étape. Son étape figure dans l’adresse, ce qui permet d’ouvrir directement une étape par un lien. La page des [visites guidées](/features/page-tours-and-walkthrough) énumère les pages concernées.

### Existe-t-il une application iOS ou une extension de navigateur ?
Non. Il n’existe ni version iOS ni date annoncée pour une telle version ; sur iPhone ou iPad, utilisez l’application web dans Safari. Une extension a été prototypée dans la série 1.x, sans jamais être publiée, puis abandonnée lors de la reconstruction. La page [extensions de navigateur](/features/browser-extension) indique les autres moyens d’utiliser le service.

### Quelle version est actuellement disponible ?
La reconstruction est arrivée sur Google Play en version 2.15.0 le 27 octobre 2026, avec une nouvelle base de données et sans transfert depuis les versions précédentes. Le [journal des modifications de ClearHire](/changelog) présente les ajouts et retraits. La fiche Play indique la version Android publiée aujourd’hui.

## Qui crée ClearHire ?

### Qui a créé ClearHire ?
ClearHire est créé et maintenu par un développeur indépendant, l’équipe ClearHire. Découvrez [l’équipe](/about-the-author).

> Créé et maintenu par [l’équipe ClearHire](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
