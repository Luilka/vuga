# 12 – Pile mobile, CVE et sécurité des dépendances

Recherche web du 2026-11-16. Beaucoup de sources sont des blogs ou des agrégateurs de CVE (SentinelOne, Strix, OSV) et non les avis officiels. Chaque fait marqué « à vérifier » doit être confirmé sur la source primaire avant de figer une version. Cette règle s'applique à chaque mise à jour future : on recherche les CVE et les versions au moment de la décision, on ne se fie pas à ce document.

## 1. Versions

| Élément | Constat | Fiabilité |
|---|---|---|
| Expo SDK | SDK 58, publié le 15 octobre 2026 ; paquet `expo` 58.0.25 sur npm | npm fiable ; date issue d'un blog |
| React Native | 0.88 avec le SDK 58 | blogs, à vérifier sur expo.dev |
| Nouvelle architecture | Toujours active depuis le SDK 55, non désactivable | un guide, à vérifier |
| Node pour les outils Expo | 22.13 ou plus, 24.3 ou plus, ou 26 et plus ; versions impaires non prises en charge | blogs, à vérifier |
| Node 22 | Fin de vie le 30 avril 2027 | sources concordantes |
| Node 24 | Fin de vie en avril 2028 | sources concordantes |
| Node 26 | Fin de vie en avril 2029. LTS confirmée le 2026-11-16 : le binaire Node 26.13.0 installé annonce le nom de code LTS « Lithium » | vérifié localement |
| Node 27 | Premier cycle à une seule version majeure par an, LTS en octobre 2027 | blogs |
| Compilateur React | Version 1.0 fin 2025, activé par défaut depuis le SDK 54 | un guide, à vérifier |

Décision : Node 26 LTS (ADR 0002). La proposition initiale de Node 24 est caduque depuis la vérification locale.

## 2. Uniwind (Tailwind pour React Native)

- Prend en charge uniquement Tailwind v4. Fonctionne avec Expo, sans préréglage Babel.
- Fichier CSS d'entrée avec `@import 'tailwindcss'; @import 'uniwind';`. Le dossier de ce fichier est la racine de l'analyse des classes. Chemin relatif dans la configuration.
- Configuration Metro : l'enveloppe `withUniwindConfig` doit être la plus externe (guide communautaire).
- La version Pro exige des modules natifs (nitro-modules, reanimated 4, worklets) et ne fonctionne pas dans Expo Go. Rester sur la version gratuite sauf besoin prouvé.
- Version minimale : les blogs se contredisaient (SDK 52, 54 ou 55). Le registre npm tranche : Uniwind 1.13.2 demande react 19 ou plus, react-native 0.81 ou plus, tailwindcss 4 ou plus et `@expo/metro-config`. Compatible avec le SDK 58 (React Native 0.88).
- Bibliothèque récente : avant adoption, évaluer la maintenance (dernières versions, mainteneurs, issues ouvertes, CVE) et noter l'alternative NativeWind v5, dont la documentation a été mise à jour en septembre 2026. L'adoption se fait par ADR, après un essai sur un écran.

## 3. Tests : Vitest et React Native

- Le chemin officiel d'Expo pour les tests est Jest avec le préréglage `jest-expo` et React Native Testing Library.
- Vitest n'a pas de prise en charge officielle de React Native. Une option communautaire, `vitest-native`, annonce qu'un modèle Expo fait passer 34 tests sur 40 (environ 85 %). Chiffre fourni par le projet lui-même.
- Conséquence sur l'architecture de Vuga : la logique vit dans des fonctions pures (`domain/`) et des hooks, donc la grande majorité des tests n'a pas besoin d'un rendu natif. Vitest couvre cette partie sans difficulté.
- Pour le rendu des composants : essai de cadrage obligatoire (un hook, un composant simple, un écran avec Uniwind) avec `vitest-native`. Critère de réussite : tous passent sans contournement. En cas d'échec, utiliser `jest-expo` uniquement pour les tests de rendu et garder Vitest pour le reste. Décision en ADR.

## 4. CVE et avis trouvés (2026)

