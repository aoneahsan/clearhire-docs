---
id: setup-and-updates
title: "Marque blanche ClearHire : installation, publications et renouvellements"
description: "Comment une copie ClearHire en marque blanche est mise en ligne sur votre domaine, reçoit les publications web et Android, puis renouvelle ses mises à jour pour trois, six ou douze mois."
slug: /white-label/setup-and-updates
sidebar_label: Installation et mises à jour
last_update:
  date: 2026-12-04
  author: L’équipe ClearHire
---

# Installation, mises à jour et renouvellements

**L’installation couvre la période entre le paiement et la première connexion de vos utilisateurs ; les mises à jour maintiennent ensuite votre copie à jour.** Cette page décrit les deux dans leur ordre réel.

## Du paiement à une copie en ligne

1. **Nous vous écrivons** pour convenir du domaine, du logo et des couleurs avant tout déploiement.
2. **Nous déployons votre copie** sur votre domaine, sous votre nom, et y publions son fichier de licence à l’adresse `/.well-known/clearhire-white-label-license.json`.
3. **La clé de licence devient active.** Jusque-là, elle indique *installation en attente* sur la [page de vérification](https://clearhire.aoneahsan.com/verify-license). C’est l’état attendu, pas une erreur.

Vous payez par virement bancaire sur notre compte Wise et transmettez la référence du virement depuis la page de paiement. La licence est émise après confirmation de sa réception. La page affichée au retour du paiement ne donne aucun droit à elle seule ; la clé de licence arrive par e-mail.

## Ce qui compte comme une mise à jour

| Inclus | Distinct |
| --- | --- |
| Corrections, correctifs de sécurité et fonctions ajoutées à ClearHire, déployés sur votre copie | Modifications propres à votre organisation, qui relèvent des [travaux sur mesure](https://clearhire.aoneahsan.com/white-label/custom-work) |
| Nouvelles versions de l’application Android, si votre licence comprend la plateforme mobile | Votre domaine, vos comptes des magasins d’applications et les services payants que vous ajoutez |

## Comment ClearHire publie une version

Voici le fonctionnement actuel de ClearHire sur le web et dans son application Android.

- **Sur le web**, une nouvelle version prend le relais dès que le navigateur l’a reçue. Une page ouverte depuis moins de dix secondes se recharge immédiatement. Une page ouverte depuis plus longtemps continue de fonctionner et adopte la version au prochain lien, afin de ne pas perdre un formulaire à moitié rempli.
- **Sur Android**, une modification de la couche web arrive à distance. Une version exigeant un binaire plus récent passe par la mise à jour intégrée de Google Play ; la page du magasin s’ouvre si aucune des deux méthodes ne peut démarrer.
- **Chaque publication porte un niveau et une raison.** Une publication urgente arrête immédiatement une ancienne version et affiche la raison. Une publication normale affiche d’abord un avis et arrête l’ancienne version à son prochain démarrage. Si l’enregistrement de publication ne peut pas être lu, l’application s’ouvre quand même, sauf si un démarrage précédent avait déjà constaté que cette version était dépassée.

## Les six mois inclus

Chaque licence et chaque rachat comprennent six mois de mises à jour du produit, à compter de la date d’achat. À leur terme, votre déploiement continue de fonctionner sur sa dernière version. Rien n’est désactivé.

## Renouveler

Depuis la [page des mises à jour](https://clearhire.aoneahsan.com/white-label/updates), indiquez votre clé de licence et l’adresse e-mail à laquelle elle a été émise pour ajouter trois, six ou douze mois. Le renouvellement commence à la date la plus tardive entre aujourd’hui et la fin de vos mises à jour actuelles : une période déjà payée n’est jamais raccourcie. Les prix de renouvellement figurent sur cette page et proviennent de notre service de licences.

## Questions fréquentes

### Peut-on changer de domaine après le paiement ?
Oui, avant le déploiement : répondez à l’e-mail d’installation avec le nouveau domaine. La licence sera émise pour le domaine sur lequel votre copie fonctionne réellement.

### Que se passe-t-il si nous ne renouvelons pas ?
Votre copie continue de fonctionner sur sa dernière version. Un renouvellement ultérieur rétablit les mises à jour à partir de sa date de début.

### L’acheteur du code source reçoit-il aussi des mises à jour ?
Oui. Le rachat comprend six mois de mises à jour, et l’acheteur peut ensuite les renouveler.

> Créé et maintenu par [l’équipe ClearHire](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
