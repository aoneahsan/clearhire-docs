---
id: changelog
title: "Journal des modifications ClearHire : versions et publications marquantes"
description: "L’historique des versions ClearHire : la reconstruction 2.15.0 publiée sur Google Play le 27 octobre 2026, ses ajouts et retraits, et la série 1.12.x qui l’a précédée."
slug: /changelog
sidebar_label: Journal des modifications
---

# Journal des modifications ClearHire

ClearHire fonctionne sur sa version reconstruite : la version 2.15.0 est arrivée sur Google Play le 27 octobre 2026, l’application web utilise la même version, et aucune donnée des versions précédentes n’a été transférée puisque la reconstruction repose sur une autre base de données. Ce journal présente ses ajouts et retraits, la série 1.12.x antérieure, ainsi que les plateformes que ClearHire ne propose pas : iOS et extension de navigateur. Pour le détail d’une fonction, consultez les [pages consacrées aux fonctions](/features/resume-builder).

## Version actuelle

### 2.15.0 — la reconstruction

La version reconstruite est arrivée sur Google Play sous le numéro 2.15.0 le 27 octobre 2026 ; l’application web utilise la même version. Des notes antérieures l’appelaient 2.0.0 : le numéro a changé pour que son chiffre du milieu corresponde au numéro de version Android. Aucun autre aspect de la publication n’a changé pour cette raison.

> **Cette version remplace le service de données. Les installations existantes repartent d’un compte vide : les données des versions précédentes ne sont pas transférées. Exportez ce dont vous avez besoin avant la mise à jour.**

Voilà le changement essentiel pour les personnes qui utilisaient déjà ClearHire. Il est volontaire, et non dû à une panne : la version 2.0 a été reconstruite sur une autre base, sans migration des anciennes données.

**Ce qui a changé sous le capot :** le produit utilise Supabase, une base Postgres avec sécurité au niveau des lignes, à la place de Firestore. Chaque page a été reconstruite selon un design approuvé plutôt que simplement transférée ; certains écrans se lisent donc différemment même lorsque la fonction est identique.

**Nouvelles fonctions accessibles :**

- **[Vue application mobile](/features/phone-app-view)** : sur téléphone, ClearHire affiche une barre supérieure, une barre d’onglets et une action sous le pouce (octobre 2026).
- **[Demande de formule payante](/features/paid-plans)** : Pro et Team sont demandées dans l’application, puis attribuées au compte par l’équipe ClearHire (octobre 2026).
- **[Défis, badges et niveaux](/features/gamification)** avec un classement facultatif et, pour lever toute ambiguïté, aucune série de jours consécutifs. Les points récompensent une tâche terminée, jamais l’ouverture de l’application.
- **[Annonces système](/features/notifications)** avec trois niveaux de visibilité, dont un impossible à fermer.
- **[Statistiques](/features/analytics)** indiquant la provenance des vues d’un profil, la durée de chaque étape de candidature et les résultats de chaque CV.
- **Programme de parrainage** : lien d’invitation, points et badge pour chaque parrainage confirmé.

**Ce qui a été retiré :** l’[extension de navigateur](/features/browser-extension) ne fait pas partie de ClearHire 2.0. Elle n’a jamais été publiée ; sa page indique les autres moyens d’utiliser le service.

### La série 1.x

**Version 1.12.x, 2026.** Cette série proposait un créateur de CV alimenté par le profil, la vérification d’emploi, la recherche d’offres et le suivi des candidatures, des avis réciproques, des outils de carrière, des défis et des statistiques. L’application web utilise la reconstruction depuis septembre 2026 ; Android l’a rejointe avec la version 2.15.0 le 27 octobre 2026.

L’application Android est disponible sur [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.clearhire), mais la version qui s’y trouve peut être en retard sur l’application web pendant l’examen d’une mise à jour. **La fiche Play fait foi pour connaître la version Android actuellement publiée** : vérifiez-la plutôt que de supposer qu’elle correspond à cette page. Certaines anciennes versions (1.9.0 et 1.9.1) ont été préparées en interne sans jamais être publiées et ne figurent donc pas ici comme des publications.

### Ajouts récents

La version actuelle a ajouté de nouvelles façons de vous informer, une plateforme pour les développeurs et des améliorations internes de distribution :

- **[Notifications dans l’application](/features/notifications)** concernant les changements de statut des candidatures, les résultats de vérification d’emploi, les avis et certaines annonces administratives.
- **[Notifications push facultatives](/features/notifications)** activables dans les paramètres de notification. Elles sont désactivées par défaut et l’application fonctionne entièrement sans elles.
- **[E-mails transactionnels](/features/notifications)** liés à votre compte : accusés de réception de candidature, alertes emploi enregistrées, réponses de vérification, invitations d’équipe et avis de sécurité. Aucun e-mail marketing.
- **[Comptage anonyme des vues du profil](/features/analytics)** : les visiteurs non connectés sont maintenant comptés, une fois par vue de page, sans conserver d’information sur leur identité.
- **Mises à jour à distance sur Android**, pour que des corrections de la couche web atteignent l’application installée sans attendre une publication en magasin.
- **[Visites guidées et Comment fonctionne ClearHire](/features/page-tours-and-walkthrough)** : visite de la page en cours depuis un bouton de l’en-tête et présentation publique du produit en six étapes.
- **[Plateforme pour les développeurs](/developers)**, disponible depuis le 20 novembre 2026 : clés d’accès et API, serveur MCP pour les assistants IA, webhooks, flux de calendrier et connexion en deux étapes. Ses changements figurent dans le [journal des développeurs](/developers/changelog).

