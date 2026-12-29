---
id: authentication
title: "Clés API ClearHire : six groupes de permissions et règle des 10 minutes"
description: "Les clés d’accès ClearHire couvrent votre compte en six groupes de permissions, ne sont révélées que dans les 10 minutes suivant une nouvelle connexion et expirent au bout d’un an dès qu’elles peuvent écrire."
slug: /developers/authentication
sidebar_label: Clés d’accès
keywords: [clearhire access key, clearhire api authentication, clearhire oauth, api scopes, api rate limits]
last_update:
  date: 2026-12-29
  author: L’équipe ClearHire
---

# Clés d’accès et connexion des applications

Une clé d’accès est un long secret que votre code envoie avec chaque requête sous la forme `Authorization: Bearer <key>`. Vous la créez dans **Paramètres → Autres applications**, choisissez les données qu’elle peut toucher et sa date d’expiration, puis la révoquez à tout moment. Une application qui se connecte en votre nom utilise plutôt OAuth : vous n’avez alors aucune clé à lui transmettre.

## Comment créer une clé ?

1. Ouvrez **Paramètres → Autres applications** et choisissez **Créer une clé**.
2. Donnez-lui un nom que vous reconnaîtrez dans trois mois. *Tableur hebdomadaire* est plus parlant que *clé 2*.
3. Cochez les accès autorisés et choisissez sa date de fin.
4. La clé s’affiche une seule fois, avec un bouton pour la copier. Conservez-la en lieu sûr avant de fermer le panneau.

La liste affiche ensuite le nom de chaque clé, ses permissions, ses premiers caractères, sa date de création et sa dernière utilisation, jamais la clé entière. ClearHire vous envoie un e-mail lors de chaque création de clé : une clé que vous n’avez pas créée ne passe pas inaperçue.

### Combien de temps une clé reste-t-elle valable ?

Vous choisissez **30 jours, 90 jours ou un an**. Une clé de lecture seule peut aussi être réglée sur **Jamais**. Dès que vous cochez une permission de modification, cette option disparaît et la clé expire dans un an. Après son expiration, chaque requête renvoie `401`.

### Comment remplacer ou révoquer une clé ?

- **Remplacer** crée une nouvelle clé. L’ancienne continue de fonctionner pendant 24 heures, le temps de remplacer sa valeur dans votre code, puis elle est révoquée. Les deux figurent jusque-là dans la liste.
- **Révoquer** arrête immédiatement une clé. La requête suivante effectuée avec elle renvoie `401`.

La suppression de votre compte ClearHire révoque également toutes les clés, applications connectées, webhooks et flux.

## Peut-on revoir une clé ?

Oui, dans les **10 minutes suivant une nouvelle connexion**. La même règle s’applique au [secret de signature d’un webhook](./webhooks.md) et à l’[adresse d’un flux de calendrier](./calendar-feed.md).

| Situation | Résultat |
|---|---|
| Vous vous êtes connecté il y a moins de 10 minutes | La clé s’affiche, puis se masque après une minute ou quand vous quittez le champ |
| Votre connexion date de plus longtemps | ClearHire vous l’indique et propose une nouvelle connexion avec Google, puis vous ramène à la même ligne |
| La connexion en deux étapes est active | Vous saisissez aussi un code de votre application d’authentification, même pendant ces 10 minutes |

Rester connecté plusieurs semaines est pratique, mais ressemble aussi à un ordinateur laissé ouvert dans un bureau partagé. Une nouvelle connexion prouve que la personne qui demande la clé est bien vous. Une clé n’est jamais envoyée par e-mail. Même un navigateur pour lequel vous avez coché *Mémoriser ce navigateur pendant 30 jours* exige un code avant de l’afficher.

## Que signifient les permissions ?

ClearHire répartit votre compte en six groupes, comme sur la page de consentement, chacun avec ses propres permissions :

| Groupe | Contenu | Permissions |
|---|---|---|
| `applications` | Candidatures, historique de leurs étapes, liens et noms de pièces jointes ; entretiens ; rappels ; entreprises que vous suivez | `:read` `:write` `:delete` |
| `contacts` | Personnes liées à une candidature, vos notes à leur sujet et les messages enregistrés | `:read` `:write` `:delete` |
| `resumes` | CV et lettres de motivation | `:read` `:write`, sans suppression |
| `cv` | Profil, postes, formation, projets, compétences, langues, certificats et distinctions | `:read` `:write` `:delete` |
| `alerts` | Alertes emploi | `:read` `:write` `:delete` |
| `calendar` | Entretiens et rappels ouverts dans une même liste, créneaux hebdomadaires d’entretien et jours que vous en retirez | `:read` `:write` `:delete` |

