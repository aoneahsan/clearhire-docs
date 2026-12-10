---
id: data-export-and-deletion
title: "Exporter et supprimer vos données ClearHire : JSON, CSV, trois étapes"
description: "ClearHire exporte votre compte en un fichier JSON ou un dossier de CSV, sans rien supprimer. La suppression commence dès votre confirmation et suit trois étapes définitives."
slug: /guides/data-export-and-deletion
sidebar_label: Exporter et supprimer vos données
---

# Exporter ou supprimer vos données ClearHire

Si vous voulez quitter ClearHire avec une copie de vos données, exportez-les avant de supprimer le compte. L'export
est préparé dans votre navigateur à l'adresse `/settings/export`, sous forme de fichier JSON ou de dossier de CSV
lisibles, sans rien effacer. La suppression commence immédiatement et suit trois étapes : fichiers envoyés,
compte et données à supprimer, puis déconnexion. Rien ne peut être récupéré ensuite. Si vous souhaitez seulement
ne plus être visible, désactivez votre profil public et les liens de CV publiés ; ce choix est réversible.

## Exporter vos données

1. Ouvrez **Réglages**, puis **Zone sensible**, et choisissez **Exporter mes données**. La page
   `/settings/export` s'ouvre.
2. Choisissez un format :
   - **JSON · complet** : tous les champs dans un fichier lisible par une machine, nommé
     `clearhire-export-YYYY-MM-DD.json`. C'est la copie à conserver.
   - **Dossier lisible** : archive `clearhire-export-YYYY-MM-DD.zip` contenant `README.html` et un CSV pour chaque
     tableau non vide. Elle s'ouvre sans logiciel particulier, mais certaines valeurs imbriquées y perdent des
     détails.
3. Choisissez **Préparer mon fichier**. Le navigateur le crée et l'enregistre dans vos téléchargements. Aucune copie
   n'est envoyée ailleurs ; il n'y a donc aucun lien à faire expirer.

L'export de données n'utilise pas votre limite d'export de CV. Vous seul pouvez le produire : personne chez
ClearHire ne peut le faire pour vous, aucun panneau d'administration ne le propose et la personne qui paie votre
place dans un espace Team ne peut pas exporter vos données.

**Ce que contient le fichier :** votre profil et vos préférences ; les sept sections du profil (expérience,
études, projets, compétences, langues, certifications et distinctions) ; vos CV et lettres de motivation ; les
éléments et liens du portfolio, ainsi que les CV vidéo ; vos candidatures et alertes d'emploi ; vos résultats
d'outils enregistrés et vos utilisations de l'IA ; vos dossiers d'emploi, leur état de confirmation et le motif
d'un éventuel refus par l'entreprise ; le résultat et la date d'une vérification d'identité ; les messages que
vous avez envoyés ; les avis que vous avez rédigés ; et vos compteurs d'utilisation.

**Ce qu'il ne contient pas :** les messages reçus d'autrui, qui appartiennent à leur auteur ; les réponses
d'entreprises à vos avis et les avis écrits par d'autres ; les notes internes d'une entreprise sur ses décisions ;
et les documents de vérification d'identité, qui ne sont jamais exportés. Vous pouvez encore lire les messages et
avis dans l'application : copiez avant la suppression ce dont vous aurez besoin.

## Conserver ce que l'export ne peut pas emporter

- **Vos CV sous forme de fichiers.** Exportez chaque CV voulu en PDF ou DOCX ; consultez le guide
  [Exporter un CV en PDF ou DOCX](/guides/export-resume-pdf-docx). L'offre Gratuite permet actuellement un nombre
  illimité d'exports de CV ; l'export des données est compté séparément.
- **Vos dossiers contresignés.** Notez-les. Leurs identifiants publics cesseront de fonctionner après leur
  suppression.
- **Les messages du forum et les avis sur des entreprises que vous voulez retirer.** Supprimez-les d'abord.
  Après la suppression du compte, leur texte restera sans lien avec vous.