| Sujet | Concerné | Corrigé en | Pertinence pour Vuga |
|---|---|---|---|
| Injection de commandes dans le serveur Metro / CLI communautaire React Native, exploitée (CISA, catalogue KEV, 5 février 2026) | Serveurs de développement exposés | Numéro CVE et version corrigée non trouvés, à chercher dans le catalogue KEV | Ne jamais exposer Metro au réseau ; mettre à jour les outils ; chercher l'avis officiel |
| CVE-2026-97724, pollution de prototype dans React Native Worklets | Versions avant 0.12.2 | 0.12.2 | Worklets accompagne Reanimated ; exiger 0.12.2 ou plus |
| CVE-2026-78196, traversée de chemin dans expo-share-intent | Jusqu'à 8.0.0 | 8.0.1 | Seulement si le module est utilisé |
| CVE-2026-84685, cache de jetons non cloisonné par session dans react-native-auth0 (web/SSR) | 5.0.0 jusqu'à avant 5.11.1 | 5.11.1 | Seulement si le module est utilisé |
| CVE-2026-97366, injection de commandes dans react-native-debugger | Jusqu'à 0.14.0 | Non indiqué | Ne pas utiliser cet outil |
| Composants serveur React : déni de service (CVE-2026-23864) et exécution de code (CVE-2026-126187) ; avis officiel de React du 3 décembre 2025 | Applications qui utilisent un framework ou un bundler à composants serveur | Versions de React corrigées | Vuga n'utilise pas de composants serveur ; vérifier que le routeur et la configuration ne les activent pas ; garder react et le moteur de rendu à des versions compatibles (problème signalé chez Expo après le correctif) |

Les numéros CVE ci-dessus viennent d'agrégateurs ; les confirmer dans la base GitHub Advisory ou NVD avant de s'y référer dans le code ou dans un ADR.

## 5. Attaques sur la chaîne d'approvisionnement npm (2026)

