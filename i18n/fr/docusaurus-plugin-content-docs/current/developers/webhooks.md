---
id: webhooks
title: "Webhooks ClearHire : changements d’étape, signatures et nouvelles tentatives"
description: "Les webhooks ClearHire avertissent votre serveur lorsqu’une candidature change d’étape, qu’un entretien ou rappel est déplacé ou qu’une alerte emploi est modifiée. Les messages sont signés et réessayés pendant plusieurs jours."
slug: /developers/webhooks
sidebar_label: Webhooks
keywords: [clearhire webhooks, standard webhooks, webhook signature verification, webhook retries]
last_update:
  date: 2026-12-04
  author: L’équipe ClearHire
---

# Webhooks

Un webhook ClearHire est une requête `POST` signée vers une adresse que vous possédez, enregistrée dans la même transaction que le changement annoncé. Vous faites passer une candidature à l’étape *Offre* et votre tableur en est averti avant même la fermeture de l’onglet ; un changement qui n’a pas été enregistré n’envoie rien. Ajoutez l’adresse dans **Paramètres → Autres applications**, choisissez ses événements et vérifiez la signature de chaque requête pour savoir qu’elle vient bien de ClearHire.

## Quels événements existent ?

Les webhooks concernent votre compte. Aucune opération du côté entreprise n’en envoie directement.

| Événement | Envoyé lorsque |
|---|---|
| `application.created` · `application.updated` · `application.deleted` | Vous ajoutez, modifiez ou supprimez une candidature |
| `application.stage_changed` | Une candidature change d’étape |
| `interview.created` · `interview.updated` · `interview.deleted` | Vous ajoutez, modifiez ou supprimez un entretien |
| `interview.outcome_recorded` | Vous consignez le résultat d’un entretien |
| `reminder.created` · `reminder.updated` · `reminder.deleted` | Vous ajoutez, modifiez ou supprimez un rappel |
| `job_alert.created` · `job_alert.updated` · `job_alert.deleted` | Vous ajoutez, modifiez ou supprimez une alerte emploi |
| `webhook.test` | Vous envoyez un événement de test |

Quelques règles complètent ce tableau :

