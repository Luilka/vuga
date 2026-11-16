# ADR 0005 – Règles d'architecture contrôlées par ESLint

Statut : acceptée (2026-11-16).

## Contexte
Le README fixe des règles de structure (fonction courte, pas de `.map` dans le JSX, couches entre dossiers). Une règle écrite sans contrôle automatique se dégrade. Outils retenus : ESLint 10.15.0, `typescript-eslint` 8.72.2, `eslint-plugin-react-hooks` 7.1.1, `eslint-plugin-boundaries` 7.4.3, avec la configuration plate `apps/mobile/eslint.config.mjs`.

## Décision
Contrôler par ESLint, avec des tests écrits avant la configuration (`apps/mobile/tools/lint/architecture-rules.test.ts`, 12 tests) :
- `.map`, ternaire imbriqué et expression logique chaînée interdits dans le JSX (`no-restricted-syntax`).
- Fonction de 20 lignes au plus, complexité 5, imbrication 3, 3 paramètres, fichier de 200 lignes (désactivé pour les fichiers de test, sauf les limites de complexité et de paramètres).
- `any` interdit ; `@ts-ignore` exige une description.
- Couches : `shared` n'importe aucune couche de fonctionnalité ; `domain` n'importe ni `hooks`, ni `components`, ni `services` et aucun module React, React Native ou Expo ; `services` n'importent ni `hooks` ni `components` ; `hooks` n'importent pas `components` ; `components` n'importent pas `services`.
- Un test vérifie que le code du projet passe ses propres règles.

## Conséquences
- `eslint-plugin-boundaries` résout les imports sans extension seulement avec `settings["import/resolver"].node.extensions` : sans ce réglage, la règle ne se déclenche pas et ne signale rien (constaté pendant l'essai).
- Non contrôlé : le fait qu'une fonctionnalité n'importe que l'interface publique (`index.ts`) d'une autre, et la règle « aucune logique dans le corps d'un composant » (seuls des indices : longueur de fonction, complexité, `.map` et ternaires dans le JSX). Ces deux règles restent des règles de revue.
- Les valeurs chiffrées sont les valeurs initiales du README et changent par ADR.
