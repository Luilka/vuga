# 10 – Guide anti-IA : design, écriture, habitudes

_Recherche web du 2026-11-16. Les sources sont surtout des blogs de praticiens, aucune étude académique. Les « signes d'IA » sont des indices, pas des preuves : un humain peut avoir les mêmes habitudes. Ce guide vise un produit qui a une identité et qui inspire confiance, pas un produit qui cache l'usage d'outils d'IA._

## 1. Pourquoi ce guide

1. Confiance. Vuga vend de la fiabilité. Une interface ou un texte générique donne l'impression d'un service interchangeable, donc peu fiable.
2. Fraude immobilière. Une annonce illustrée par des images générées ou des photos de catalogue est exactement ce que fait un faux annonceur. La règle de Vuga est donc stricte : voir section 6.
3. Identité. Un produit pour Brazzaville ne doit pas ressembler à n'importe quelle startup SaaS américaine.
4. Adaptation au contexte. Les conseils génériques sont écrits pour des utilisateurs en connexion rapide, avec des smartphones récents. Ce n'est pas le cas ici (doc 07).

## 2. Pourquoi l'IA produit du générique

Les modèles tendent vers les sorties les plus courantes de leurs données d'entraînement. Le prompt de design publié par Anthropic le dit en termes proches : le modèle converge vers des résultats « on distribution ». Si personne ne décide de la couleur, de la police ou de la mise en page, le modèle choisit la moyenne.

Deux conséquences :
- Décider d'abord, générer ensuite. Palette, polices, ton et principes de mise en page sont fixés par une personne avant toute génération.
- Une liste d'interdits ne suffit pas. Les sources notent que le modèle remplace Inter par la police courante suivante, et le violet par l'accent courant suivant. Il faut nommer ce qu'on veut, pas seulement ce qu'on refuse.

## 3. Design : les signes de design générique à éviter

Chaque ligne est un cliché fréquemment cité dans les sources.

| Domaine | Signe générique | Alternative pour Vuga |
|---|---|---|
| Couleur | Dégradé violet-bleu ; accent indigo hérité des exemples Tailwind UI ; fond blanc + gris froid | Palette choisie à la main, ancrée dans le contexte local (section 5) |
| Texte | Titres remplis d'un dégradé de couleur | Couleur unie, contraste fort |
| Typographie | Inter, Roboto ou Arial par défaut, partout | Une police pour les titres, une pour le texte, choisies et nommées |
| Mise en page | Hero centré + 3 cartes de fonctionnalités + bandeau d'appel à l'action | Mise en page construite autour du parcours réel (chercher, comparer, visiter) |
| Composants | Cartes identiques arrondies avec ombre douce, partout | Hiérarchie variée : l'information la plus utile (prix, quartier, statut) domine |
| Effets | Glassmorphism, halos lumineux, flou décoratif | Aucun effet qui coûte en performance ou en lisibilité |
| Icônes | Emojis comme icônes, mélange de jeux d'icônes | Un seul jeu d'icônes cohérent, ou texte |
| Images | Photos de stock, visuels générés, illustrations 3D génériques | Photos réelles de vrais logements (section 6) |
| IA | Icône d'étincelles et mention « propulsé par l'IA » sans utilité | Ne rien afficher qui ne serve pas l'utilisateur |
| Animation | Apparitions et dégradés animés partout | Animations rares et utiles (changement de statut) |

Piège du remplacement. Les sources signalent qu'échanger un cliché contre le « choix sûr » suivant (par exemple crème et terracotta, ou monochrome élégant) crée une nouvelle uniformité. L'objectif n'est pas d'éviter une liste, mais de prendre des décisions propres à Vuga.

## 4. Écriture : tics à éviter (textes de l'application, docs, messages)

Les sources (Wikipedia « Signs of AI writing », articles francophones sur les tics du texte généré) convergent sur ces habitudes.

Structure et formules
- Le schéma « ce n'est pas X, c'est Y » répété pour créer un effet de révélation.
- La liste de trois éléments par réflexe.
- Les introductions creuses : « dans un monde en constante évolution », « à l'ère du numérique ».
- Les conclusions qui résument ce qu'on vient de dire ou qui se félicitent.
- Les affirmations d'importance gonflées (« jouant un rôle essentiel dans »).
- Les attributions vagues (« certains experts estiment »), sans source.

