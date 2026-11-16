# 04 – Cycle de vie d'un logement

C'est la règle la plus importante du produit. Brouillon à valider : états, délais et déclencheurs.

## Deux objets distincts (corrigé suite à l'audit, voir 08)
Plusieurs chercheurs peuvent visiter un même logement en même temps. Les visites ne sont donc pas un état du logement : ce sont des objets séparés. Seul le verrouillage « En démarche » est exclusif.

### États du logement
```
Brouillon → Disponible → En démarche → Loué
                ↑            |
                └────────────┘
          (échec / expiration / annulation)
Disponible/En démarche → Retiré (annonceur)
```

| État | Sens | Visible dans la recherche |
|---|---|---|
| Brouillon | Annonce en cours de saisie | Non |
| Disponible | Libre, visites possibles | Oui |
| En démarche | Un chercheur a lancé la location (verrouillé) | Oui, « en cours » + file d'attente |
| Loué | Pris | Non |
| Retiré | Annonce retirée par l'annonceur ou masquée par le système (statut périmé) | Non |

### États d'une visite (un chercheur, un logement)
`Demandée → Confirmée → Effectuée` ou `Manquée` / `Annulée`.
Une visite est possible tant que le logement est Disponible. Quand il passe « En démarche », les nouvelles visites sont suspendues pour les autres chercheurs, qui rejoignent la file.

## Qui change l'état (à valider)
- Annonceur : publie, accepte/refuse une visite, marque « loué », retire l'annonce.
- Chercheur : demande une visite, lance les démarches, annule.
- Système : expiration automatique, rappels, passage au suivant dans la file.

Règle clé : chaque transition a un acteur responsable, sinon les statuts se périment.

## File d'attente
1. Un chercheur lance les démarches : le logement passe « En démarche » et se verrouille pour lui.
2. D'autres chercheurs peuvent rejoindre la file (ordre d'arrivée).
3. Si le premier abandonne, échoue ou expire, le suivant est notifié et dispose d'un délai pour confirmer.
4. Si le premier réussit : « Loué », la file est prévenue et libérée.

## Anti-abus (à valider)
- Délai limité du verrouillage (ex. 48 h, à définir).
- Possible acompte de réservation via Mobile Money (remboursable selon règles).
- Un chercheur ne peut pas verrouiller plusieurs logements en même temps.
- Historique de visites manquées visible dans le profil, pénalités en cas de répétition.

## Garder les statuts à jour côté annonceur
- Action « Loué » en un tap.
- Rappels réguliers : « Ce logement est-il toujours disponible ? ».
- Non-réponse répétée : annonce masquée automatiquement, score de fiabilité réduit.

## Règles de la file (à valider, ajouté suite à l'audit)
- Simultanéité : le premier enregistré par le serveur gagne le verrou, les autres entrent en file dans l'ordre d'arrivée.
- Taille maximale de la file (ex. 5) pour éviter les attentes irréalistes.
- Délai de réponse du suivant (ex. 12 h) ; sans réponse, il perd sa place et le suivant est notifié.
- Notification multi-canal : push, SMS et lien WhatsApp (voir 07), car beaucoup d'utilisateurs sont souvent hors ligne.
- Contestation : si un annonceur marque « Loué » sans que le chercheur en démarche ne le confirme, la situation est signalée et pèse sur son score de fiabilité.

## Questions ouvertes
- Durées exactes (verrouillage, confirmation du suivant, rappels).
- Que se passe-t-il si le logement est loué hors Vuga ?
- Acompte : montant, remboursement, qui le reçoit ?
