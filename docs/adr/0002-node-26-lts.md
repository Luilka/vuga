# ADR 0002 – Node.js 26 LTS

Statut : acceptée (2026-11-16).

## Contexte
Le doc 12 proposait Node 24 parce que les sources se contredisaient sur le passage de Node 26 en LTS. Le binaire installé (Node 26.13.0) annonce le nom de code LTS « Lithium », donc Node 26 est LTS. Expo SDK 58 accepte Node 26 et plus. Vitest 5.1 et vitest-native 0.15.1 acceptent Node 26 et plus. Fin de vie annoncée par les sources : avril 2029.

## Décision
Node 26 LTS. Le fichier `.nvmrc` contient `26`.

## Conséquences
- Node 24 reste utilisable (fin de vie avril 2028) mais n'est plus la cible.
- À vérifier sur nodejs.org lors de chaque mise à jour mineure de la ligne LTS.
