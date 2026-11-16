# Vuga

Application de location de logements à Brazzaville : une annonce affichée est réellement disponible, et la réservation passe par une file d'attente. Concept et décisions produit : [docs/](docs/README.md).

Statut : conception en grande partie terminée ; `apps/mobile` contient un essai de cadrage de la chaîne d'outils (Expo, Uniwind, Vitest), pas encore de fonctionnalité.

## Stack

| Domaine | Choix | Remarque |
|---|---|---|
| Mobile | React Native + Expo (SDK courant) | Nouvelle architecture obligatoire depuis le SDK 55 |
| Langage | TypeScript, mode strict | |
| Style | Tailwind CSS v4 via Uniwind | Adopté à titre d'essai, compilation vérifiée (ADR 0004) |
| Tests | Vitest + vitest-native + React Native Testing Library | Essai concluant, outil en bêta (ADR 0003) |
| Runtime outils | Node.js 26 LTS, version dans `.nvmrc` | ADR 0002 |
| Paquets | pnpm 12, versions exactes, politique dans `pnpm-workspace.yaml` | ADR 0001 |

Les versions sont exactes (ni `^` ni `~`) et fixées par un fichier de verrouillage versionné. Les versions des modules Expo suivent la matrice du SDK (`expo install`), pas notre choix.

## Principes

Chaque règle indique comment elle est contrôlée. Une règle sans contrôle automatique est une règle de revue de code. Les valeurs chiffrées sont initiales et ne changent que par décision écrite (ADR).

### 1. Méthode : TDD

1. Pas de code de production sans test qui échoue d'abord (rouge, vert, refactor).
2. Un bug se corrige en écrivant d'abord le test qui le reproduit.
3. Un test décrit un comportement, pas une implémentation. Pas de test de snapshot pour de la logique.
4. On ne simule que les frontières (réseau, stockage, horloge). On ne simule jamais ce qu'on possède.

Contrôle : seuils de couverture en intégration continue (domaine et hooks : 100 % des lignes et des branches ; global : au moins 90 %), revue de code.

### 2. Conception : SOLID, KISS, DRY

1. Une fonction fait un seul traitement. Maximum 20 lignes, complexité cyclomatique maximum 5, imbrication maximum 3, 3 paramètres maximum (au-delà : un objet typé).
2. Une classe a une seule intention. Préférer les fonctions et les modules aux classes ; une classe n'existe que pour porter un état ou un contrat qu'une fonction ne porte pas.
3. Un dossier regroupe des intentions du même domaine. Un fichier a une seule responsabilité, 200 lignes maximum.
4. Pas de logique dupliquée : une règle métier existe à un seul endroit. Toute logique utilisée par deux fonctionnalités va dans `shared/`.
5. La solution la plus simple qui passe les tests. Pas d'abstraction, d'option ou de configuration sans besoin actuel.
6. Dépendre d'abstractions (types, interfaces) aux frontières ; injecter les dépendances (réseau, stockage) pour tester sans simulacre global.

Contrôle : ESLint (`max-lines-per-function`, `max-lines`, `complexity`, `max-depth`, `max-params`), détection de duplication en intégration continue, revue.

### 3. Composants

1. Un composant n'a qu'une intention : afficher. Il reçoit des props et renvoie du JSX.
2. Aucune logique dans le corps d'un composant : ni calcul, ni condition métier, ni transformation de données, ni appel réseau, ni effet, ni gestionnaire non trivial. Tout cela vit dans un hook `useXxx` (état, effets, actions) ou dans une fonction pure du domaine.
3. Un écran se compose de trois parties : `XxxScreen` (assemblage), `useXxx` (logique), composants de présentation.
4. Le `return` d'un composant reste court et plat. Pas de `.map`, pas de ternaire imbriqué, pas de `&&` chaîné. Une liste passe par FlashList avec un composant d'élément dédié. Une variante conditionnelle est calculée dans le hook ou choisie par un composant nommé.
5. Les composants de `shared/ui` se comportent comme ceux d'une bibliothèque d'interface : props typées et documentées, variantes déclaratives, composables (enfants et emplacements), accessibles (rôle, libellé, taille de zone tactile), pilotés par les jetons de design, sans dépendance au métier.
6. Pas de style en ligne ni de valeur arbitraire : classes Tailwind et jetons définis une seule fois.

Contrôle : règles ESLint (`no-restricted-syntax` sur `.map` dans le JSX, `react-hooks`, longueur de fonction), règles de frontières entre dossiers, revue.

### 4. Structure du dépôt

