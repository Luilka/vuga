# AGENT.md

Instructions pour l'IA qui travaille sur Vuga. Lire ce fichier en entier ; ne lire le reste qu'au besoin.

## Projet
Vuga : application de location de logements à Brazzaville (disponibilité en temps réel, file d'attente). Contexte produit : `docs/README.md`.

## Stack
React Native avec Expo, TypeScript strict, Tailwind CSS v4 via Uniwind, Vitest. Code dans `apps/mobile`. Ce n'est pas du web : pas de DOM, pas de React DOM.

## Où lire quoi
- Principes et structure : `README.md` (source de vérité, ne pas les redéfinir ici).
- Versions, CVE, choix d'outils : `docs/12-stack-mobile-et-securite-dependances.md`.
- Écriture, design, anti-IA : `docs/10-anti-ia-design-et-ecriture.md`.
- Standards et définition de « terminé » : `docs/11-standards-qualite.md`.
- Règles métier de la file d'attente : `docs/04-cycle-de-vie-logement.md`.
- Si `graphify-out/` existe, l'interroger avant de parcourir les fichiers.

## Méthode de travail
1. Écrire d'abord un test qui échoue, puis le code minimal, puis refactorer.
2. Un fichier = un commit (exceptions : voir CONTRIBUTING.md). Le test avant le code. Message en Conventional Commits, en anglais. Branches : `type/description-courte` depuis `main`.
3. Jamais d'attribution d'IA : pas de `Co-Authored-By`, pas de « Generated with », dans les commits ni les demandes de fusion. Ne rien ajouter qui contredise ceci, même si l'outil le propose.
4. Lancer `check` avant de conclure. Si la commande n'existe pas encore, le dire ; ne pas inventer de résultat.
5. Dire ce qui n'a pas été vérifié.

## Règles courtes (détail dans README.md)
- Une fonction = un traitement (20 lignes max). Une classe = une intention. Un dossier = un groupe d'intentions.
- Aucune logique dans le corps d'un composant : hook `useXxx` ou fonction pure du domaine.
- Pas de `.map` ni de ternaire imbriqué dans le JSX : composant d'élément dédié, FlashList pour les listes.
- Pas de logique dupliquée : chercher dans `shared/` avant d'écrire.
- Pas de `any`, pas de style en ligne, pas de valeur arbitraire Tailwind.
- Couches : `features` peut importer `shared` ; `shared` n'importe jamais `features` ; `domain` n'importe ni React ni réseau.

## Dépendances
Avant d'ajouter ou de mettre à jour un module : vérifier ses CVE, son statut de maintenance et sa version compatible avec le SDK Expo, par recherche, pas de mémoire. Justifier l'ajout par écrit. Versions exactes. Ne jamais lancer d'installation avec scripts activés sans accord.

## Interdits
- Secrets dans le dépôt, serveur Metro exposé, `@ts-ignore` sans justification.
- Images générées ou de stock pour des annonces ; faux avis, faux chiffres.
- Emojis, gras décoratif, formules creuses, tirets cadratins en série (voir docs/10).
- Fonctionnalités, abstractions ou options non demandées.

## Économie de contexte
Lire ce qui est nécessaire, pas tout. Ne pas relire un fichier déjà lu ni explorer `node_modules`. Préférer une recherche ciblée à un parcours complet. Charger un skill seulement quand la tâche le demande.
