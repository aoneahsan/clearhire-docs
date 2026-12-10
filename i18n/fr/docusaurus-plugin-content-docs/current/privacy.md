---
id: privacy
title: "Résumé de la confidentialité ClearHire : stockage, vérification et export"
description: "Quelles données ClearHire conserve, quels services il utilise, ce que voit une entreprise lors d’une demande de confirmation et comment exporter ou supprimer votre compte."
slug: /privacy
sidebar_label: Confidentialité
---

# Confidentialité sur ClearHire : l’essentiel

ClearHire conserve votre profil, vos CV, candidatures, avis et enregistrements de vérification dans une base Postgres sur Supabase, et vos fichiers téléversés ainsi que vos enregistrements Speak dans FilesHub. Il n’utilise aucun réseau publicitaire tiers. Ses fournisseurs de statistiques fonctionnent pour tout le monde, sans interrupteur dans l’application pour désactiver les statistiques du produit. Cette page est un résumé en langage courant, pas la politique juridique. La politique applicable, y compris ses précisions juridiques sur la conservation, le traitement et vos droits, se trouve dans l’application à l’adresse [clearhire.aoneahsan.com/privacy](https://clearhire.aoneahsan.com/privacy). En cas de différence, c’est cette politique qui prévaut.

## Les données conservées par ClearHire

ClearHire conserve dans une base Postgres sur Supabase les données nécessaires au service, notamment :

- votre [profil](/features/profile-management) : expérience, formation, projets, compétences, langues, certifications et distinctions ;
- les CV que vous créez et leurs réglages ;
- les [candidatures](/features/applications-tracking) suivies et leurs étapes ;
- les [avis](/features/company-reviews) liés à une expérience professionnelle vérifiée ;
- les demandes et confirmations de [vérification](/features/employment-verification) ;
- les analyses de CV et rapprochements avec des offres que vous lancez, conservés jusqu’à la suppression du CV concerné ou de votre compte. Un rapprochement garde la première ligne de l’offre comme titre, jamais l’offre entière.

Les fichiers que vous téléversez (CV, portfolio, photos de profil), ainsi que les enregistrements Speak et leurs transcriptions, sont stockés dans **FilesHub**, et non dans la base de données.

ClearHire conserve aussi des [comptages de vues du profil](/features/analytics). La vue d’une personne non connectée est enregistrée sans aucun identifiant : un événement par consultation, marqué uniquement comme provenant d’une personne non connectée et avec une indication approximative de sa provenance. Rien ne constitue donc un profil du visiteur. Un rechargement ou une visite ultérieure est compté à nouveau.

## Les services utilisés par ClearHire

ClearHire s’appuie sur un nombre limité de fournisseurs :

| Fournisseur | Rôle |
| --- | --- |
| Google Sign-In | Connexion. ClearHire reçoit votre nom, votre adresse e-mail et votre photo de profil, jamais votre mot de passe |
| Supabase | Base de données, authentification et fonctions serveur utilisées par l’application |
| FilesHub | Fichiers téléversés, enregistrements Speak et leurs transcriptions, e-mails transactionnels |
| Cloudflare | Hébergement du site web. Comme tout hébergeur web, il voit l’adresse IP de chaque requête |
| OneSignal | Notifications push, si vous les activez |
| Google Play | Distribution et mises à jour de l’application Android |
| Sentry | Signalement des pannes et erreurs |
| Amplitude | Statistiques du produit : fonctions utilisées et étapes où un parcours est abandonné |
| Microsoft Clarity | Relecture de sessions et cartes thermiques sur les pages accessibles sans connexion. L’enregistrement s’arrête quand vous vous connectez |
| Google Analytics 4 | Statistiques de trafic agrégées : pages consultées, provenance et appareil utilisé |
| Anthropic | Fonctions d’IA : texte que vous envoyez à un outil d’IA (CV à analyser, offre à comparer) et transcriptions Speak. Il n’entraîne pas ses modèles sur ces données |
| Groq | Transcription d’un enregistrement Speak. Il n’entraîne pas ses modèles sur l’audio ou les mots |
| OpenAI | Fournisseur d’IA de secours quand Anthropic est indisponible, et fournisseur de chaque requête d’IA lorsque vous utilisez votre propre clé OpenAI. Il n’entraîne pas ses modèles sur les requêtes API |
| Reconnaissance vocale de votre navigateur | Première transcription d’un enregistrement Speak. Chrome envoie l’audio au service vocal de Google ; ClearHire ne reçoit que les mots |

Cette liste suit le tableau des fournisseurs de la [politique de confidentialité de l’application](https://clearhire.aoneahsan.com/privacy), qui fait foi. Si les deux divergent, cette page n’est plus à jour et la politique prévaut.

ClearHire envoie des e-mails transactionnels par FilesHub, chacun concernant votre compte ou une action que vous avez effectuée : accusés de réception de candidature, alertes que vous avez enregistrées, demandes et réponses de vérification d’emploi, invitations d’équipe et avis de sécurité. Aucun e-mail marketing n’est envoyé. La liste complète figure dans [Notifications et e-mails](/features/notifications).

Ces services permettent à l’application de fonctionner, de comprendre son utilisation et de rester fiable. ClearHire n’utilise **aucun** réseau publicitaire tiers ; les seules promotions sont des annonces internes pour les autres applications du développeur.

## Partage des données de vérification

La [vérification d’emploi](/features/employment-verification) implique deux parties : vous et l’entreprise sollicitée. La personne qui répond voit uniquement le poste concerné, votre note et le document éventuellement joint, sans accès au reste de votre profil. Le document est supprimé à la clôture de la demande. Une confirmation inscrit sur votre expérience le nom, le poste et la date de la personne qui a confirmé. L’entreprise garde sa propre copie de ce qu’elle a confirmé, même si vous supprimez ensuite votre compte. Une demande expirée ou refusée reste entre vous et l’entreprise et n’est jamais montrée aux employeurs dans la recherche de talents.

## Promotions internes uniquement

ClearHire fait uniquement la promotion des autres applications du développeur, notamment au moyen d’une fiche affichée peu après le lancement. Aucun réseau publicitaire tiers n’est utilisé : vos données ne sont ni vendues ni partagées pour cibler des publicités externes.

Les fournisseurs de statistiques cités ci-dessus fonctionnent pour tout le monde, quelles que soient les promotions affichées. Microsoft Clarity enregistre uniquement les sessions sur les pages accessibles sans connexion et s’arrête à la connexion. L’application ne propose pas d’interrupteur pour désactiver les statistiques du produit.

## Vos droits : exporter et supprimer

- **Exporter** votre compte depuis `/settings/export`, dans un fichier JSON ou un dossier lisible de fichiers CSV. La création de l’export ne supprime rien et fonctionne avec toutes les formules.
- **Supprimer** votre compte en trois étapes, dans cet ordre, dès votre confirmation : vos fichiers téléversés, puis votre compte et les données qui doivent être supprimées, puis votre déconnexion. Un compte supprimé ne peut pas être restauré ; les règles de conservation de la politique de confidentialité liée ci-dessus continuent de s’appliquer.
- **Ne plus être trouvable** sans supprimer de données, en désactivant votre profil public et les liens publiés de vos CV.

Le contenu de l’export, ses exclusions et toutes les étapes de suppression sont détaillés dans [Export et suppression des données](/guides/data-export-and-deletion).

## Questions fréquentes

### Cette page est-elle la politique de confidentialité officielle ?
Non. C’est un résumé en langage courant. La politique officielle et applicable se trouve dans l’application à l’adresse [clearhire.aoneahsan.com/privacy](https://clearhire.aoneahsan.com/privacy).

### ClearHire vend-il mes données ou utilise-t-il des réseaux publicitaires ?
Non. ClearHire n’utilise aucun réseau publicitaire tiers et ne présente que des promotions internes pour les applications du développeur.

### Où mes fichiers téléversés sont-ils stockés ?
Ils sont conservés dans FilesHub. Les autres données (profil, CV, candidatures, avis) sont stockées dans la base Supabase.

### ClearHire envoie-t-il mon CV à un fournisseur d’IA ?
Uniquement lorsque vous lancez un outil d’IA. L’analyse de CV et le rapprochement avec une offre envoient le texte à Anthropic, ou à OpenAI si Anthropic est indisponible ou si vous utilisez votre propre clé OpenAI. Anthropic n’entraîne pas ses modèles sur ce texte et OpenAI n’entraîne pas les siens sur les requêtes API. Le résultat est conservé jusqu’à la suppression du CV concerné ou de votre compte.

### Quelles données sont partagées lors d’une vérification ?
La personne chargée de répondre reçoit uniquement le poste visé, votre note et le document éventuellement joint. Ce document est supprimé à la clôture de la demande. Consultez la [vérification d’emploi](/features/employment-verification).

### Comment supprimer mes données ?
Choisissez **Paramètres → Zone sensible → Supprimer mon compte**. La procédure commence en trois étapes dès votre confirmation et ne peut pas être annulée. Exportez d’abord vos données si vous en souhaitez une copie : [Export et suppression des données](/guides/data-export-and-deletion).

> Créé et maintenu par [l’équipe ClearHire](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
