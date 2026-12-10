---
id: mcp
title: "Serveur MCP ClearHire : possibilités et limites des assistants"
description: "Connectez Claude, ChatGPT, Claude Code ou Cursor à ClearHire. Un assistant peut suivre vos candidatures, mais ne peut ni confirmer un poste ni postuler à votre place."
slug: /developers/mcp
sidebar_label: Assistants IA (MCP)
keywords: [clearhire mcp server, connect claude to clearhire, chatgpt connector, claude code mcp, cursor mcp]
last_update:
  date: 2026-12-04
  author: L’équipe ClearHire
---

# Connecter un assistant IA (MCP)

Le serveur MCP permet à un assistant de vous aider dans votre recherche d’emploi quand vous le lui demandez : *« Quelles candidatures attendent une réponse depuis deux semaines ? »*, *« Fais passer ma candidature chez Northwind au deuxième entretien »*, *« Rappelle-moi de les relancer jeudi »*. Vous lui donnez une adresse, vous vous connectez à ClearHire et cochez les accès autorisés. Claude, ChatGPT, Claude Code, Cursor et tout assistant compatible MCP peuvent s’y connecter. Aucun ne peut confirmer un poste, postuler pour vous ou accéder au compte d’une autre personne.

## Que peut faire un assistant dans votre compte ClearHire ?

Uniquement ce que vous autorisez, domaine par domaine :

| Domaine sur la page de consentement | Accès accordé |
|---|---|
| Vos candidatures, entretiens et rappels | Candidatures ajoutées depuis d’autres sites et leurs étapes, entretiens et résultats, rappels, liens conservés et entreprises suivies. Les pièces jointes ne sont visibles que par leur nom et leur taille ; les fichiers s’ouvrent dans ClearHire |
| Vos contacts et notes | Personnes rencontrées pendant votre recherche, notes prises à leur sujet et messages enregistrés avec une candidature |
| Vos CV et lettres | Titres des CV, accroches, résumés et lettres de motivation. Un CV peut être renommé ; le texte d’une lettre peut être modifié |
| Votre parcours et votre profil | Postes, formation, compétences, projets, langues, certificats, distinctions, nom, accroche, résumé, lieu et pronoms |
| Alertes emploi | Recherches exécutées par ClearHire pour vous et fréquence de leurs messages |
| Calendrier | Entretiens et rappels ouverts dans l’ordre chronologique et créneaux hebdomadaires proposés aux entreprises |

Si vous êtes administrateur ou membre d’une entreprise sur ClearHire, deux cases supplémentaires donnent un accès en lecture seule à ses offres et aux candidatures reçues. Le nom d’un candidat n’y figure que si son profil est public ; ses notes, contacts et messages n’y figurent jamais.

Quelles que soient les cases cochées, les actions suivantes restent dans ClearHire et sont effectuées par une personne :

- **Confirmer un poste.** Le poste sur votre CV est votre déclaration ; seule l’entreprise nommée peut le confirmer.
- **Postuler à une offre ClearHire ou retirer une candidature**, car ces actions informent l’employeur. Une candidature enregistrée par un assistant porte toujours la valeur `external`.
- **Publier votre profil** et choisir votre nom d’utilisateur.
- **Choisir la mise en page ou le modèle d’un CV, le partager et gérer son lien public.**
- **Répondre à un créneau réservé par une entreprise.** Tant que vous ne l’avez pas accepté, il ne figure ni dans la liste des entretiens ni dans le calendrier.
- **Publier une offre ou faire avancer un candidat** pour une entreprise dont vous êtes membre.

## Comment connecter chaque assistant ?

Leurs menus peuvent changer d’une version à l’autre. Si les étapes ne correspondent pas à votre écran, cherchez **Connecteurs** dans les paramètres.

### L’adresse

```text
https://lxvdadoeyghxqyanpyla.supabase.co/functions/v1/mcp
```

La même adresse figure dans **Paramètres → Autres applications**, avec un bouton de copie. Ne collez jamais de clé dans un assistant : il trouve la connexion ClearHire à partir de cette adresse.

### Claude

