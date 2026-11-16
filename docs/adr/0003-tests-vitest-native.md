# ADR 0003 – Tests : Vitest avec vitest-native

Statut : acceptée à titre d'essai (2026-11-16), à confirmer avec un premier écran réel.

## Contexte
Le chemin officiel d'Expo pour les tests est Jest avec `jest-expo`. Le choix de Vuga est Vitest. `vitest-native` fait tourner le vrai React Native sous Vitest et annonce Expo SDK 57 et 58, React Native 0.86 à 0.88, Vitest 5 et Vite 8. Le projet est en bêta (pas de 1.0).

## Essai réalisé
Avec Expo SDK 58.0.25, React Native 0.88.1, Vitest 5.1.0, vitest-native 0.15.1 et React Native Testing Library 14.1.0, dans un espace de travail pnpm :
- test d'une fonction pure,
- test d'un hook avec `renderHook`,
- test d'un composant avec `render` et une requête par libellé d'accessibilité.
Résultat : 3 fichiers, 8 tests passés, environ 0,5 s. Les tests ont d'abord échoué pour la bonne raison (modules absents), puis passé au vert.

## Décision
Vitest et vitest-native pour tous les tests unitaires, de hooks et de composants. `jest-expo` n'est pas installé.

## Limites et conséquences
- L'essai n'a pas couvert la navigation (Expo Router), Reanimated, ni le style Uniwind appliqué (les tests ne vérifient pas les classes).
- `@babel/core` doit rester en version 7 : la version 8 entre en conflit avec les plugins Babel de React Native.
- Si un cas ne passe pas, la solution documentée est `jest-expo` uniquement pour ce test, par nouvelle ADR.
