---
id: create-your-profile
title: "Créer votre profil ClearHire : les sept sections expliquées"
description: "Le contenu des sept sections du profil ClearHire, celle qu'une entreprise peut contresigner et la façon dont votre ordre se retrouve dans chaque CV."
slug: /getting-started/create-your-profile
sidebar_label: Créer votre profil
---

# Créer votre profil ClearHire : les sept sections

Votre profil ClearHire comporte sept sections : Expérience, Études, Projets, Compétences, Langues, Certifications et
Distinctions. Seule l'Expérience peut recevoir la contresignature d'une entreprise. Les autres informations sont
vos propres déclarations et sont présentées comme telles. Rien n'est public avant la publication du profil.
L'ordre choisi pour les sections est repris sur votre page publique et dans chaque CV. Remplissez le profil une
fois ; le [créateur de CV](/features/resume-builder) en tire vos documents.

## Contenu de chaque section

| Section | Contenu | À savoir |
| --- | --- | --- |
| Expérience | Vos postes, dans l'ordre où le lecteur les découvrira | Seule section qu'une entreprise peut contresigner |
| Études | Où et dans quel domaine vous avez étudié | Les dates rendent le parcours lisible |
| Projets | Travail hors emploi : projets personnels, logiciel libre, bénévolat | Déclaration personnelle ; seule l'Expérience peut être contresignée |
| Compétences | Ce que vous savez utiliser | Souvent la première section consultée lors d'une sélection |
| Langues | Langues que vous pouvez utiliser au travail et votre niveau | Facultatif |
| Certifications | Titres avec organisme émetteur et, généralement, expiration | Facultatif |
| Distinctions | Reconnaissance reçue d'autres personnes | Visible même lorsqu'elle est vide |

## Expérience : la section qu'une entreprise peut vérifier

Chaque poste a un intitulé, une entreprise et des dates. Indiquer les mois suffit, car l'entreprise confirme le
mois, pas le jour. Utilisez l'intitulé de votre contrat : un titre que l'entreprise ne reconnaît pas risque de
bloquer la demande.

La description que vous rédigez n'est jamais envoyée à l'entreprise. Elle confirme seulement trois éléments :
l'entreprise, l'intitulé et les dates. Un poste passe ensuite de Non déclaré à En attente de réponse, puis à
Contresigné, Refusé ou Expiré. La page [Vérification de l'emploi](/features/employment-verification) explique ces
états et leurs délais.

## Rédiger des entrées vérifiables

- **Commencez par l'Expérience et les Compétences.** Elles alimentent chaque CV. La personne qui examine une
  candidature lit souvent les compétences en premier : nommez la compétence plutôt que sa catégorie.
- **Décrivez ce qui a changé grâce à vous.** « J'ai transféré la facturation des feuilles de calcul vers le
  logiciel comptable » est plus parlant que « responsable de la facturation ». [L'analyseur ATS](/guides/ats-resume-checker)
  pénalise aussi les débuts vagues comme « responsable de ».
- **Gardez des dates cohérentes.** Les pauses et chevauchements sont plus faciles à expliquer quand la chronologie
  est claire.
- **Mettez le profil à jour après chaque changement de poste.** Un profil actuel donne un CV actuel.
- **Écartez ce que vous ne pourriez pas défendre.** La contresignature porte sur le titre, l'entreprise et les
  dates ; vous répondez du reste de votre page.

## Ce qui est public et ce qui reste privé

Votre page de profil est désactivée par défaut. Un CV reçoit un lien uniquement quand vous en créez un, et vous
pouvez ensuite le désactiver. Une fois le profil public, il peut montrer vos emplois contresignés (entreprise,
intitulé et dates), des postes que vous avez déclarés vous-même avec la mention « non confirmé », ainsi que le
titre, le résumé et les compétences que vous choisissez de partager. L'état d'une demande de vérification — en
attente, refusée ou expirée — reste privé. Votre adresse e-mail, votre numéro national d'identité et les
documents justificatifs envoyés n'y apparaissent jamais.

Le profil est conservé dans la base Postgres de ClearHire sur Supabase. Le
[résumé sur la confidentialité](/privacy) indique les données conservées et les prestataires concernés ; la
politique applicable est disponible dans l'application à
[clearhire.aoneahsan.com/privacy](https://clearhire.aoneahsan.com/privacy).

## Questions fréquentes

### Dois-je remplir les sept sections ?
Non. La plupart des fonctions de ClearHire marchent même avec un profil vide ; la vérification d'emploi est
l'exception. Renseignez ce que vous souhaitez voir dans un CV. Si vous aimez un objectif précis, le
[défi](/features/gamification) *Terminer votre profil* compte six éléments : un titre, un résumé, vos compétences,
un lien, vos études et une photo.

### Puis-je avoir plusieurs versions de mon expérience ?
Non, et ce n'est pas nécessaire. Chaque CV peut masquer ou réorganiser des sections. Masquer une section n'en
supprime pas le contenu. Le [créateur de CV](/features/resume-builder) détaille ces contrôles.

### Quelle différence entre projets et expérience ?
L'Expérience désigne un emploi qu'une entreprise peut contresigner. Les Projets sont d'autres travaux, comme des
projets personnels, du logiciel libre ou du bénévolat. Personne ne les contresigne.

### Une entreprise peut-elle trouver mon profil sans que je le publie ?
Non. La recherche de talents d'une entreprise ne trouve que les personnes ayant activé leur page publique, qui
reste désactivée jusqu'à votre décision. [ClearHire pour les entreprises](/features/for-companies) précise les
critères de recherche.

### Que devient mon profil si je supprime mon compte ?
Votre profil est supprimé lorsque l'étape de suppression du compte se termine. D'autres données suivent des
règles distinctes : les messages du forum et les avis sur des entreprises restent sans lien avec votre compte,
et deux types de dossiers d'audit sont conservés. Exportez d'abord votre profil. Le guide
[Exportation et suppression des données](/guides/data-export-and-deletion) explique le fichier, l'ordre des
opérations et ce qui reste. Les [questions fréquentes ClearHire](/faq) précisent ce qui arrive si la suppression
s'arrête en cours de route.

> Créé et entretenu par [l'équipe ClearHire](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
