# 09 – Paiement : comment fonctionnent les agrégateurs (préalable au modèle économique)

_Recherche web du 2026-11-16. Beaucoup de sources sont des pages de vendeurs ou des blogs commerciaux : aucun tarif ni règle juridique ci-dessous n'est confirmé. Il faut des devis écrits et un avis juridique avant de décider._

## 1. Deux façons d'encaisser avec MTN MoMo / Airtel Money

### A. Intégration directe aux opérateurs
- MTN propose une API avec deux produits : Collections (encaisser un client) et Disbursements (envoyer de l'argent vers un portefeuille). Airtel a une Open API équivalente (collection, disbursement, remboursement, sandbox).
- Il faut un compte marchand auprès de MTN Business / Airtel Business à Brazzaville. Un blog annonce 2 à 4 semaines (non confirmé).
- Avantage : pas de commission d'intermédiaire. Inconvénient : deux contrats, deux intégrations, deux logiques de rappel (webhooks) à gérer.

### B. Via un agrégateur (une seule intégration)
Acteurs trouvés qui annoncent couvrir le Congo-Brazzaville (XAF, MTN + Airtel) : Monerails, Rafiki, Payfonte, GeniusPay, wazo-pay, MaxiCash, et pawaPay (partenariat Airtel, annoncé pour les transferts entrants). 
Attention : la couverture n'est pas universelle. Moneroo liste Airtel Congo en RDC (pas Brazzaville) et Eversend ne couvre pas le Congo pour Airtel. Flutterwave, CinetPay et PayDunya sont cités par des blogs sans confirmation de couverture. À vérifier fournisseur par fournisseur.
- Avantage : un seul contrat, une seule API, gestion unifiée des doublons et rappels, paiements groupés (reversements).
- Inconvénient : une commission supplémentaire, dépendance à un tiers.

## 2. Ce que coûte l'encaissement
| Source | Chiffre | Fiabilité |
|---|---|---|
| Monerails (tarif public) | 4,5 % par encaissement MTN | Fournisseur |
| Comparatifs de blogs | 1 à 3 % (MTN) | Faible |
| Airtel, MTN, autres agrégateurs | Aucun tarif trouvé | Inconnu |

Limites techniques (API Rafiki) : minimum 500 FCFA ; maximum 2 000 000 FCFA (MTN) et 1 500 000 FCFA (Airtel).
Conséquence : sur un petit paiement, la commission peut manger une part importante de la marge. À chiffrer avec de vrais devis.

## 3. Le point juridique : qui a le droit de détenir l'argent ?
D'après le règlement CEMAC de 2018 sur les services de paiement :
- Seuls les établissements de crédit, de microfinance et les établissements de paiement agréés peuvent fournir des services de paiement. L'agrément est national, après avis de la COBAC.
- Les fonds de la clientèle non utilisés doivent être cantonnés sur des comptes auprès d'un établissement de crédit.
- La COBAC réfléchit à un statut pour agrégateurs/fintechs, signe que le cadre évolue.
- Aucune source trouvée sur le séquestre (escrow) pour une plateforme/marketplace. C'est une zone grise que seul un juriste local peut trancher.

Conséquence pour Vuga : collecter un acompte, le garder pendant la démarche, puis le rembourser ou le reverser ressemble à de la détention de fonds clients. À éviter tant que le cadre n'est pas clarifié.

## 4. Conséquences sur le modèle économique (doc 05)

1. Encaisser seulement ses propres revenus. Frais de service Vuga, abonnement d'agence, mise en avant : l'argent est à Vuga dès l'encaissement, pas de détention pour le compte d'un tiers. C'est le cas le plus sûr.
2. Pas d'acompte détenu par Vuga en phase 1. Pour limiter les abus de la file d'attente : engagement du chercheur, historique de fiabilité, limite d'un verrou à la fois, plutôt qu'un dépôt remboursable.
3. Commission sur le loyer : difficile à prouver. Si le loyer et la caution se paient hors Vuga, rien ne prouve la location. Y faire transiter l'argent implique détention/passage de fonds (point 3). Piste : un frais de réussite forfaitaire déclaré par l'annonceur et vérifié par la confirmation du locataire.
4. Si un acompte reste souhaité : passer par un partenaire déjà agréé qui assume la détention des fonds (agrégateur ou opérateur), après confirmation écrite de sa position juridique.
5. Aucun frais de paiement n'est connu : ne pas fixer de prix avant d'avoir des devis.

## 5. À faire avant de décider
- Demander des devis écrits : MTN Business, Airtel Business, et 2 à 3 agrégateurs (Rafiki, Monerails, pawaPay, Payfonte, GeniusPay) : frais de collecte et de payout, délai d'activation, sandbox, conditions KYC/KYB pour une startup congolaise, règlement J+?.
- Demander à chacun : « une plateforme peut-elle conserver temporairement un acompte et le rembourser ? Sous quel agrément ? »
- Consulter un juriste congolais/CEMAC sur : détention d'acompte, statut de la plateforme, commissions de démarcheurs.
- Créer l'entité juridique de Vuga si ce n'est pas fait (les comptes marchands l'exigent probablement).

## Sources
- MTN MoMo API, https://momo.mtn.com/api-fr/
- Simiz, API de paiement mobile Congo-Brazzaville, https://simiz.io/blog/api-paiement-mobile-congo-orchestrateur
- Monerails, couverture Congo-Brazzaville, https://monerails.com/coverage/congo-brazzaville
- Rafiki, Congo-Brazzaville, https://docs.rafiki-api.com/docs/country-coverage-africa-congo-brazzaville
- Payfonte, fournisseurs pris en charge, https://docs.payfonte.com/en/guides/introductions/supported-providers.md
- Moneroo, méthodes de paiement, https://docs.moneroo.io/payouts/available-methods
- Eversend, Airtel Money, https://eversend.co/platform/rails/airtel-money
- GeniusPay, documentation marchand, https://pay.genius.ci/doc
- Kolonell, guide technique Airtel Money, https://kolonell.com/fr/blog/integrer-airtel-money-niger-gabon-congo-guide-technique-2026
- pawaPay / Airtel Money Africa, https://techafricanews.com/2025/08/08/airtel-money-africa-expands-pawapay-partnership-to-boost-cross-border-payments/
- BEAC, Règlement du 21 décembre 2018 relatif aux services de paiement dans la CEMAC, https://liziba.cg/wp-content/uploads/2020/11/Reglement-du-21-decembre-2018-relatif-aux-services-de-paiement-dans-la-CEMAC.pdf
- BEAC, Rapport sur les services de paiement dans la CEMAC 2024, https://www.beac.int/wp-content/uploads/2026/04/RAPPORT-SUR-LES-SERVICES-DE-PAIEMENT-DANS-LA-CEMAC-2024-.pdf
- Ecomatin, COBAC et services de paiement, https://ecomatin.net/transactions-financieres-la-cobac-durcit-les-conditions-des-services-de-paiement
