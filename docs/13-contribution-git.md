# 13 – Contribution, branches et attribution : recherche

Recherche web du 2026-11-16. Sources surtout des blogs ; les points marqués « à vérifier » doivent l'être sur la source primaire.

## 1. Stratégie de branches

- Les sources associent le développement basé sur le tronc (branches courtes fusionnées vite dans `main`) aux équipes performantes. L'affirmation attribuée à la recherche DORA est répétée par des blogs et non confirmée sur dora.dev. Elle ne tient qu'avec une intégration continue solide et des tests rapides.
- GitHub Flow (une demande de fusion par changement) est présenté comme un bon compromis ; GitFlow comme trop lourd pour la livraison continue, mais adapté à des livraisons planifiées.
- Pour une application mobile, les livraisons passent par la revue des magasins d'applications. Compromis le plus cité : tronc commun, branches courtes, une branche de livraison créée seulement pour une soumission, et des drapeaux de fonctionnalité pour séparer fusion et livraison. Synthèse de sources générales, pas une recommandation officielle.

Choix retenu dans CONTRIBUTING.md : `main` protégée, branches courtes, branche `release/x.y` seulement quand une soumission l'exige.

## 2. Fusion et protection de la branche principale

D'après la documentation GitHub sur les jeux de règles (versions Cloud et Server mélangées dans les résultats) :
- Exiger un historique linéaire suppose que le dépôt autorise la fusion par squash ou par rebase, et interdit les commits de fusion.
- On peut exiger des contrôles d'état, avec une application source attendue, et une file de fusion (utile surtout sur des branches très actives).
- Exiger des commits signés : une page de la version Enterprise Server 3.17 indique que les demandes de fusion ne peuvent alors pas être fusionnées depuis GitHub, seulement en local. Applicabilité à GitHub.com non vérifiée, donc non exigé dans le guide.
- Si le dépôt désactive un mode de fusion exigé par un jeu de règles, la fusion est bloquée.

Choix : rebase uniquement, historique linéaire. Le squash est exclu parce qu'il détruirait la règle un fichier = un commit.

## 3. Commits atomiques et « un fichier = un commit »

Les sources s'accordent sur un point et divergent du choix de Vuga :
- Elles recommandent un commit par changement logique, pas par fichier. Un changement qui touche plusieurs fichiers reste un seul commit. Si un fichier contient des modifications sans lien, elles se séparent par morceaux (`git add -p`).
- L'avantage visé : `git bisect` localise plus précisément un défaut quand chaque commit est petit et stable. Il fonctionne le mieux quand chaque commit compile et passe les tests.
- Risque d'un commit par fichier : des commits intermédiaires qui ne compilent pas, ce qui affaiblit `git bisect`. Par exemple le commit d'un test avant le code est volontairement en échec.

La règle un fichier = un commit est une décision de l'utilisateur de Vuga et elle est appliquée. Mesures pour en limiter le coût :
1. Liste fermée d'exceptions : manifeste avec verrou, renommage ou déplacement avec ses importations, amorçage initial.
2. L'intégration continue valide le dernier commit d'une demande de fusion.
3. Fusion par rebase pour conserver les commits.
4. Contrôle automatique par le hook `pre-commit` (testé sur des cas : un fichier accepté, deux fichiers refusés, renommage accepté, manifeste et verrou acceptés pour npm, pnpm, yarn et bun, dérogation explicite acceptée).

Si le coût devient gênant (historique long, `git bisect` peu fiable), l'alternative documentée est un commit par changement logique ; elle se décide par ADR.

## 4. Attribution d'IA dans les commits