- Un événement `.deleted` ne contient que l’`id`. Les autres événements contiennent l’enregistrement entier, sans champ absent de l’[API](./api.md#where-is-the-full-reference).
- Un entretien réservé par une entreprise n’envoie rien tant qu’il attend votre réponse. Si vous l’acceptez, son premier événement est `interview.updated`, car l’enregistrement existait déjà ; si vous le refusez, aucun événement n’est envoyé.
- `job_alert.updated` est envoyé lorsqu’un réglage que vous avez choisi change. L’exécution programmée de l’alerte n’est pas une modification.
- Une confirmation de poste n’est pas un événement. La réponse de l’entreprise vous parvient par e-mail et dans l’application, selon la [vérification d’emploi](/features/employment-verification), jamais à une adresse de webhook.

## Que contient un événement de candidature ?

La candidature telle que l’API la renvoie. Son champ `stage` possède douze valeurs, regroupées par le [tableau des candidatures](/features/applications-tracking) en cinq phases. La phase n’est pas incluse dans le message ; déduisez-la de l’étape :

| Phase du tableau | Valeurs de `stage` |
|---|---|
| En réflexion | `saved`, `preparing` |
| Candidature envoyée | `applied`, `acknowledged`, `screening` |
| Entretiens | `assessment`, `interview-1`, `interview-2`, `final` |
| Décision | `offer` |
| Terminée | `closed`, `archived` |

`status` est un autre champ, avec neuf valeurs propres : `draft`, `submitted`, `received`, `in-review`, `shortlisted`, `interviewing`, `offer`, `rejected` et `withdrawn`. `source` vaut `clearhire` pour une candidature envoyée par ClearHire et `external` pour une candidature ajoutée depuis un autre site.

`application.stage_changed` accompagne `application.updated` à chaque changement d’étape. Cela comprend les changements effectués par une entreprise sur une candidature que vous lui avez envoyée, puisque la candidature vous appartient. L’entreprise peut choisir toute étape sauf `saved` et `preparing`, qui vous sont réservées. Pour connaître l’auteur d’un changement, lisez l’historique des étapes dans l’API : chaque entrée contient `by_employer`.

## Quelles adresses sont acceptées ?

- Uniquement `https://`, sur le port 443 ou 8443, sans nom d’utilisateur ni mot de passe dans l’adresse.
- Jamais une adresse privée ou locale : `localhost`, `127.0.0.1`, `10.x.x.x`, `192.168.x.x`, adresse de liaison locale ou nom qui y renvoie. Le contrôle est effectué à l’enregistrement puis avant chaque envoi ; une redirection vers une adresse privée est également refusée.
- Votre serveur dispose de 10 secondes pour répondre.

## Comment vérifier une requête ?

### Que contient-elle ?

ClearHire suit la spécification [Standard Webhooks](https://www.standardwebhooks.com/). Chaque requête possède trois en-têtes :

| En-tête | Contenu |
|---|---|
| `webhook-id` | Identifiant de l’événement. Il reste identique à chaque nouvelle tentative ; utilisez-le pour ignorer les doublons |
| `webhook-timestamp` | Date d’envoi, en secondes depuis 1970 |
| `webhook-signature` | `v1,` suivi d’une signature HMAC-SHA256 encodée en base64 ; plusieurs signatures peuvent être séparées par des espaces |

Le secret de signature commence par `whsec_`. Il peut être revu selon la même [règle des 10 minutes](./authentication.md#can-you-see-a-key-again) qu’une clé d’accès. Une rotation crée un nouveau secret et utilise les deux signatures pendant 24 heures, le temps de mettre à jour votre récepteur.

### Vérifier la signature

Vérifiez-la avant de parser le corps, sur les octets exacts reçus. Un corps parsé puis réécrit en JSON ne correspondra plus à sa signature. Les bibliothèques ci-dessous sont celles de Standard Webhooks : `standardwebhooks` sur npm et PyPI, et `standard-webhooks/standard-webhooks` sur Packagist.

### Node

```js
import { Webhook } from 'standardwebhooks';

const wh = new Webhook(process.env.CLEARHIRE_WEBHOOK_SECRET); // the whsec_… value

app.post('/hooks/clearhire', express.raw({ type: 'application/json' }), (req, res) => {
  let event;
  try {
    event = wh.verify(req.body, req.headers); // throws on a bad signature or an old timestamp
  } catch {
    return res.sendStatus(400);
  }
  if (alreadyHandled(req.headers['webhook-id'])) return res.sendStatus(200);
  queue.add(event); // answer fast, do the work later
  res.sendStatus(200);
});
```

### Python

```python
import os
from standardwebhooks.webhooks import Webhook

wh = Webhook(os.environ["CLEARHIRE_WEBHOOK_SECRET"])
payload = wh.verify(request.get_data(), dict(request.headers))
```

### PHP

```php
$wh = new \StandardWebhooks\Webhook(getenv('CLEARHIRE_WEBHOOK_SECRET'));
$payload = $wh->verify(file_get_contents('php://input'), getallheaders());
```

### Tout autre langage

1. `secret = base64decode(the whsec value without its "whsec_" prefix)`.
2. `signed = webhook-id + "." + webhook-timestamp + "." + raw body`.
3. `expected = base64(HMAC_SHA256(secret, signed))`.
4. Comparez `expected` à chaque valeur `v1,` de `webhook-signature`, en temps constant. Une correspondance suffit.
5. Refusez la requête si `|now − webhook-timestamp| > 300`.

## Si votre serveur ne répond pas

Tout statut `2xx` signifie « livré ». Tout autre statut, un délai dépassé ou une connexion refusée constituent un échec, et ClearHire réessaie selon ce calendrier :

| Tentative | Envoi |
|---|---|
| 1 | Immédiatement |
| 2 | 5 secondes plus tard |
| 3 | 5 minutes plus tard |
| 4 | 30 minutes plus tard |
| 5 | 2 heures plus tard |
| 6 | 5 heures plus tard |
| 7 | 10 heures plus tard |
| 8 | 10 heures plus tard |

Deux situations désactivent une adresse :

- **`410 Gone`**, immédiatement. Renvoyez ce statut lorsque vous retirez volontairement une adresse.
- **5 jours d’échecs** sans aucune livraison réussie. ClearHire vous envoie par e-mail la dernière erreur et un moyen de réactiver l’adresse.

## Comment tester, rejouer et suspendre ?

- **Envoyer un événement de test** publie immédiatement `webhook.test` à l’adresse.
- Le **journal de livraison** de chaque adresse liste toutes les tentatives : état, numéro, code de réponse, durée et date de la prochaine tentative.
- **Rejouer** renvoie une livraison avec le même `webhook-id` ; votre contrôle des doublons continue de fonctionner. Après une panne, rejouez les échecs pour rattraper les événements.
- **Suspendre** interrompt les envois jusqu’à la reprise. Les changements survenus pendant la pause ne sont pas mis en attente pour cette adresse. Après une pause, relisez vos candidatures dans l’API, des plus récemment modifiées aux plus anciennes, pour vous remettre à jour.

> Créé et maintenu par [l’équipe ClearHire](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
