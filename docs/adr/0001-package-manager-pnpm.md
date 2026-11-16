# ADR 0001 – Gestionnaire de paquets : pnpm

Statut : acceptée (2026-11-16).

## Contexte
Il faut un gestionnaire qui verrouille strictement les versions, contrôle les scripts d'installation et retarde l'adoption des versions fraîchement publiées (voir docs/12, section 5). Expo accepte npm, pnpm, yarn et bun. Seul pnpm 12.16.1 était installé avec ces contrôles documentés ; aucun autre n'a été comparé.

## Décision
pnpm, avec les réglages de `pnpm-workspace.yaml` : `minimumReleaseAge: 1440`, `blockExoticSubdeps: true`, `strictDepBuilds: true`, `savePrefix: ""`. Versions exactes dans `package.json`.

## Conséquences
- `pnpm install` vérifie le fichier de verrouillage contre ces règles (message « passes supply-chain policies »).
- `minimumReleaseAge` est appliqué : lors de l'ajout des outils de lint, pnpm a choisi `typescript-eslint` 8.72.2 et `eslint-plugin-boundaries` 7.4.3 au lieu des versions 8.73.0 et 7.4.4, publiées depuis moins de 24 h.
- Aucun paquet de l'arbre actuel ne déclare de script d'installation (0 entrée `requiresBuild` dans `pnpm-lock.yaml`) : `strictDepBuilds` n'a donc encore rien bloqué. Son efficacité n'est pas démontrée.
- Les outils Expo se lancent via `pnpm exec expo ...`. Les modules Expo s'ajoutent avec `expo install` pour respecter la matrice du SDK.
- À revoir si un outil exige npm ou bun.
