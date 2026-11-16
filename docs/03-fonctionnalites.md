# 03 – Fonctionnalités

## Périmètre MVP (à valider)
Le noyau qui résout le problème central :

1. Comptes et profils (chercheur / propriétaire / agence).
2. Publication d'annonces (photos, prix, quartier, caractéristiques).
3. Recherche optimisée (voir ci-dessous).
4. Demande de visite / réservation.
5. Statut en temps réel + file d'attente (voir 04).
6. Chat simple (ou lien WhatsApp au départ).
7. Vérification des annonceurs.

## Phase 2
- Famille d'accueil et colocation (problème de confiance différent : on choisit des personnes, pas un bien).
- Avis et notation.
- Offre haut de gamme.
- Paiement de l'acompte de réservation par Mobile Money.

## Recherche optimisée (critères adaptés à Brazzaville, à valider)
- Quartier (Poto-Poto, Moungali, Talangaï, Bacongo, Makélélé, Ouenzé, Mfilou…).
- Budget (loyer mensuel).
- Type : chambre, studio, appartement, maison.
- Eau et électricité : disponibilité et fiabilité.
- Conditions d'entrée : mois d'avance, caution, frais d'agence.
- Nombre de pièces, meublé ou non, accès routier.
- Disponibilité uniquement par défaut (les logements loués n'apparaissent pas).

## Contraintes techniques (adaptées suite à la recherche, voir 07)
- Peu de smartphones et données chères : application légère + version web légère (PWA), images compressées, mode dégradé.
- Notifications par SMS en plus du push (la file d'attente en dépend), avec lien WhatsApp.
- WhatsApp comme pont : bouton « contacter sur WhatsApp », partage d'annonces vers WhatsApp/Facebook. Chat intégré en phase 2 (à confirmer).
- MTN MoMo d'abord, Airtel Money ensuite, pour tout paiement. Message anti-arnaque : Vuga ne demande jamais le code PIN.
- Champs dédiés aux conditions d'entrée (caution, avance, frais d'agence) pour filtrer sur le coût réel d'entrée.
- Prix en FCFA. Langue : français.