Vocabulaire
- Les adjectifs et verbes publicitaires : révolutionnaire, innovant, fluide, seamless, optimiser, exploiter, unlocker.
- Les mots-valises qui ne disent rien de précis : solution, écosystème, expérience, parcours (sauf s'il s'agit vraiment d'un parcours).

Forme
- Gras en excès, listes à puces « Terme : définition » pour tout.
- Titres en casse de titre anglaise, emojis dans les titres.
- Tirets cadratins en grand nombre. Indice faible : les humains en écrivent aussi, et les modèles récents en utilisent moins selon un seul site. À surveiller, sans en faire une règle absolue.
- Registre trop lisse, sans les contractions de l'oral (« y a », « c'est pas ») quand le contexte s'y prête.

Règles de rédaction pour Vuga
1. Dire le fait précis : « Studio à Moungali, 85 000 FCFA, eau et courant stables » plutôt que « un logement idéal dans un quartier dynamique ».
2. Nommer les choses : quartier, prix en FCFA, mois d'avance, état de l'annonce.
3. Verbes simples, phrases courtes, français courant (le public n'est pas forcément à l'aise à l'écrit).
4. Pas de promesse que le produit ne tient pas.
5. Une idée par message d'interface. Pas de remerciement ou d'enthousiasme décoratif.
6. Les messages d'erreur disent ce qui s'est passé et ce qu'on peut faire.

Exemples (à adapter) :
| Générique | Spécifique |
|---|---|
| « Trouvez le logement de vos rêves en toute simplicité ! » | « Cherchez par quartier, budget et mois d'avance. » |
| « Une erreur est survenue. Veuillez réessayer ultérieurement. » | « Pas de connexion. Votre recherche est gardée, réessayez quand le réseau revient. » |
| « Bravo, votre réservation est confirmée ! 🎉 » | « Vous êtes premier dans la file pour ce studio. Vous avez 48 h pour confirmer. » |

## 5. Identité Vuga : décisions à prendre (aucune n'est prise)

À décider par toi, avant toute génération de maquette :
1. Palette. 1 couleur principale, 1 secondaire, et des couleurs pour les statuts (disponible, en démarche, loué). Piste : puiser dans des références locales (enseignes peintes, textiles, architecture de Brazzaville), à confirmer sur le terrain.
2. Typographie. Deux polices maximum, avec support complet du français, chargeables légèrement (sous-ensemble) à cause du coût des données.
3. Ton. Tutoiement ou vouvoiement ? Registre : direct, posé, proche. À décider.
4. Langues. Français d'abord. Lingala et kituba : question ouverte à valider sur le terrain, la recherche n'a rien trouvé de fiable.
5. Signe distinctif. Un élément de design réellement propre à Vuga (forme, motif, manière d'afficher le statut) plutôt qu'un logo générique.

## 6. Règles de produit (confiance et vérité)

- Photos : uniquement des photos réelles du logement, prises par l'annonceur, avec des contrôles (plusieurs angles, détails). Interdiction des images générées ou retouchées pour tromper. Une photo de catalogue ne doit jamais illustrer une annonce.
- Aucun faux élément : pas de faux témoignages, de faux avatars, de faux compteurs (« 10 000 utilisateurs »), de faux avis.
- Chiffres réels : n'afficher que des données vérifiables.
- Pas de chatbot ni d'assistant IA ajouté pour faire moderne. Si une fonction d'IA existe un jour, elle résout un problème précis et affiche clairement ce qu'elle fait.
- Pas de motifs trompeurs : urgence artificielle, compte à rebours truqué, bouton de refus caché.
- Transparence : si un texte ou une image est généré, le dire quand c'est important pour la confiance (jamais pour les annonces de logement).

## 7. Adaptation au contexte (lien avec le doc 07)

D'après le guide GSMA sur l'UX pour utilisateurs à faible littératie numérique, et des articles sur le design mobile-first en Afrique (qualité variable) :
- Concevoir d'abord pour l'écran petit, le téléphone d'entrée de gamme et la connexion lente, puis étendre.
- Interfaces légères, images compressées, peu de polices et de scripts.
- Textes lisibles : contraste fort (écran en plein soleil), cibles tactiles larges, libellés explicites plutôt que des icônes ambiguës.
- Parcours courts, un objectif par écran, retour en arrière toujours possible.
- Fonctionnement dégradé sans réseau (brouillon gardé, message clair).
- Éviter de copier sans adaptation des modèles d'interface occidentaux : tester avec de vrais utilisateurs locaux.

Non trouvé : source précise sur la lisibilité et les habitudes d'interface en Afrique centrale. À vérifier par des tests utilisateurs à Brazzaville.

## 8. Code et documentation

Habitudes de sortie générique à contrôler aussi dans le code et les docs :
- Commentaires qui répètent le code ; noms vagues (`data`, `handleThing`, `utils`).
- Sur-ingénierie : abstractions, options et configurations que personne n'a demandées.
- README et docs gonflés, remplis de formules d'introduction et de listes sans contenu.
- Gestion d'erreurs larges qui masquent les problèmes.
Règle : chaque ligne de code ou de doc doit répondre à un besoin réel de Vuga.

## 9. Méthode de travail

1. Décider (section 5) et écrire les choix dans un fichier de référence (`docs/` ou jetons de design).
2. Briefer l'outil avec les choix explicites ET la liste de ce qu'on refuse (le prompt « frontend aesthetics » d'Anthropic suit ce principe : polices distinctives, couleurs cohérentes, profondeur, pas de mises en page prévisibles).
3. Générer par petites pièces, pas des pages entières.
4. Auditer avec la checklist ci-dessous. Un outil de scan existe (projet GitHub « avoid-ai-design », non vérifié par nous), à évaluer avant usage.
5. Tester sur un téléphone Android d'entrée de gamme, en connexion lente, avec des utilisateurs locaux.
6. Relire à voix haute : un texte qui sonne comme une brochure est à réécrire.

## 10. Checklist avant chaque livraison

Design
- [ ] Palette et polices viennent des choix de la section 5.
- [ ] Pas de dégradé violet/bleu, pas de titre en dégradé, pas de glassmorphism.
- [ ] Pas de mise en page hero + 3 cartes + appel à l'action par défaut.
- [ ] Un seul jeu d'icônes, pas d'emoji comme icône.
- [ ] Aucune image de stock ni générée dans les annonces.
- [ ] Contraste et taille de texte vérifiés ; poids de page mesuré.

Texte
- [ ] Aucune formule « ce n'est pas X, c'est Y » ni liste de trois par réflexe.
- [ ] Pas d'adjectifs publicitaires ; chaque phrase contient un fait.
- [ ] Prix en FCFA, quartiers nommés, conditions d'entrée précises.
- [ ] Gras et tirets cadratins limités.
- [ ] Les messages d'erreur disent quoi faire.

Produit
- [ ] Aucun faux avis, faux chiffre ou faux avatar.
- [ ] Aucune fonction d'IA sans besoin précis.
- [ ] Testé sur un vrai téléphone bas de gamme.

## 11. Limites de la recherche
- Sources principalement des blogs ou des sites commerciaux ; la fiabilité varie.
- Aucun signe d'IA n'est une preuve : la plupart sont aussi des habitudes humaines.
- Les conseils sur le design africain ne sont pas spécifiques à l'Afrique centrale.
- Les « listes d'interdits » évoluent vite avec les modèles. Ce guide est à réviser régulièrement.

## Sources
- Anthropic, Prompting for frontend aesthetics (cookbook), https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics
- Why Your AI Keeps Building the Same Purple Gradient Website, https://prg.sh/ramblings/Why-Your-AI-Keeps-Building-the-Same-Purple-Gradient-Website
- How to avoid AI slop on a website built with AI (ShipThemes), https://shipthemes.com/blog/avoid-ai-slop-on-ai-built-websites
- Why AI Websites Look the Same and How to Fix It (Techarion), https://techarion.com/blog/why-ai-websites-look-the-same-how-to-make-claude-design-better
- How to Fix AI-Generated UI Designs: The Anti-Patterns Guide, https://docs.bswen.com/blog/2026-03-20-ai-generated-ui-anti-patterns/
- avoid-ai-design (GitHub), https://github.com/funboy322/avoid-ai-design
- Wikipedia, Signs of AI writing (via miroirs : https://flowingdata.com/2025/10/20/signs-of-ai-writing-on-wikipedia/ )
- Blog du Modérateur, Texte par IA : comment humaniser vos écrits, https://www.blogdumoderateur.com/texte-ia-comment-humaniser-ecrits/
- Blog du Modérateur, Le tiret cadratin est mort, https://www.blogdumoderateur.com/tiret-cadratin-mort-vive-tiret-cadratin/
- Jedha, Comment humaniser un texte IA en 2026, https://www.jedha.co/formation-ia/humaniser-texte-ia
- GSMA, AgriTech UX Design Guidebook (FR), https://www.gsma.com/solutions-and-impact/connectivity-for-good/mobile-for-development/wp-content/uploads/2025/10/AgriTech-UX-Design-Guidebook_FR.pdf
- Kolonell, Accessibilité et UX mobile-first marché africain, https://kolonell.com/fr/blog/accessibilite-ux-mobile-first-marche-africain-2026 (contenu commercial, réserve)