## Supprimer votre compte

Deux chemins mènent à la même suppression :

- **Réglages → Zone sensible → Supprimer mon compte.** Saisissez `DELETE`, puis choisissez
  **Supprimer définitivement**.
- **La [page de suppression des données](https://clearhire.aoneahsan.com/data-deletion)** dans l'application.
  Elle vous demande de vous connecter pour identifier votre compte, présente ce qui sera détruit et exige la
  saisie de `DELETE` avant d'activer le bouton.

La suppression suit ensuite trois étapes, affichées au fur et à mesure :

1. **Fichiers envoyés.** Si cette étape échoue, certains fichiers peuvent déjà avoir disparu. Votre compte reste
   disponible pour réessayer.
2. **Compte et données à supprimer.** Cette étape se termine entièrement ou ne fait rien. Si elle échoue, les
   fichiers envoyés sont supprimés, mais le compte et les autres données restent.
3. **Déconnexion de cet appareil.**

Si l'une des étapes de suppression échoue, votre compte existe encore et vous restez connecté. Sur la page de
suppression, **Réessayer la suppression** la relance. Si une deuxième tentative échoue, la page fournit une adresse
e-mail pour demander une fin manuelle. Vous n'avez plus accès à votre compte Google ? Sous *Si vous ne pouvez pas
vous connecter*, choisissez **Envoyer une demande de suppression par e-mail**. On pourra vous demander une
information que seul le titulaire du compte connaît.

## Ce qui reste après la suppression

- **Messages et commentaires du forum** : ils restent, avec « Utilisateur supprimé » comme auteur. Les enlever
  priverait les réponses de leur contexte.
- **Avis sur des entreprises** : ils restent sans lien avec votre compte. Supprimer un compte n'efface pas
  l'historique des avis sur un employeur. Supprimez un avis précis avant le compte si vous voulez retirer son texte.
- **Deux types de dossiers d'audit** : les contestations de vérification d'identité, conservées jusqu'à deux ans
  pour prévenir la fraude, et les signalements d'abus ou de messages, conservés pour la modération. Aucun ne
  contient votre profil.
- **Dossiers propres à une entreprise** : si une entreprise a contresigné un poste, elle conserve dans ses
  systèmes son propre dossier de confirmation. ClearHire ne peut pas supprimer les fichiers d'un ancien employeur.
- **Messages d'autres personnes** : votre côté des conversations est supprimé ; ce que l'autre personne a
  écrit reste dans son compte.

Le [résumé sur la confidentialité](/privacy) décrit les données conservées et les prestataires concernés. Les règles
applicables figurent dans la politique de confidentialité de l'application à
[clearhire.aoneahsan.com/privacy](https://clearhire.aoneahsan.com/privacy).

## Questions fréquentes

### Puis-je récupérer mon compte après sa suppression ?
Non. ClearHire ne prévoit ni période de récupération ni restauration depuis une sauvegarde. Exportez ce que vous
voudrez garder avant de commencer.

### Désinstaller l'application Android supprime-t-il mon compte ?
Non. La désinstallation retire seulement l'application du téléphone. La suppression du compte fonctionne de la
même façon depuis l'application et le site web.

### Faut-il tout supprimer pour ne plus apparaître dans la recherche ?
Non. Désactivez votre profil public et vos liens de CV publiés. Vous pourrez les réactiver. La suppression du
compte, elle, est définitive.

### L'export change-t-il quelque chose dans mon compte ?
Non. Créer une copie ne supprime rien, ne désactive aucun lien et n'enlève à aucune entreprise la confirmation
qu'elle vous a donnée.

### Que se passe-t-il si la suppression s'arrête en cours de route ?
La page indique l'étape qui a échoué et votre compte existe encore. Certains fichiers peuvent déjà avoir été
supprimés ; réessayez pour terminer. Les [questions fréquentes ClearHire](/faq) donnent la version courte.

> Créé et entretenu par [l'équipe ClearHire](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