1. Ouvrez **Paramètres → Connecteurs** et ajoutez un connecteur personnalisé.
2. Collez l’adresse ci-dessus.
3. Connectez-vous à ClearHire et approuvez l’accès sur la page de consentement.

### ChatGPT

1. Ouvrez **Paramètres → Connecteurs**. Certains comptes doivent d’abord activer le mode développeur.
2. Ajoutez un connecteur avec l’adresse ci-dessus.
3. Connectez-vous à ClearHire et approuvez l’accès sur la page de consentement.

### Claude Code

```bash
claude mcp add --transport http clearhire https://lxvdadoeyghxqyanpyla.supabase.co/functions/v1/mcp
```

Lancez ensuite `/mcp` dans Claude Code, choisissez **clearhire** et connectez-vous dans le navigateur qui s’ouvre.

### Cursor

Ajoutez ClearHire à votre fichier `mcp.json` :

```json
{
  "mcpServers": {
    "clearhire": {
      "url": "https://lxvdadoeyghxqyanpyla.supabase.co/functions/v1/mcp"
    }
  }
}
```

Cursor vous invite à vous connecter lors de sa première utilisation.

## Que demande la page de consentement ?

Avant de donner accès à votre compte, ClearHire montre :

- **l’application qui demande l’accès** et son adresse de retour ;
- **le compte ClearHire concerné**, avec *Ce n’est pas vous ? Connectez-vous avec un autre compte Google* en dessous ;
- **trois colonnes de cases**, *Ce qu’elle peut voir*, *Ce qu’elle peut modifier* et *Ce qu’elle peut supprimer*, une ligne par domaine. La suppression n’est jamais cochée pour vous ; cocher la modification ne la coche pas ;
- **Autoriser** et **Refuser**, côte à côte.

La page reste valable 10 minutes. Ensuite, recommencez depuis l’assistant : aucune donnée n’a été partagée. Avec la [connexion en deux étapes](./two-step-sign-in.md), l’autorisation demande un code, sauf si le navigateur est de confiance et que l’application ne demande que la lecture. L’assistant ne reçoit que les outils autorisés : approuver la lecture seule ne permet aucune modification.

## Comment fonctionnent les suppressions ?

Un assistant peut **demander** une suppression ; vous seul pouvez **l’exécuter**. Si vous lui demandez de supprimer une candidature ou un rappel, il montre ce qui serait retiré et fournit un lien vers ClearHire. Vous y choisissez **Supprimer**, ou rien n’est effacé, puis l’assistant reçoit le résultat. Une instruction cachée dans une annonce ou un e-mail ne peut pas le convaincre de vider votre tableau : il ne peut pas confirmer sa propre demande.

Si la case de suppression n’a pas été cochée, l’assistant ne peut même pas la demander.

### Déconnecter l’assistant

Ouvrez **Paramètres → Autres applications** et révoquez l’accès sur sa ligne. Il prend fin dès la prochaine requête. La liste indique les permissions de chaque application, sa date de connexion et sa dernière utilisation.

## Pourquoi cela ne fonctionne-t-il pas ?

| Ce que vous voyez | Que faire |
|---|---|
| L’assistant demande une nouvelle connexion | Sa session a expiré. Reconnectez-vous à ClearHire depuis l’assistant |
| Il indique qu’une permission lui manque | Déconnectez-le, reconnectez-le et cochez cette permission sur la page de consentement |
| Il ne peut pas faire avancer un candidat ou publier une offre | Aucun outil extérieur à ClearHire ne le peut. Faites-le dans l’application |
| Il ne peut pas postuler à une offre ClearHire ni retirer une candidature | Ces actions informent l’employeur ; elles restent donc dans l’application |
| ClearHire a disparu de ses outils ou tous les appels échouent | L’accès a été révoqué. Vérifiez Paramètres → Autres applications, puis reconnectez-le |
| Une suppression n’a rien changé | Elle n’a pas été confirmée dans ClearHire. Refaites la demande et confirmez-la |

Le [journal des développeurs](./changelog.md) indique les changements apportés aux outils.

> Créé et maintenu par [l’équipe ClearHire](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
