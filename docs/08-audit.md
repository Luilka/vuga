# 08 – Audit de la documentation (docs 01 à 06)

_Date : 2026-11-16. Chaque point indique la gravité et l'action._

## Synthèse
Les docs posent bien l'idée et le cœur du produit, mais reposent encore sur des hypothèses non validées et comportent un défaut de conception dans le cycle de vie (point 1), un risque juridique (point 2) et des lacunes d'adaptation au contexte (désormais couvertes par le doc 07).

## Problèmes de conception

### 1. [Critique] Le cycle de vie mélange l'état du logement et l'état des visites (doc 04)
`Visite demandée` est un état du logement, mais plusieurs chercheurs peuvent demander des visites en même temps. Un logement ne peut pas être dans un seul état « visite demandée ».
Action : séparer deux objets : le logement (Disponible / En démarche / Loué / Retiré) et la visite (demandée / confirmée / effectuée / manquée / annulée). Seul le verrouillage « En démarche » est exclusif. Corrigé dans le doc 04.

### 2. [Critique] Le verrouillage et l'acompte touchent à la monnaie électronique (docs 04, 05)
Recevoir, garder puis rembourser un acompte peut relever d'une activité réglementée (établissement de paiement, ARTF/APEP) au Congo. Non vérifié.
Action : ne pas détenir de fonds au début ; passer par l'API d'un opérateur/agrégateur agréé, ou verrouiller sans argent (engagement + historique) en phase 1. Consulter un juriste local.
Mise à jour : recherche faite dans le doc 09. Le règlement CEMAC de 2018 réserve les services de paiement aux établissements agréés et impose le cantonnement des fonds clients ; rien trouvé sur le séquestre pour une plateforme. Le doc 05 est gelé tant que les devis et l'avis juridique manquent.

### 3. [Élevée] Concurrence et équité de la file d'attente (doc 04)
Non spécifié : deux chercheurs qui lancent les démarches à la même seconde, ordre strict ou non, que faire si le suivant ne répond pas, la file est-elle limitée.
Action : définir les règles (premier enregistré gagne, taille maximale de file, délai de réponse) avant de coder. Ajouté au doc 04.

### 4. [Élevée] Faille de confiance : l'annonceur contrôle les statuts (doc 04)
Un annonceur peut marquer « Loué » pour retirer un logement, faire pression, ou garder pour lui une commission. Le chercheur ne peut pas contester.
Action : confirmation côté chercheur quand c'est possible, signalement, et score de fiabilité des annonceurs.

### 5. [Élevée] Contradictions entre docs
- Le chat est une fonction demandée à l'origine ; docs 02/03 disent « lien WhatsApp d'abord ». Le doc 07 recommande de reporter le chat intégré : décision à acter.
- Famille d'accueil/colocation faisait partie de ta liste (4 fonctions) ; je l'ai reportée en phase 2 de ma propre initiative. À confirmer par toi.

## Lacunes (documents manquants)
| Lacune | Gravité | Action |
|---|---|---|
| Analyse de la concurrence (Facebook, agences, Brazza Immo, autres) | [Élevée] | Partiellement dans 07, à approfondir sur le terrain |
| Données personnelles : pièces d'identité, téléphones, photos, stockage et droit applicable | [Élevée] | Créer un doc légal/privacy |
| Notifications (SMS, push, WhatsApp) : coût et canaux | [Élevée] | Prise en compte dans 07 ; à chiffrer |
| Modération et signalement des annonces/utilisateurs | [Moyenne] | À définir pour le MVP |
| Indicateurs de succès (KPI) | [Moyenne] | Ex. % d'annonces à jour, délai moyen avant location, visites inutiles évitées |
| Stratégie de lancement (quartiers, premiers partenaires) | [Élevée] | Décidée en principe (1–2 quartiers), mais non choisie |
| Choix technique (une base mobile+web ?) | [Moyenne] | Volontairement reporté, à traiter avant le développement |
| Hors ligne / réseau instable | [Moyenne] | Intégré dans 03 |

## Hypothèses non validées
1. Les annonceurs accepteront de mettre à jour les statuts en temps réel.
2. Les chercheurs feront confiance à la file d'attente et au verrouillage.
3. Les démarcheurs verront Vuga comme un partenaire et non une menace.
4. Les statistiques de plateformes (doc 07) sont fiables et représentent les cibles de Vuga.
5. La caution de 2 mois et les frais d'agence de 1 mois sont la norme (source unique).

Action : valider les points 1, 2 et 3 par des entretiens (locataires, propriétaires, démarcheurs) avant de développer.

## Qualité des sources (doc 07)
- Fiables : DataReportal, GSMA, Trésor français, IFC/MTN.
- À prendre avec réserve : blogs commerciaux (I am Beezy), chiffres NapoleonCat qui varient selon le mois, chiffre « 8 % de smartphones » à recouper.
- Manquants : WhatsApp, part d'Android, concurrents locaux, cadre légal des démarcheurs.

## Priorités recommandées
1. Corriger le modèle d'états (fait).
2. Valider avec le terrain les hypothèses 1 à 3.
3. Trancher : chat intégré ou WhatsApp ; colocation en phase 2 ou non.
4. Vérifier le cadre juridique de l'acompte.
5. Choisir les quartiers de lancement.