Ainsi, `applications:write` permet à un script de changer une étape, et `cv:read` de lire votre CV. Si vous appartenez à une entreprise sur ClearHire, deux permissions de lecture seule supplémentaires sont proposées : `company_jobs:read` pour ses offres, et `company_applications:read` pour les candidatures reçues. Aucune permission ne permet de publier une offre, de faire avancer un candidat, de modifier une entreprise ou de confirmer un poste. La permission requise par chaque route est indiquée dans le [fichier OpenAPI](./api.md#where-is-the-full-reference).

**Écrire inclut lire. Supprimer n’est jamais inclus.** Une permission d’écriture permet à la clé de lire ce qu’elle modifie ; elle ne permet pas de supprimer si vous n’avez pas coché la permission distincte, décochée par défaut. Les permissions d’une clé ne peuvent pas être élargies après sa création : si vous en avez besoin de nouvelles, créez une autre clé et révoquez l’ancienne.

## Comment une application se connecte-t-elle sans clé ?

Par OAuth 2.1, le même mode de connexion qu’un assistant IA. L’application vous envoie vers la page de consentement ClearHire. Celle-ci indique son nom, l’adresse de retour, le compte ClearHire connecté et les six groupes du tableau ci-dessus, répartis en trois colonnes : ce qu’elle peut voir, modifier et supprimer. La suppression n’est jamais cochée pour vous. **Autoriser** et **Refuser** sont côte à côte ; la page reste valable 10 minutes et, si la connexion en deux étapes est active, l’autorisation demande un code.

L’application apparaît ensuite dans Paramètres → Autres applications, où vous pouvez la révoquer. La révocation met fin à son accès dès sa prochaine requête, sans attendre l’expiration de sa connexion. La page des [assistants IA](./mcp.md#what-does-the-consent-page-ask) explique le consentement plus en détail.

## Quelles sont les limites de débit ?

Chaque clé et chaque application connectée peut envoyer **120 requêtes par minute**. Votre compte possède en plus un total quotidien fixé par votre formule et partagé entre toutes vos clés et applications : créer davantage de clés ne l’augmente pas. Votre formule détermine aussi le nombre de clés, applications connectées, adresses de webhook et flux de calendrier que vous pouvez conserver simultanément. Paramètres → Autres applications affiche chaque limite à côté de votre utilisation ; les formules sont présentées sur la [page des tarifs](https://clearhire.aoneahsan.com/pricing).

| En-tête | Signification |
|---|---|
| `RateLimit-Limit` | Nombre de requêtes autorisées dans la fenêtre actuelle |
| `RateLimit-Remaining` | Nombre de requêtes restantes |
| `RateLimit-Reset` | Nombre de secondes avant le début de la prochaine fenêtre |

Au-delà d’une limite, l’API répond `429` avec un en-tête `Retry-After`. Attendez le nombre de secondes indiqué avant de réessayer.

## À quoi ressemble une erreur ?

Toutes les erreurs, quelle que soit la route, ont la même structure :

```json
{
  "error": {
    "code": "reauth_required",
    "message": "Sign in again to see this key.",
    "details": { "max_age_seconds": 600 },
    "correlation_id": "…"
  }
}
```

Votre code doit se fonder sur `code` ; `message` est destiné aux personnes et peut être reformulé. Si vous nous écrivez à propos d’une requête échouée, indiquez le `correlation_id`. Il nous permet de retrouver cette seule requête, sans exposer le reste.

| Statut | Signification habituelle |
|---|---|
| `401` | Clé absente, incorrecte, révoquée ou expirée |
| `403` | La clé ne possède pas une permission requise (`details` la nomme), ou une nouvelle connexion est nécessaire |
| `404` | Aucun élément avec cet identifiant dans votre compte, y compris un élément appartenant à une autre personne |
| `429` | Limite de débit atteinte ; consultez `Retry-After` |

Tous les codes figurent dans le [fichier OpenAPI](./api.md#where-is-the-full-reference).

> Créé et maintenu par [l’équipe ClearHire](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
