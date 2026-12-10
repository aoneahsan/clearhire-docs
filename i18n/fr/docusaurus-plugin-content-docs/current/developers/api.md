---
id: api
title: "API ClearHire : adresse de base, OpenAPI et pagination"
description: "L’API REST de ClearHire possède une adresse de base versionnée, une pagination par curseur de 20 lignes par défaut et 50 au maximum, et un fichier OpenAPI décrivant chaque route."
slug: /developers/api
sidebar_label: L’API
keywords: [clearhire api, clearhire rest api, openapi, api pagination, next_cursor]
last_update:
  date: 2026-11-20
  author: L’équipe ClearHire
---

# L’API ClearHire

L’API ClearHire est une API REST accessible à une adresse de base unique. Chaque route, champ et erreur est décrit dans un fichier OpenAPI. C’est ce fichier, et non cette page, qui fait office de référence. Vous trouverez ici son adresse, la façon de le lire et la règle commune à toutes les listes.

## Quelle est l’adresse de base ?

```text
https://lxvdadoeyghxqyanpyla.supabase.co/functions/v1/api/v1
```

Le `v1` final indique la version de l’API. Chaque requête exige une clé d’accès ou une connexion d’application ; consultez les [clés d’accès](./authentication.md).

```bash
curl -H "Authorization: Bearer $CLEARHIRE_KEY" \
  https://lxvdadoeyghxqyanpyla.supabase.co/functions/v1/api/v1/openapi.json
```

## Où se trouve la référence complète ?

| Fichier | Adresse | À lire avec |
|---|---|---|
| OpenAPI 3.1, JSON | [`/v1/openapi.json`](https://lxvdadoeyghxqyanpyla.supabase.co/functions/v1/api/v1/openapi.json) | Swagger UI, Redocly, Postman, Insomnia ou un générateur de client |
| Le même contenu en Markdown | [`/v1/openapi.md`](https://lxvdadoeyghxqyanpyla.supabase.co/functions/v1/api/v1/openapi.md) | Un navigateur, un éditeur de texte ou un assistant IA auquel vous le transmettez |

Les deux fichiers proviennent de la même source que l’API : ils ne peuvent ni citer une route inexistante ni en omettre une.

## Comment lire le fichier OpenAPI ?

- **`paths`** : chaque route, sa méthode et le périmètre d’autorisation requis.
- **`components.schemas`** : tous les champs qu’une réponse peut contenir, avec leur type. Un champ absent de cette liste n’est jamais envoyé.
- **`components.securitySchemes`** : les deux modes d’accès, une clé d’accès porteuse et OAuth.
- **Les réponses d’erreur** : chaque `code` que l’[enveloppe d’erreur](./authentication.md#what-does-an-error-look-like) peut contenir, route par route.

L’API donne exactement accès à ce que le fichier énumère : vos candidatures, entretiens, rappels, contacts, CV, alertes emploi et profil ; pour une entreprise dont vous êtes membre, elle donne aussi accès en lecture seule à ses offres et aux candidatures reçues. L’absence d’une ressource dans le fichier signifie qu’elle est volontairement inaccessible.

## Comment fonctionne la pagination ?

Toutes les listes sont paginées :

- **20 lignes par page** par défaut, **50 au maximum**.
- Une page suivie d’autres résultats contient `next_cursor`. Renvoyez cette valeur pour obtenir la page suivante.
- Une page sans `next_cursor` est la dernière.

Le curseur est un marque-page, pas un numéro de page. Une candidature ajoutée pendant la lecture d’un script ne décale donc pas toutes les lignes d’une position. Le fichier OpenAPI indique le nom des paramètres pour chaque route de liste.

## Et les limites de débit et les erreurs ?

Elles suivent les mêmes règles sur toutes les routes. Elles sont décrites sur la page des [clés d’accès](./authentication.md#what-are-the-rate-limits).

> Créé et maintenu par [l’équipe ClearHire](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