## Fonctions disponibles

Les fonctions suivantes sont accessibles aujourd’hui dans ClearHire. Elles sont regroupées par domaine, sans inventer de dates précises.

### Pour les candidats
- **Gestion du profil** en sept sections. Consultez la [gestion du profil](/features/profile-management).
- **Création de CV** à partir du profil, avec aperçu fidèle à la page, six formats d’export du PDF et DOCX au JSON et XML, ainsi qu’un lien de partage révocable. Consultez le [créateur de CV](/features/resume-builder).
- **Vérification d’emploi** en cinq états, selon deux délais : sept jours pour une réponse de l’entreprise et trois pour la vôtre. Consultez la [vérification d’emploi](/features/employment-verification).
- **Recherche d’emploi** filtrable par employeur vérifié, lieu, télétravail, rémunération et niveau, avec recherches et alertes enregistrées. Consultez la [recherche d’emploi](/features/job-search).
- **Suivi des candidatures** en douze étapes et cinq phases de tableau, pour les candidatures envoyées sur ClearHire ou ajoutées depuis ailleurs. Consultez le [suivi des candidatures](/features/applications-tracking).
- **Outils de carrière** : vérification ATS, préparation d’entretien, calculateur de salaire, lettres et guides, souvent sans compte. Quatre outils s’ouvrent plutôt sur ZTools. Consultez les [outils de carrière](/features/career-tools).
- **Défis et niveaux** : cinq défis, huit badges, six niveaux et un classement facultatif, sans série quotidienne. Consultez les [défis et niveaux](/features/gamification).
- **Statistiques** sur quatre écrans ; chaque chiffre est marqué « Mesuré », « Déduit » ou « Non compté ». Consultez les [statistiques](/features/analytics).
- **Plateforme pour les développeurs** : clés d’accès, API `/v1`, serveur MCP pour assistants IA, webhooks et flux de calendrier. Consultez [ClearHire pour les développeurs](/developers) et le [journal des développeurs](/developers/changelog).
- **Notifications et e-mails** : notifications dans l’application, push facultatif et quelques e-mails transactionnels. Consultez les [notifications et e-mails](/features/notifications).

### Pour les entreprises
- **Fiches d’entreprise** avec description, secteur, taille, établissements, logo et couleurs. Une revendication exige une adresse du domaine de l’entreprise ; jusqu’à sa confirmation, seuls la description et le logo peuvent changer.
- **Publication d’offres** avec exigences et fourchettes de salaire.
- **Suivi des candidats**, **recherche de talents** et **vérification côté employeur**. Consultez la page [Pour les entreprises](/features/for-companies).
- **Avis** dans les deux sens, une réponse de chaque côté et aucun score. Consultez les [avis sur les entreprises](/features/company-reviews).

## Plateformes

| Plateforme | État |
| --- | --- |
| Web (PWA) | Disponible sur [clearhire.aoneahsan.com](https://clearhire.aoneahsan.com) |
| Android | Disponible sur [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.clearhire) ; la fiche indique la version publiée |
| iOS | Aucune application créée. Aucune publication prévue ou datée |
| Extension de navigateur | **Retirée en 2.0.** Le prototype 1.x (1.2.0) n’a jamais été publié ; consultez les [extensions de navigateur](/features/browser-extension) |

## Pas encore disponible

- **Application iOS** : il n’existe aucune version iOS. Elle n’est ni en examen ni en bêta et n’a aucune date cible.
- **Extension de navigateur** : le prototype 1.x n’a été publié dans aucun magasin et ne fait **pas partie de ClearHire 2.0**. Consultez les [extensions de navigateur](/features/browser-extension).

Si l’une de ces plateformes est publiée, ce journal et les pages concernées seront actualisés avec le véritable lien du magasin.

## Questions fréquentes

### Quelle est la version de ClearHire ?
Cette documentation décrit la reconstruction, version 2 et suivantes, utilisée par l’application web. Pour la version Android actuellement publiée, consultez la [fiche Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.clearhire). Elle fait foi et peut être en retard sur le web pendant l’examen d’une mise à jour.

### Pourquoi certaines entrées ne portent-elles pas de date ?
Une date est indiquée lorsqu’elle est attestée : 2.15.0 est arrivée sur Google Play le 27 octobre 2026, l’application web utilise la reconstruction depuis septembre 2026 et la plateforme pour les développeurs est disponible depuis le 20 novembre 2026. Les fonctions sans date enregistrée sont regroupées par domaine, sans date inventée.

### iOS fait-il partie de cette version ?
Non. Il n’existe aucune version iOS : elle n’est pas en examen et n’a aucune date cible. ClearHire est disponible sur le web et Android.

### Où signaler un problème ou demander une fonction ?
Contactez l’équipe ClearHire via [aoneahsan.com](https://aoneahsan.com) ou les liens de la [page de l’équipe](/about-the-author).

> Créé et maintenu par [l’équipe ClearHire](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
