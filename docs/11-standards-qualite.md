# 11 – Standards de qualité : documentation et code

Recherche web du 2026-11-16. Ce document fixe les règles que tout contenu de Vuga doit respecter (docs, code, commits, revues). Il s'appuie sur des pratiques publiées, surtout par Google. Il ne prétend pas reproduire les processus internes de Google : on adopte ce qui est public et vérifiable.

## 1. Ce que « irréprochable » veut dire ici

Un standard n'est irréprochable que s'il est vérifiable. Chaque règle ci-dessous peut donc être contrôlée par une personne ou un outil, et aucune ne repose sur le jugement « ça a l'air pro ». Un livrable est accepté seulement s'il passe la définition de « terminé » (section 8).

## 2. Documentation

Référence : Google developer documentation style guide (développé pour la documentation technique publique de Google, mis à jour en 2025 et 2026).

Règles retenues, adaptées au français :

1. S'adresser au lecteur directement et rester conversationnel, sans emphase.
2. Voix active : dire qui fait l'action.
3. Gras réservé aux éléments d'interface (noms de boutons, de menus). Jamais pour mettre en valeur un mot dans une phrase. Le guide Google le précise ; le doc 10 en tire la même conséquence pour Vuga.
4. Titres courts, en casse de phrase (première lettre en majuscule seulement). La page de Google consultée ne détaillait pas ce point : à vérifier sur la page « capitalization » avant de l'imposer.
5. Liens avec un texte descriptif (« voir le cycle de vie d'un logement »), jamais « cliquez ici ».
6. Accessibilité : texte alternatif des images, structure de titres logique, contraste suffisant.
7. Pas d'annonce de fonctions futures comme si elles existaient. Un statut (« prévu », « en cours », « livré ») doit être indiqué.
8. Audience large : phrases simples, pas d'expressions qui ne se traduisent pas.

Règles propres à Vuga :
- Toute affirmation chiffrée cite sa source et sa date, ou est marquée « non vérifié ».
- Chaque doc commence par son objectif en une phrase et indique son statut (brouillon, à valider, validé).
- Un seul sujet par doc. Un fait n'est écrit qu'à un endroit, les autres docs renvoient vers lui.

## 3. Documents de conception et décisions

Référence : « Design Docs at Google » (Malte Ubl) et le modèle d'ADR de Michael Nygard. Ce sont des conventions largement reprises, pas une spécification officielle.

Document de conception, pour toute fonction non triviale (par exemple la file d'attente) :
1. Contexte et périmètre.
2. Objectifs.
3. Hors objectifs (ce qui pourrait en être un mais est exclu volontairement).
4. Conception détaillée.
5. Alternatives étudiées et raison de leur rejet. C'est la section que plusieurs sources jugent la plus utile.
6. Sujets transverses : sécurité, vie privée, performance, accessibilité.
7. Plan de déploiement et de retour arrière.

Décision d'architecture (ADR), un fichier court par décision importante, dans `docs/adr/` :
- Titre numéroté, statut (proposée, acceptée, remplacée), contexte, décision, conséquences.
- Une ADR n'est jamais effacée : on la remplace par une nouvelle qui la référence.

Décisions déjà à consigner en ADR : mobile + web, pas d'acompte détenu par Vuga en phase 1, choix de l'agrégateur de paiement, choix de la pile technique.

## 4. Code

Référence : Google Engineering Practices (guide de revue de code). Le dépôt aurait été archivé en novembre 2025 selon un seul article, non vérifié : ses principes restent valides, on cite la page d'origine et non un résumé.

Règles retenues :
1. Tout changement passe par une revue avant fusion, même avec un seul développeur (relecture à froid ou par un outil, puis approbation explicite).
2. Petits changements : un changement fait une chose. Le guide de Google recommande de pencher du côté du trop petit plutôt que du trop gros, et autorise un relecteur à refuser un changement uniquement à cause de sa taille. Le seuil de 200 lignes souvent cité n'est pas confirmé : on fixe notre propre limite (voir section 8).
3. Un guide de style par langage, appliqué par un formateur et un linter automatiques, pas par la mémoire des personnes. Google publie des guides de style par langage ; à vérifier et à choisir une fois la pile technique fixée.
4. Tests automatisés pour toute logique métier (états d'un logement, file d'attente, règles de réservation). Un bug corrigé reçoit un test qui l'aurait détecté.
5. Intégration continue obligatoire : formatage, lint, tests et vérification de sécurité passent avant toute fusion.
6. Noms précis (`reserveListing`, pas `handleData`). Pas de commentaire qui répète le code. Un commentaire explique le pourquoi.
7. Aucune dépendance ajoutée sans raison écrite (maintenance, licence, taille). Le poids de l'application compte (voir doc 07).
8. Aucun secret dans le dépôt (clés d'API des opérateurs, mots de passe). Gestion par variables d'environnement et un coffre de secrets.

## 5. Historique et versions

Références : Conventional Commits et Semantic Versioning (spécifications publiques ; textes primaires à relire avant adoption, les résultats de recherche étaient des résumés).

- Les règles de branches, de commits (un fichier = un commit) et de fusion sont dans CONTRIBUTING.md à la racine ; la recherche est dans le doc 13.
- Messages de commit au format `type(portée): description`, avec les types `feat`, `fix`, `docs`, `refactor`, `test`, `chore`.
- Un `feat` correspond à une version mineure, un `fix` à une version corrective, un changement incompatible à une version majeure.
- Les notes de version sont générées à partir des commits.
- Branche principale protégée : pas de poussée directe, fusion par demande de révision uniquement.

## 6. Sécurité et vie privée

Vuga manipule des pièces d'identité, des numéros de téléphone et, plus tard, des paiements. Règles minimales :
1. Collecter le minimum de données. Chaque champ a une raison écrite.
2. Chiffrement en transit et au repos pour les pièces d'identité ; accès limité et journalisé.
3. Durée de conservation définie pour chaque type de données.
4. Référentiel de sécurité mobile : le OWASP Mobile Application Security Verification Standard (MASVS) est la référence habituelle. Ma recherche ne l'a pas confirmé : à vérifier directement avant de l'adopter.
5. Cadre juridique congolais et CEMAC sur les données personnelles et les paiements : non étudié, à confier à un juriste (voir doc 09).
6. Aucun code PIN ni donnée de mobile money ne transite par les serveurs de Vuga.

## 7. Fiabilité et incidents

Référence : Google SRE, chapitre « Postmortem Culture ».
- Après tout incident sérieux, rédiger un compte rendu sans recherche de coupable : il identifie les causes contributives sans mettre en cause une personne.
- Il décrit ce qui a bien fonctionné, ce qui a mal fonctionné, et des actions avec un responsable et une échéance.
- Objectifs de disponibilité (SLO) à définir quand le produit aura des utilisateurs réels, pas avant.

## 8. Définition de « terminé »

Un changement est terminé seulement si :
- Il fait une seule chose, et sa description explique le pourquoi.
- Il a été relu et approuvé par une personne autre que l'auteur (ou, en phase de démarrage seul, relu après un délai et validé par les contrôles automatiques).
- Le formatage, le lint, les tests et les vérifications de sécurité passent.
- Les tests couvrent le comportement ajouté ou corrigé.
- La documentation concernée est à jour (docs, ADR si une décision a été prise).
- La checklist du doc 10 est passée si l'interface ou les textes changent.
- Le changement a été essayé sur un téléphone Android d'entrée de gamme en connexion lente si l'interface est touchée.
- Aucun secret, aucune donnée personnelle réelle, aucune dépendance non justifiée.

Taille d'un changement : limite initiale de 300 lignes de code modifiées hors fichiers générés (valeur arbitraire à ajuster, non issue de Google).

## 9. Ce que ce document ne garantit pas

- Aucune pratique ne rend un projet « comme Google » : les processus internes de Google ne sont pas publics, et ses outils (monorepo, revue interne) ne sont pas reproductibles.
- Les sources de cette recherche mélangent pages officielles (guide de style, pratiques d'ingénierie, SRE) et blogs. Les points marqués « à vérifier » doivent l'être avant adoption.
- Tant que la pile technique n'est pas choisie, les règles de code restent générales.

## 10. Décisions à prendre
1. Pile technique (langage, framework mobile et web, base de données, hébergement).
2. Outils : dépôt Git hébergé, intégration continue, formateur et linter.
3. Mise en place des ADR et des modèles de document de conception.
4. Limite de taille des changements.
5. Référentiel de sécurité (confirmation de MASVS ou autre).

## Sources
- Google developer documentation style guide, points essentiels : https://developers.google.com/style/highlights
- Google developer documentation style guide, accueil : https://developers.google.com/style
- Google Engineering Practices, Small CLs : https://google.github.io/eng-practices/review/developer/small-cls.html
- Google Engineering Practices (dépôt) : https://google.github.io/eng-practices/
- Malte Ubl, Design Docs at Google : https://www.industrialempathy.com/posts/design-docs-at-google/
- Google SRE book, Postmortem Culture : https://sre.google/sre-book/postmortem-culture/
- Google SRE workbook, Postmortem Culture : https://sre.google/workbook/postmortem-culture/
- Conventional Commits : https://www.conventionalcommits.org
- Modèle d'ADR de Michael Nygard et MADR : https://github.com/adr/madr
- Semantic Versioning : https://semver.org
