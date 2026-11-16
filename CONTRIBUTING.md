# Guide de contribution

Ce guide s'applique à toute personne ou outil d'IA qui modifie le dépôt. Les principes de code sont dans [README.md](README.md). Les recherches et les compromis derrière ces règles sont dans [docs/13](docs/13-contribution-git.md).

Hypothèse : le dépôt sera hébergé sur GitHub. Si l'hébergeur change, les règles restent, les réglages de protection s'adaptent.

## 1. Mise en place (une fois par clone)

```
git config core.hooksPath .githooks
```

Deux hooks s'activent :
- `pre-commit` refuse un commit qui contient plus d'un fichier (section 3).
- `commit-msg` retire toute attribution d'IA du message (section 4).

Les hooks locaux peuvent être contournés (`--no-verify`). Les mêmes contrôles sont donc répétés en intégration continue, et seule celle-ci fait foi.

## 2. Branches

1. `main` est la seule branche durable. Elle est toujours livrable. Personne n'y pousse directement.
2. Chaque travail part de `main` dans une branche courte, fusionnée en quelques jours (valeur initiale). Une branche qui vit plus longtemps est découpée.
3. Nom : `type/description-courte`, en minuscules, avec des tirets, en anglais. Les types sont ceux des commits : `feat`, `fix`, `docs`, `refactor`, `test`, `chore`. Ajouter le numéro de ticket quand il existe : `feat/42-queue-promotion`.
4. Une branche = un sujet. Si un travail en révèle un autre, on ouvre une nouvelle branche.
5. On met à jour sa branche en la rebasant sur `main`, jamais en y fusionnant `main`.
6. Les branches de livraison `release/x.y` n'existent que pour stabiliser une soumission aux magasins d'applications. Elles se créent depuis `main`, ne reçoivent que des correctifs, et sont supprimées après la publication. Un correctif urgent passe d'abord par `main`, puis est reporté.
7. Une branche fusionnée est supprimée.
8. Les fonctionnalités inachevées se cachent derrière un drapeau de fonctionnalité plutôt que derrière une branche longue.

## 3. Commits

Règle : un fichier = un commit.

1. Chaque commit ne modifie qu'un fichier.
2. Un commit fait une seule chose et son message dit laquelle.
3. L'ordre suit le TDD : le commit du test précède le commit du code qu'il vérifie.

```
test(queue): add failing test for next-in-line promotion     queue.test.ts
feat(queue): promote the next seeker when a lock expires     queue.ts
```

Exceptions, liste fermée. Elles sont contrôlées par le hook :
1. Un manifeste et son fichier de verrouillage (`package.json` avec `package-lock.json`, `pnpm-lock.yaml`, `yarn.lock` ou `bun.lock`), car l'un sans l'autre casse l'installation reproductible.
2. Le renommage ou le déplacement d'un fichier, avec les mises à jour d'importations qu'il impose, car un état intermédiaire ne compile pas.
3. L'amorçage initial d'un projet généré par un outil, une seule fois par application, avec `ALLOW_MULTI_FILE_COMMIT=1` et une justification dans la demande de fusion.

Toute autre exception s'ajoute à ce guide par décision écrite (ADR), pas au cas par cas.

Conséquence assumée : un commit de test ou un commit intermédiaire peut laisser la compilation ou les tests en échec. L'intégration continue valide donc le dernier commit d'une demande de fusion, pas chaque commit. Les sources recommandent plutôt un commit par changement logique ; ce choix de Vuga est documenté dans docs/13.

### Message de commit

Format Conventional Commits, en anglais :

```
type(scope): subject

Optional body: why, not what.
```

1. Types : `feat`, `fix`, `docs`, `refactor`, `test`, `chore`. Changement incompatible : `!` après le type ou `BREAKING CHANGE:` dans le corps.
2. Sujet à l'impératif, 72 caractères maximum, sans point final.
3. Le corps explique le pourquoi quand il n'est pas évident.

## 4. Aucune attribution d'IA

Aucun commit, aucune demande de fusion et aucun fichier ne porte de mention d'un outil d'IA comme co-auteur : pas de `Co-Authored-By` visant un outil, pas de « Generated with ... ».

1. Claude Code : le réglage `attribution` du fichier `.claude/settings.json` est vide pour les commits et les demandes de fusion.
2. OpenCode et Freebuff : aucun réglage documenté trouvé. Le hook `commit-msg` retire les lignes concernées. Une configuration propre à l'outil, si elle existe, est à ajouter après vérification.
3. En intégration continue : un contrôle rejette toute demande de fusion dont un commit contient une telle attribution.
4. La responsabilité d'un commit revient à la personne qui le fait : elle relit et valide tout ce qu'un outil produit.

## 5. Demandes de fusion

1. Une demande de fusion fait une seule chose (voir README, section 8) et reste de taille revoyable (300 lignes modifiées hors fichiers générés, valeur initiale).
2. Le titre suit le format des commits. La description donne le contexte, le choix fait, ce qui a été testé et ce qui ne l'a pas été.
3. Elle passe la définition de « terminé » de [docs/11](docs/11-standards-qualite.md), section 8.
4. Toute décision structurante (nouvelle dépendance importante, changement d'architecture) inclut une ADR dans `docs/adr/`.
5. Toute nouvelle dépendance est justifiée par écrit (README, section 7).
6. Elle est relue et approuvée avant fusion. Une personne seule relit à froid et laisse les contrôles automatiques trancher.

## 6. Fusion et protection de main

Réglages à appliquer à `main` (jeu de règles GitHub, à adapter à l'hébergeur) :

1. Demande de fusion obligatoire, avec au moins une approbation.
2. Contrôles d'intégration continue obligatoires et à jour.
3. Historique linéaire exigé.
4. Fusion par rebase uniquement. La fusion par squash est interdite parce qu'elle regrouperait les commits d'un fichier et détruirait la règle de la section 3. Les commits de fusion sont interdits.
5. Pas de poussée forcée ni de suppression sur `main`.
6. Commits signés : non exigés pour l'instant. La documentation consultée mélange plusieurs versions et ne précise pas l'effet sur la fusion par rebase depuis l'interface web : à vérifier avant d'activer (docs/13).

## 7. Versions et publication

1. Versionnage sémantique, déduit des types de commits (`feat` donne une version mineure, `fix` une version corrective, un changement incompatible une version majeure).
2. Une publication est une étiquette `vX.Y.Z` sur `main` (ou sur `release/x.y`).
3. Les notes de version sont générées à partir des commits.

## 8. Contrôles en intégration continue

Définis dans `.github/workflows/ci.yml`, deux jobs obligatoires pour fusionner :
- `commits` : chaque commit de la demande modifie un seul fichier ou relève d'une exception, ne contient aucune attribution d'IA, et respecte Conventional Commits (sujet de 72 caractères au plus). Scripts : `scripts/git/`, testés par `scripts/git/test.sh`.
- `app` : types, lint (règles de structure comprises), tests et audit des dépendances.

Pas encore en place : formatage automatique, seuils de couverture, OSV-Scanner.
