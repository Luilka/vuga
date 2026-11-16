# ADR 0004 – Style : Tailwind CSS v4 avec Uniwind

Statut : acceptée à titre d'essai (2026-11-16).

## Contexte
Choix de l'utilisateur : Tailwind dans Expo avec Uniwind. Uniwind 1.13.2 exige tailwindcss 4 ou plus, react 19 ou plus, react-native 0.81 ou plus et `@expo/metro-config` (lu dans le registre npm). La version Pro n'est pas utilisée (modules natifs supplémentaires, incompatible avec Expo Go).

## Essai réalisé
Configuration : `src/global.css` (`@import 'tailwindcss'; @import 'uniwind';`), `metro.config.js` avec `withUniwindConfig` (options `cssEntryFile` et `dtsFile`), import du CSS dans `App.tsx`. `expo export --platform android` produit un paquet Hermes de 1,8 Mo (810 modules) et génère `src/uniwind-types.d.ts`. `tsc --noEmit` passe après ajout de `declare module "*.css"`. `expo-doctor` : 20 contrôles sur 20.

## Décision
Adopter Uniwind (version gratuite), Tailwind v4, pas de Babel preset.

## Limites et conséquences
- Le rendu visuel n'a pas été vérifié sur un appareil ou un émulateur : seule la compilation l'est.
- Bibliothèque récente : surveiller les versions, les mainteneurs et les CVE à chaque mise à jour (docs/12). Alternative évaluable : NativeWind v5.
- Le fichier `src/uniwind-types.d.ts` est généré par Metro : ne pas le modifier à la main.
