# Mesure du comportement des visiteurs

But : savoir ce que les visiteurs font vraiment (temps par page, profondeur de défilement, clics, parcours, abandons), garder ces données dans le temps et les analyser pour améliorer le site.

La mesure se prépare dès le cadrage. Ajoutée après coup, elle répond à des questions que personne n'a posées.

## Qui fait quoi, phase par phase

| Phase | Agent | Travail sur la mesure |
|---|---|---|
| 0 Cadrage | Mary | Écrire les questions qu'on veut pouvoir trancher (ex. : « les recruteurs lisent-ils les pages projet jusqu'au chiffre clé ? ») et les indicateurs de succès |
| 2 Contenu | John | Pour chaque page, l'action attendue du visiteur (ouvrir un projet, télécharger le CV, cliquer sur LinkedIn, écrire) |
| 3 Design | Sally (UX) | Pour chaque section, ce qu'on observe (défilement, clics, temps) et ce qui prouverait qu'elle marche ou non |
| 4 Architecture | Winston | Choix de l'outil, consentement, stockage à long terme, liste des événements (plan de marquage) |
| 5 Découpage | Sofia | Stories dédiées : installation, consentement, événements, export automatique |
| 7 Qualité | Amelia | Vérifier que chaque événement remonte, que rien n'est collecté sans consentement, que les données personnelles sont masquées |
| Après mise en ligne | Mary + Sally | Revue mensuelle : lire les données, formuler une hypothèse, changer une seule chose, mesurer l'effet |

## Plan de marquage (modèle)

| Événement | Déclencheur | Propriétés | Question servie |
|---|---|---|---|
| `page_vue` | Chargement d'une page | page, source, appareil | D'où viennent les visiteurs ? |
| `projet_ouvert` | Clic sur une carte projet | projet, position dans la liste | Quels projets attirent ? |
| `chiffre_cle_vu` | Le chiffre clé d'un projet entre à l'écran | projet | Les visiteurs vont-ils jusqu'au résultat ? |
| `cv_telecharge` | Clic sur le CV | page d'origine | Le site déclenche-t-il l'action visée ? |
| `contact_clic` | Clic sur LinkedIn, mail ou formulaire | canal, page | Idem |
| `langue_changee` | Bascule FR/EN | langue choisie | Faut-il revoir la langue par défaut ? |

Le temps passé, la profondeur de défilement et les cartes de clics viennent automatiquement de l'outil ; le plan de marquage ajoute les actions qui comptent pour Serge.

## Outils (relevé de décembre 2026, à revérifier en phase 4)

- **PostHog** : événements, cartes de clics et de défilement, enregistrements de sessions, requêtes SQL et export. Offre gratuite mensuelle (1 million d'événements, 5 000 enregistrements), données conservées un an. Le plus adapté pour constituer une base de données à analyser.
- **Microsoft Clarity** : gratuit sans limite de trafic, cartes de clics et de défilement, enregistrements, clics rageurs. Données conservées 30 jours seulement, et l'API d'export ne renvoie que les 1 à 3 derniers jours, en agrégats : il faut un export quotidien automatique pour garder un historique.
- Un seul outil de comportement à la fois, pour limiter les scripts tiers (constitution, règle 9).

## Stockage à long terme

Une tâche planifiée (GitHub Actions, gratuite) exporte chaque jour les données dans un fichier daté (`analytics/AAAA-MM-JJ.json` ou CSV), dans un repo privé séparé du site. C'est la base de données que Serge analyse ensuite (Python, Excel, tableau de bord).

## Vie privée et consentement

- Visiteurs de l'Union européenne, du Royaume-Uni et de Suisse : consentement obligatoire avant tout cookie de mesure. Clarity l'applique lui-même depuis le 31 octobre 2025.
- Vérifier aussi les obligations marocaines (loi 09-08, CNDP) en phase 4.
- Bandeau de consentement discret, en bas de page, avec « Refuser » aussi visible qu'« Accepter ». Sans consentement, rien n'est collecté.
- Champs de saisie et données personnelles masqués dans les enregistrements.
- Page « Confidentialité » qui dit ce qui est mesuré et pourquoi.