- Plusieurs vagues du ver Shai-Hulud : environ 600 paquets via un seul compte (« Mini Shai-Hulud »), paquets Red Hat en juin (publiés via l'OIDC de GitHub Actions, donc via la chaîne de CI), campagne ChainDrop/Keyv en août (plus de 400 paquets, chiffres variables selon les sources).
- Mécanisme décrit par Microsoft : vol d'un jeton de publication, énumération des paquets publiables, ajout d'un crochet `preinstall`, incrément de version et republication.
- Conséquences retenues dans le README : scripts d'installation désactivés par défaut, versions exactes, fichier de verrouillage, délai avant d'adopter une nouvelle version, justification de chaque dépendance, provenance quand elle existe.
- Non confirmé par la recherche : le réglage exact du délai avant adoption dans chaque gestionnaire de paquets, et l'efficacité de `--ignore-scripts` contre ce ver précis. À lire dans la documentation officielle du gestionnaire choisi.

## 6. Outils de vérification

- `npm audit` (ou l'équivalent du gestionnaire choisi) : base minimale, ne voit pas les scripts d'installation ni le typosquatting.
- OSV-Scanner (Google) : analyse les fichiers de verrouillage, s'intègre en CI (action GitHub). Sa fonction de correction guidée est marquée expérimentale ; elle ne réinstalle pas les paquets.
- Mises à jour automatiques de dépendances (Dependabot ou équivalent).
- Outil comme Socket pour les risques d'installation : à évaluer.
- Gestionnaire de paquets : npm, pnpm, yarn ou bun sont pris en charge par Expo ; aucun n'a été comparé ici. Critères : fichier de verrouillage strict, contrôle des scripts d'installation, délai avant adoption d'une version. ADR à produire.

## 7. Qualité du code : contrôles automatiques

- Frontières entre dossiers : `eslint-plugin-boundaries` (v5 et suivantes avec ESLint 9 ou plus). Il gère les couches, pas la séparation logique/présentation à l'intérieur d'un composant ; celle-ci s'obtient en définissant des éléments `components/` et `hooks/` et en limitant les importations.
- Complexité : la règle `cognitive-complexity` de SonarJS (seuil par défaut 15) a des faux positifs connus sur les composants React. Préférer `complexity` d'ESLint avec un seuil bas sur les fonctions, et régler au cas par cas.
- Interdire `.map` dans le JSX : sélecteur AST avec `no-restricted-syntax` (règle native d'ESLint). À implémenter et à tester dans l'essai de cadrage.
- Règles `react-hooks` d'ESLint et TypeScript strict.

## 8. Performance (à confirmer par mesure)

- Listes longues : FlashList (consensus des sources, non mesuré ici).
- Moteur Hermes : par défaut dans le SDK 54 et suivants. La version Hermes V1 comme défaut selon un guide, pas selon un autre : à vérifier.
- Compilateur React : activé par défaut depuis le SDK 54 selon un guide ; profiler avant toute mémoïsation manuelle.
- Animations qui touchent la mise en page : Reanimated sur le fil d'interface plutôt que sur le fil JavaScript.
- Les budgets chiffrés ne sont pas fixés : ils viennent d'une première mesure sur un Android d'entrée de gamme.

## 9. Skills et économie de tokens

- Skills officiels d'Expo (dépôt expo/skills, licence MIT) : construire, déployer, mettre à niveau, déboguer. Installation annoncée par la documentation d'Expo : `claude plugin install expo@claude-plugins-official`. Couverture exacte du skill « building native UI » non confirmée.
- Skill communautaire `react-native-best-practices` de Callstack (performance) : le plus fourni parmi ceux trouvés, mais son contenu complet n'a pas été lu ici.
- Skill Uniwind (listé par des annuaires tiers) : à lire avant usage.
- Un skill est une instruction que l'IA exécute avec ses outils : le traiter comme une dépendance. Lire le contenu avant installation, préférer la source officielle, épingler la version.
- Économie de tokens : un fichier d'instructions court (visé : moins de 100 lignes, pas plus de 200 selon les sources), des renvois vers les docs plutôt que du contenu collé, des skills chargés à la demande (métadonnées d'environ 100 tokens), et des règles appliquées par des contrôles automatiques plutôt que répétées en prose. `AGENT.md` suit ce principe.

## 10. Résultats de l'essai de cadrage (2026-11-16)

Réalisé dans `apps/mobile` : modèle `blank-typescript` d'Expo SDK 58, installation avec la politique pnpm de `pnpm-workspace.yaml`, un test de fonction pure, un test de hook et un test de composant, écrits avant le code (rouge puis vert).

| Contrôle | Résultat |
|---|---|
| Installation avec `strictDepBuilds` et `minimumReleaseAge` | Réussie ; le fichier de verrouillage « passes supply-chain policies » ; aucun paquet avec script d'installation |
| Vitest 5.1.0 + vitest-native 0.15.1 + React Native Testing Library 14.1.0 | 3 fichiers, 8 tests passés, environ 0,5 s, sur React Native 0.88.1 réel |
| Export Metro Android avec Uniwind | Paquet Hermes de 1,8 Mo, 810 modules, types générés |
| `tsc --noEmit` avec `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes` | Passe, après `declare module "*.css"` |
| `expo-doctor` 1.21.8 | 20 contrôles sur 20 |
| `pnpm audit` | 1 alerte modérée : GHSA-g3hv-75wg-m249 (déni de service dans `minimatch`, versions de 7.0.0 à avant 11.0.1), transitive via `expo > @expo/fingerprint`. Outil de build d'Expo, pas du code embarqué. Sous le seuil bloquant (haute ou critique). Pas de contournement par `overrides` : risque de casser Expo. À revérifier à chaque mise à jour d'Expo. |

Problèmes rencontrés et corrigés :
- pnpm a installé `@babel/core` 8, en conflit avec les plugins Babel 7 de React Native (`pnpm peers check`). Fixé en 7.29.13.
- TypeScript 6 refuse l'import CSS sans déclaration : ajout de `src/css.d.ts`.
- Le modèle d'Expo a ajouté `AGENTS.md`, un `LICENSE` Expo (MIT) et un `.claude/settings.json` qui active automatiquement le plugin Expo. Le dossier `.claude` a été retiré (règle : lire un skill avant de l'installer). Le `AGENTS.md` d'Expo est conservé : il impose `expo install`, la lecture des docs versionnées et place les routes dans `src/app/`.

Non vérifié :
- Le rendu visuel sur appareil ou émulateur (seule la compilation l'est).
- Expo Router, Reanimated et la navigation sous vitest-native.
- Le fonctionnement réel de `strictDepBuilds` (aucun paquet n'avait de script).
- Un point sur le nom de fichier : Expo utilise `AGENTS.md` (pluriel) dans son propre modèle, ce qui renforce l'hypothèse que ce nom est la convention des outils d'IA (voir docs/13, section 5).

## 11. Décisions restantes

1. Routage : Expo Router (modèle par défaut d'Expo) ; confirmer par un premier écran.
2. Gestion d'état (les guides citent Zustand et Jotai ; aucun comparé ici).
3. Règles de lint et de frontières à mettre en place (README, section 4).
4. Seuils de couverture et limites de lignes (valeurs initiales du README).
5. Outil de suivi des erreurs en production.
6. Nom du fichier d'instructions pour OpenCode et Freebuff (`AGENT.md` ou `AGENTS.md`).

Décisions prises par ADR : 0001 (pnpm), 0002 (Node 26 LTS), 0003 (Vitest avec vitest-native), 0004 (Uniwind).

## Sources
- Expo SDK 55, https://expo.dev/changelog/sdk-55
- Expo SDK 56, https://expo.dev/changelog/sdk-56
- Paquet expo sur npm, https://www.npmjs.com/package/expo
- Documentation Uniwind, https://docs.uniwind.dev/quickstart
- Uniwind FAQ, https://docs.uniwind.dev/faq
- NativeWind v5, https://www.nativewind.dev/v5/getting-started/installation
- Expo, tests unitaires, https://docs.expo.dev/develop/unit-testing/
- vitest-native, https://danfry1.github.io/vitest-native/guide/
- Node.js, évolution du calendrier de versions, https://nodejs.org/en/blog/announcements/evolving-the-nodejs-release-schedule
- React, avis de sécurité sur les composants serveur, https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components
- CISA, injection de commandes React Native, https://cybersecuritynews.com/react-native-command-injection-flaw/amp/
- CVE-2026-97724 (Worklets), https://www.strix.ai/cve/CVE-2026-97724
- CVE-2026-78196 (expo-share-intent), https://www.sentinelone.com/vulnerability-database/cve-2026-78196/
- CVE-2026-84685 (react-native-auth0), https://www.strix.ai/cve/CVE-2026-84685
- CVE-2026-97366 (react-native-debugger), https://www.strix.ai/cve/CVE-2026-97366
- Microsoft, ChainDrop, https://www.microsoft.com/en-us/security/blog/2026/08/04/chaindrop-supply-chain-compromise-anatomy-self-propagating-worm/
- Elastic, ChainDrop, https://www.elastic.co/security-labs/shai-hulud-chaindrop-npm-supply-chain
- Unit 42, menaces npm, https://unit42.paloaltonetworks.com/monitoring-npm-supply-chain-attacks/
- OSV-Scanner, https://github.com/google/osv-scanner
- OSV-Scanner, correction guidée, https://google.github.io/osv-scanner/experimental/guided-remediation/
- Expo Skills, https://docs.expo.dev/skills/
- Callstack, react-native-best-practices, https://playbooks.com/skills/callstackincubator/agent-skills/react-native-best-practices
- eslint-plugin-boundaries, https://github.com/javierbrea/eslint-plugin-boundaries
- Règle cognitive-complexity (SonarJS), https://rules.sonarsource.com/javascript/type/Code Smell/RSPEC-3776
- Guide CLAUDE.md, https://www.humanlayer.dev/blog/writing-a-good-claude-md
- Anthropic, ingénierie de contexte, https://claude.com/blog/the-new-rules-of-context-engineering-for-claude-5-generation-models
