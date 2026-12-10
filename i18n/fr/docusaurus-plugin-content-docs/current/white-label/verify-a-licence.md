---
id: verify-a-licence
title: "Vérifier une licence en marque blanche ClearHire par clé ou par domaine"
description: "Vérifiez une copie de ClearHire par clé ou par domaine, et découvrez comment une copie sous licence se contrôle au démarrage ou au retour de l’application Android, ainsi que le comportement en cas d’échec."
slug: /white-label/verify-a-licence
sidebar_label: Vérifier une licence
last_update:
  date: 2026-12-04
  author: L’équipe ClearHire
---

# Vérifier une licence

**Vérifier une licence, c’est demander à notre service de licences, et non au site contrôlé, si une copie de ClearHire est couverte.** Un déploiement qui affirme posséder une licence ne fournit qu’une déclaration. La [page de vérification](https://clearhire.aoneahsan.com/verify-license) donne la réponse.

## Vérifier avec une clé de licence

Collez la clé, qui commence par `CLEARHIRE-WL-`. La réponse est l’une des suivantes :

| Réponse | Signification |
| --- | --- |
| Valide | La clé est active et couvre les domaines indiqués |
| Installation en attente | La licence a été achetée, mais la copie n’est pas encore déployée |
| Révoquée | La licence a été retirée ; une copie qui l’utilise n’est pas autorisée |
| Introuvable | Aucune licence ne correspond à cette clé |
| Clé invalide | Le texte ne correspond pas au format d’une clé ClearHire |

## Vérifier avec un domaine

Collez le domaine où fonctionne la copie, par exemple `careers.example.org`. Le service lit le fichier de licence public de ce site à l’adresse `/.well-known/clearhire-white-label-license.json` par HTTPS, puis vérifie la clé qu’il contient. Il répond *sous licence*, *domaine incorrect*, *révoquée*, *licence invalide*, *fichier de licence absent* ou *site inaccessible*.

## Informations affichées par la réponse

Seules les informations qu’un inconnu peut voir sans risque sont affichées : titulaire de la licence, domaines, plateformes, date d’émission, date de fin des mises à jour et statut. Jamais d’adresse e-mail, de numéro de téléphone ou de prix. Une licence active renvoie aussi vers son certificat public en PDF.

## Questions fréquentes

### Peut-on falsifier le fichier de licence ?
N’importe qui peut publier un fichier, mais sa clé est vérifiée dans nos registres et ne couvre que les domaines pour lesquels elle a été émise. Un fichier copié sur un autre domaine produit la réponse *domaine incorrect*.

### Une copie sous licence se vérifie-t-elle elle-même ?
Oui. Chaque copie sous licence interroge le service de licences à son démarrage ; l’application Android le fait aussi chaque fois qu’elle revient au premier plan. Elle n’utilise jamais de minuteur. La requête dispose de cinq secondes. Seule une réponse indiquant une clé révoquée, inconnue, mal formée ou non valable pour l’adresse arrête la copie : un avis plein écran renvoie à la page de vérification avec la clé préremplie, sans supprimer de données. En cas d’erreur réseau, de délai dépassé ou d’erreur serveur, la copie continue de fonctionner et vérifie de nouveau la fois suivante.

### Le site officiel de ClearHire effectue-t-il cette vérification ?
Non. Elle est désactivée dans la version officielle de ClearHire, qui n’envoie aucune requête. Elle n’est activée que dans la compilation d’une copie sous licence, qui contient sa propre clé.

> Créé et maintenu par [l’équipe ClearHire](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