```
vuga/
  AGENT.md  README.md  docs/
  apps/
    mobile/
      src/
        app/                routes Expo Router : fines, sans logique
        features/<nom>/     un dossier = un groupe d'intentions
          components/  hooks/  domain/  services/  index.ts
        shared/
          ui/  hooks/  lib/  config/
```

1. Une fonctionnalité ne dépend que de `shared/` et de l'interface publique (`index.ts`) d'une autre fonctionnalité.
2. `shared/` ne dépend jamais d'une fonctionnalité.
3. `domain/` ne dépend ni de React, ni de React Native, ni du réseau : fonctions pures, testables sans rendu.
4. Les tests sont à côté du code (`xxx.test.ts`).

Contrôle : `eslint-plugin-boundaries` (une importation interdite fait échouer l'intégration continue).

### 5. TypeScript

1. Mode strict, `noUncheckedIndexedAccess`, aucun `any`, aucun `@ts-ignore` sans justification et sans date de retrait.
2. Types dérivés d'une seule source (schéma de validation aux frontières) plutôt que dupliqués.
3. Les données externes (API, stockage, paramètres de route) sont validées à l'entrée, jamais supposées.

Contrôle : `tsc --noEmit` et ESLint typé en intégration continue.

### 6. Performance

1. Mesurer avant d'optimiser. Les budgets (temps de démarrage, taille du paquet, images) sont définis après une première mesure sur un Android d'entrée de gamme (docs/07).
2. Listes longues : FlashList. Animations : Reanimated sur le fil d'interface. Images compressées.
3. Pas de mémoïsation manuelle sans mesure (le compilateur React s'en charge, voir docs/12).
4. Chaque dépendance ajoutée est mesurée en poids avant adoption.

### 7. Dépendances et sécurité

1. Aucune vulnérabilité connue de gravité haute ou critique non corrigée à la fusion. « Zéro CVE » absolu n'est pas vérifiable (une CVE peut être publiée demain) : la règle est un audit bloquant et un correctif sous délai défini.
2. Runtime : version LTS active uniquement, jamais en fin de vie, jamais une version impaire.
3. Fichier de verrouillage versionné, installation reproductible (`ci`), versions exactes.
4. Scripts d'installation désactivés par défaut, avec une liste d'autorisation explicite.
5. Une nouvelle version publiée attend un délai avant adoption, sauf correctif de sécurité.
6. Toute nouvelle dépendance exige une justification écrite dans la demande de fusion : besoin, alternatives, maintenance, licence, poids, historique de CVE. Préférer les modules du SDK Expo et l'API standard.
7. Le serveur de développement Metro n'est jamais exposé au réseau.
8. Aucun secret dans le dépôt.
9. Les skills et plugins d'IA sont lus avant installation ; source officielle d'abord.

Contrôle : audit du gestionnaire de paquets en intégration continue, revue des dépendances (docs/12). À ajouter : OSV-Scanner et mises à jour automatiques.

### 8. Historique, revue, documentation

1. Un fichier = un commit (liste fermée d'exceptions), au format Conventional Commits, en anglais. Une demande de fusion fait une seule chose. Détail, branches et protection de `main` : [CONTRIBUTING.md](CONTRIBUTING.md).
2. Aucune attribution d'IA dans les commits ni les demandes de fusion.
3. Aucune fusion sans revue ni intégration continue verte.
4. Code et identifiants en anglais ; documentation et textes d'interface en français.
5. Toute décision structurante est consignée en ADR (`docs/adr/`).
6. Règles d'écriture et de design : [docs/10](docs/10-anti-ia-design-et-ecriture.md). Standards de qualité et définition de « terminé » : [docs/11](docs/11-standards-qualite.md).

## Qualité et « zéro bug »

Aucun processus ne garantit zéro bug. L'objectif est zéro bug connu à la livraison, atteint par : TDD, TypeScript strict, règles automatiques sur la structure, intégration continue obligatoire, test sur un vrai téléphone Android d'entrée de gamme, suivi des erreurs en production.

## Commandes cibles

Depuis la racine, `pnpm run check` enchaîne : tests des scripts git, types, lint (règles de structure comprises), tests et audit des dépendances (blocage à partir de la gravité haute). Elle doit passer avant toute fusion et tourne en intégration continue (`.github/workflows/ci.yml`).

Pas encore en place : formatage automatique, seuils de couverture, OSV-Scanner, et le contrôle de la règle « une fonctionnalité n'importe que l'interface publique d'une autre ».

## Documentation

Index et statut de chaque document : [docs/README.md](docs/README.md). Recherche sur la pile, les CVE et les outils : [docs/12](docs/12-stack-mobile-et-securite-dependances.md).