| Outil | Mécanisme trouvé | Désactivation |
|---|---|---|
| Claude Code | Réglage `attribution` avec `commit` (ligne de co-auteur) et `pr` (pied de page des demandes de fusion). L'ancienne clé `includeCoAuthoredBy` est dépréciée depuis la version 2.0.62 et ignorée quand `attribution` est présent. | `{"attribution": {"commit": "", "pr": ""}}` dans `.claude/settings.json` |
| OpenCode | Le modèle de message de commit d'une demande de fusion du dépôt sst/opencode (n° 1369) contient « Generated with opencode » et un co-auteur « opencode ». Chaîne exacte variable selon la version. | Aucun réglage documenté trouvé. Hook `commit-msg`. |
| Freebuff / Codebuff | Un projet de détection associe les adresses `noreply@freebuff.com` et `noreply@codebuff.com` et le texte « Generated with Freebuff ». La demande de fusion n° 1185 de Freebuff fait dériver l'attribution du mode de compilation. | Aucun réglage documenté trouvé. Hook `commit-msg`. |

Points de vigilance :
- Les instructions de `CLAUDE.md` ou de la mémoire peuvent l'emporter sur le fichier de réglages, sauf réglages gérés.
- Un ticket signale que des chaînes vides laissaient le pied de page des demandes de fusion dans au moins une version. Non confirmé comme corrigé : vérifier une demande de fusion réelle.
- Le réglage `gitAttribution` cité par un guide n'est pas confirmé.
- Le hook `commit-msg` retire les lignes dont le co-auteur contient claude, anthropic, opencode, codebuff, freebuff, copilot, cursor, codex, openai, gemini ou chatgpt, et toute ligne contenant « generated with ». Il ne retire pas un co-auteur humain. Il peut retirer à tort une ligne légitime contenant « generated with » : à renommer le cas échéant.
- Les hooks locaux se contournent ; le contrôle d'intégration continue est indispensable.

## 5. Lecture du fichier d'instructions par les outils

L'utilisateur a nommé le fichier `AGENT.md` (singulier). Claude Code lit `CLAUDE.md`, qui importe `AGENT.md`. Les autres outils (OpenCode, Freebuff) lisent peut-être `AGENTS.md` (pluriel) : non vérifié dans cette recherche. À tester avec chaque outil ; si besoin, ajouter un fichier `AGENTS.md` qui renvoie à `AGENT.md`.

## 6. Décisions à prendre

1. Hébergeur du dépôt (GitHub supposé).
2. Nom du fichier d'instructions lu par OpenCode et Freebuff.
3. Commits signés : vérifier la compatibilité avec la fusion par rebase.
4. Durée maximale d'une branche et taille maximale d'une demande de fusion (valeurs initiales).
5. Outil de génération des notes de version et de calcul de version.
6. Autoriser ou non la fusion d'une personne seule sans seconde approbation.

## Sources
- Comparaison des stratégies de branches, https://mergify.com/blog/trunk-based-development-vs-gitflow-which-branching-model-actually-works/
- Trunk-based development ou GitFlow, https://www.flagsmith.com/blog/trunk-based-development-vs-gitflow
- Trunk-based development ou Gitflow (DeployHQ), https://www.deployhq.com/blog/trunk-based-development-vs-gitflow
- Règles disponibles dans les jeux de règles GitHub, https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets
- Commits atomiques et bisect, https://dev.to/ajth-in/atomic-commits-and-git-bisect-10d0
- Commits bien délimités, https://jeffreyfreeman.me/blog/writing-high-quality-well-scoped-commits/
- Commits atomiques, https://gitbybit.com/gitopedia/best-practices/atomic-commits
- Fichier de contribution (GitHub), https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/setting-guidelines-for-repository-contributors
- Réglage d'attribution de Claude Code, https://deku.posstree.com/en/generative_ai/claude-code-attribution/
- Suppression de Co-Authored-By dans Claude Code, https://pasqualepillitteri.it/en/news/27998/remove-claude-co-authored-by-commits-prs
- Ticket sur l'attribution des demandes de fusion, https://github.com/anthropics/claude-code/issues/9224
- OpenCode, demande de fusion n° 1369, https://github.com/sst/opencode/pull/1369
- Freebuff, demande de fusion n° 1185, https://github.com/CodebuffAI/freebuff/pull/1185
- Détection d'attribution d'IA (CHAOSS), https://github.com/chaoss/disclosure/blob/main/detection/constants.go
