# 07 – Recherche : plateformes utilisées au Congo-Brazzaville

_Recherche web du 2026-11-16. Les sources sont d'inégale qualité : plusieurs chiffres divergent et certains viennent de blogs commerciaux. Tout ce qui est ci-dessous est à confirmer sur le terrain avant de bâtir dessus._

## 1. Ce que disent les sources

### Internet et smartphones
| Donnée | Valeur | Source / fiabilité |
|---|---|---|
| Internautes (début 2025) | ~2,46 M, soit 38,4 % de la population | DataReportal/Kepios, fiable |
| Smartphones (2024) | 8 % de la population | GSMA, fiable mais chiffre très bas, à recouper |
| Utilisateurs d'internet mobile | 13 % à 19 % selon la GSMA | GSMA |
| Couverture 4G | 86 % de la population couverte | GSMA |
| Personnes couvertes mais hors ligne | ~70 % | GSMA |
| Internet mobile (abonnements, 2023) | 59,7 % | Trésor français (mesure les abonnements, pas les personnes) |
| Trafic mobile | 4G 61,6 % / 3G 37,1 % (2022) | ARPCE, via Trésor |
| Opérateurs internet mobile | MTN 67,2 % / Airtel 32,8 % (2023) | Trésor français |

Lecture : le réseau existe (4G), mais peu de gens l'utilisent : le frein est le coût des données et des téléphones, pas la couverture. La plupart des utilisateurs sont probablement sur des Android d'entrée de gamme (non confirmé : aucune part de marché Android trouvée).

### Réseaux sociaux
- Facebook : ~1,2 M utilisateurs (juillet 2025) à ~1,5 M (décembre 2025), soit 19–23 % de la population ; 58 % d'hommes (NapoleonCat).
- Instagram ≈ 151 000, LinkedIn ≈ 200 000, X ≈ 33 000 (estimations 2024 via DataReportal/Dig.Watch) : négligeables pour Vuga.
- WhatsApp : aucun chiffre trouvé. C'est une lacune à combler, parce que c'est probablement le canal central pour contacter démarcheurs et propriétaires.

### Paiement mobile
- MTN MoMo : plus de 2,6 M d'utilisateurs actifs mensuels, 45 000 agents, 30 000 commerçants (IFC/MTN, janvier 2025). MTN domine nettement sur Airtel (parts de marché mobile money très en faveur de MTN, chiffres variables selon la source).
- Enquête ARTF/DGE 2024 : 88 % des usagers utilisent MoMo/Airtel Money chaque semaine, près de la moitié presque tous les jours.
- Limites de transaction (API de paiement) : minimum 500 FCFA ; maximum 2 000 000 FCFA (MTN) et 1 500 000 FCFA (Airtel).
- Fraudes courantes : faux SMS de confirmation, faux agents demandant le code PIN, faux remboursements (source blog, à confirmer).

### Marché de la location à Brazzaville
- Canaux évoqués : groupes Facebook de location/immobilier, agences, bouche-à-oreille (sources de blogs commerciaux, faibles).
- Usages courants rapportés : 2 mois de caution + 1 mois de frais d'agence (Le Petit Journal, guide expatriés) ; commission d'agence d'1 à 2 mois de loyer (blog).
- Acteurs existants repérés : Brazza Immo (agence avec catalogue en ligne), expat.com (agrégateur peu ciblé), Airbnb (courts séjours).
- Non trouvé : le fonctionnement réel des démarcheurs, leur cadre légal, et l'existence d'une plateforme dédiée à la location longue durée qui domine le marché.

## 2. Ce que ça change pour Vuga

1. Mobile-first et léger, pas « app lourde seulement ». Avec 8 % de smartphones et des données chères : application peu volumineuse, images compressées, et version web légère (PWA) accessible depuis un navigateur sans installation.
2. Notifications multi-canal. La notification « c'est ton tour dans la file » est critique. Un utilisateur sans données ne verra pas une notification push : prévoir SMS (et WhatsApp si possible) en plus du push.
3. WhatsApp comme pont, pas comme concurrent. Les démarcheurs y sont déjà : boutons « contacter sur WhatsApp », publication facilitée depuis WhatsApp, partage des annonces Vuga vers WhatsApp et Facebook. Le chat intégré passe en phase 2.
4. MTN MoMo en premier, Airtel Money ensuite. Tout paiement (acompte) doit passer par ces deux moyens, avec des messages clairs contre les arnaques (« Vuga ne demande jamais votre code PIN »).
5. Facebook comme canal d'acquisition : c'est là que se trouve l'offre actuelle. Reprendre les annonces des groupes (avec accord) pour démarrer.
6. Prix en FCFA, conditions d'entrée standard (caution 2 mois, frais d'agence 1 mois) affichées comme champs dédiés pour que la recherche filtre sur le coût réel d'entrée.
7. Option USSD/SMS à étudier pour la phase 2 si l'adoption smartphone reste faible (consulter un statut ou confirmer sa place en file par SMS).

## 3. Ce qu'il reste à vérifier (terrain)
- Part réelle de WhatsApp vs Facebook chez les chercheurs et les démarcheurs.
- Modèles de téléphones, version d'Android, forfaits données typiques.
- Concurrents locaux réels (existe-t-il une app/site dominant ?).
- Rôle et commissions exacts des démarcheurs, cadre légal.

## Sources
- DataReportal, Digital 2025: The Republic of the Congo, https://datareportal.com/reports/digital-2025-republic-of-the-congo
- NapoleonCat, utilisateurs de réseaux sociaux au Congo, https://napoleoncat.com/stats/social-media-users-in-congo/2025
- Dig.Watch, Republic of Congo, https://dig.watch/republic-of-congo
- GSMA, rapport Congo, https://www.gsma.com/newsroom/press-release/new-gsma-report-digital-reforms-could-unlock-fcfa-870-billion-and-connect-over-540000-more-people-in-the-republic-of-the-congo-by-2030/
- Direction générale du Trésor, Le secteur du numérique au Congo-Brazzaville, https://www.tresor.economie.gouv.fr/Pays/CG/le-secteur-du-numerique
- IFC / MTN Congo (AllAfrica), https://fr.allafrica.com/stories/202501170396.html
- Le Petit Journal, Loger à Brazzaville, https://lepetitjournal.com/vivre-republique-congo/loger-brazzaville-guide-394087
- Docs Rafiki, couverture Congo-Brazzaville (limites de paiement), https://docs.rafiki-api.com/docs/country-coverage-africa-congo-brazzaville
- Blogs I am Beezy (marché locatif, mobile money) : source promotionnelle, utilisée avec réserve.
