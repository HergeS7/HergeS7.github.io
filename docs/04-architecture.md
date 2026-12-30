---
title: "04 · Architecture du portfolio"
status: validated
phase: 4
agent: Winston (architecte)
sources:
  - docs/00-brief.md
  - docs/02-prd.md
  - docs/03-design-system.md
  - docs/design/base-connaissances.md
  - docs/constitution.md
---

# 04 · Architecture du portfolio

> Phase 4 (architecture). Statut : **validé par Serge le 2026-12-30** (fin de la phase 4). Commencée le 2026-12-28 alors que la phase 3 reste ouverte (constitution, règle 11, exception du 2026-12-28).
> Pour chaque choix : la valeur, le rôle, le pourquoi.

## 1. Outil de construction (stack)

**Décidé par Serge le 2026-12-30 : Astro, avec React et Tailwind CSS là où un composant les demande.**

- **Ce que c'est :** Astro fabrique le site à l'avance sous forme de pages HTML prêtes. Il n'y a ni serveur ni base de données à faire tourner.
- **Rôle de React :** faire fonctionner les composants interactifs pris dans les librairies de la base de connaissances (React Bits, 21st.dev, Skiper UI, Vengeance UI, shadcn ; `base-connaissances.md`, section 4). Ils ne sont chargés qu'aux endroits où ils servent (les « îles » d'Astro). Le reste de la page n'envoie pas de code au navigateur.
- **Rôle de Tailwind CSS :** la mise en forme. La plupart de ces librairies l'utilisent, et les valeurs du design system (couleurs, polices, espacements) y deviennent des réglages uniques, partagés par tout le site.
- **Pourquoi :**
  - **Performance :** très peu de code envoyé au navigateur, donc le meilleur moyen de tenir Lighthouse mobile ≥ 90 (constitution, règle 7).
  - **Gratuit :** un site statique se publie sans frais sur GitHub Pages (brief, section 13 bis).
  - **Ajout de contenu :** chaque projet est un fichier texte (Markdown), un par langue. Ajouter un projet revient à copier un fichier et à le remplir. C'est la procédure à écrire et à tester en phase 8.
  - **Bilingue :** Astro gère nativement le FR et l'EN, avec des adresses par langue (brief, section 10).
  - **Compatibilité :** il accueille les composants React des références de Serge.
- *Écartés :*
  - Next.js : prévu pour des applications, il envoie plus de code au navigateur sans rien apporter de plus à un portfolio.
  - Webflow et Framer : payants dès qu'on utilise son propre nom de domaine, et moins maîtrisables pour la mesure et le consentement.
  - HTML écrit à la main : chaque projet ajouté serait recopié dans les deux langues, avec un risque d'erreur.
- **Réserve :** si les références visuelles de Serge sont un modèle Framer ou Webflow complet, ce choix est à revoir.
- **Versions installées (S-01, 2026-12-30) :** Astro 7.5.5 ; React 19.3.1 (avec `@astrojs/react` 7.1.11) ; Tailwind CSS 4.3.5 (avec `@tailwindcss/vite` 4.3.5) ; Node.js 24.19.0 et npm 11.17.0 sur l'ordinateur de Serge. Les versions exactes sont figées dans `package-lock.json`.
  - *Alertes `npm audit` à l'installation :* 6 (dans `svgo`, `css-what`, `domutils`, outils utilisés seulement pendant la construction, sur nos propres fichiers ; rien n'en part dans le site publié). La correction proposée revient à Astro 5 : écartée. À revoir en phase 7.

## 2. Hébergement et adresse du site

**Décidé par Serge le 2026-12-30 : hébergement sur GitHub Pages, à l'adresse GitHub gratuite.**

- **Valeur :** `https://<nom-d-utilisateur>.github.io`, soit **`herges7.github.io`**. Nom d'utilisateur GitHub de Serge : `HergeS7` (capture de son profil, 2026-12-30) ; GitHub Pages écrit l'adresse en minuscules. Pour que le site soit à la racine de cette adresse, sans `/portfolio` à la fin, le dépôt devra s'appeler `HergeS7.github.io`. (Le nom d'auteur réglé dans git sur l'ordinateur, « Herge7 », est différent et n'intervient pas dans l'adresse.)
- **Rôle :** l'adresse du site sur le CV, LinkedIn et les candidatures.
- **Pourquoi (Serge) :** rester gratuit au lancement (brief, section 13 bis).
- **Limite acceptée :** l'adresse porte le pseudo GitHub, pas le nom de Serge.
- **Pistes pour plus tard, sans rien reconstruire :**
  - Renommer le compte GitHub au nom de Serge (gratuit, réglage de son compte) : l'adresse change en conséquence.
  - Brancher un nom de domaine personnel (environ 10 à 15 € par an, prix à vérifier) ; GitHub Pages l'accepte sans frais.
  - Dans les deux cas, les liens déjà diffusés doivent être mis à jour : mieux vaut trancher avant la diffusion du 11 janvier 2027.
- *Écarté pour l'instant :* un nom de domaine personnel.
- **Déploiement :** automatique à chaque envoi sur la branche principale, par GitHub Actions (gratuit). Détail en section 4.
- **Dépôt public, `docs/` compris. Décidé par Serge le 2026-12-30 (S-02).** GitHub Pages gratuit exige un dépôt public : `docs/`, `.claude/` et `_bmad/` y sont lisibles par tous.
  - **Pourquoi :** aucun nom réel de client n'y figure (02-prd, section 4), et la méthode de travail avec l'IA peut servir de preuve du positionnement « consultant augmenté ».
  - **Conséquence acceptée :** ce qui est publié reste dans l'historique de git, même si on le retire plus tard. Rien de confidentiel ne doit entrer dans `docs/` (constitution, règle 2).
  - *Écarté :* sortir `docs/` du dépôt (les documents ne seraient plus sauvegardés ni suivis).

## 3. Langues et adresses des pages

**Décidé par Serge le 2026-12-30.**

| Page | Français | Anglais |
|---|---|---|
| Accueil | `/` | `/en/` |
| Projet (exemple 180DC) | `/projets/180dc/` | `/en/projects/180dc/` |

- **Rôle :** une adresse stable par page et par langue, à envoyer telle quelle selon la candidature.
- **Pourquoi :**
  - Le français est la langue de référence (brief, section 10) : il prend l'adresse la plus courte.
  - Pas de bascule automatique selon la langue du navigateur : elle se trompe souvent (un navigateur réglé en anglais ne dit pas la langue préférée du visiteur) et empêcherait d'envoyer une version précise.
  - Adresses traduites (`/projets/`, `/projects/`) : lisibles dans un aperçu LinkedIn, utiles à la recherche dans chaque langue.
- **Sélecteur de langue :** FR · EN, visible en haut de chaque page ; il mène à la même page dans l'autre langue, pas à l'accueil.
- **Référencement :** chaque page déclare sa version dans l'autre langue (balises `hreflang`), pour que les moteurs de recherche proposent la bonne.
- *Écarté :* la détection automatique de la langue ; le français sous `/fr/` (adresse plus longue pour la langue principale, sans gain).

## 4. Arborescence du dépôt et emplacement du contenu

**Proposé par Winston et validé par Serge le 2026-12-30.**

```
HergeS7.github.io/                  ← le dépôt, publié à herges7.github.io
├─ src/
│  ├─ content/projets/
│  │  ├─ fr/180dc.md  mtspro.md  baic.md     ← un fichier par projet et par langue
│  │  └─ en/180dc.md  mtspro.md  baic.md
│  ├─ pages/
│  │  ├─ index.astro                    ← accueil FR  (/)
│  │  ├─ projets/[projet].astro         ← pages projet FR (/projets/…/)
│  │  ├─ confidentialite.astro          ← page « Confidentialité » FR
│  │  └─ en/ index.astro  projects/[projet].astro  privacy.astro
│  ├─ components/                       ← sections et composants (Astro ; React seulement s'il le faut)
│  ├─ i18n/ fr.json  en.json            ← textes de l'interface (boutons, menus) dans les deux langues
│  ├─ assets/                           ← photos préparées pour le web (converties automatiquement)
│  └─ styles/                           ← valeurs du design system (couleurs, polices, espacements)
├─ public/cv/ cv-fr.pdf  cv-en.pdf      ← les deux CV
├─ public/fonts/                        ← polices hébergées avec le site
├─ docs/                                ← la méthode et les décisions (ce dossier)
├─ media-src/                           ← photos d'origine de Serge, jamais envoyées en ligne (.gitignore)
└─ .github/workflows/deploy.yml         ← publication automatique
```

- **Où vit le contenu :** chaque projet est un fichier Markdown (texte simple avec quelques champs en tête : nom, rôle, lieu, la bonne question, le chiffre clé…). Astro vérifie qu'aucun champ obligatoire ne manque : une page incomplète bloque la publication au lieu de partir en ligne à moitié vide.
- **Ajouter un projet :** copier un fichier existant dans `fr/` et dans `en/`, le remplir, ajouter ses images, envoyer. Procédure détaillée et testée en phase 8.
- **Photos :** les originaux restent dans `media-src/` (exclu de git). Les versions retenues sont copiées dans `src/assets/` ; Astro les convertit en AVIF et WebP aux bonnes dimensions (constitution, règle 8).
- **Publication :** à chaque envoi sur la branche `main`, GitHub Actions construit le site et le publie sur GitHub Pages. Si la construction échoue, l'ancienne version reste en ligne.
- **Page « Confidentialité » :** ajoutée à l'arborescence de `02-prd.md`, car elle est requise par la mesure d'audience (playbook, `references/analytics.md`) : elle dit ce qui est mesuré et pourquoi.

## 5. Mesure d'audience et consentement

### Outil : PostHog

**Décidé par Serge le 2026-12-30.**

- **Rôle :** répondre aux questions Q1 à Q5 du brief (section 12).
- **Pourquoi :**
  - Les questions du brief portent sur des parcours (Q3 : « parmi ceux qui ont ouvert un projet, combien cliquent sur le contact ? »). PostHog suit des événements précis et des entonnoirs ; Clarity montre surtout des cartes de clics page par page.
  - Données conservées un an et interrogeables en SQL ou exportables : une vraie base d'analyse pour la revue mensuelle.
  - Gratuit à cette échelle : 1 million d'événements et 5 000 enregistrements de visite par mois (relevé du 2026-12-30 sur posthog.com/pricing et posthog.com/faq).
- **Point à surveiller :** les pages de PostHog se contredisent sur la durée de conservation des enregistrements de visite en offre gratuite (1 an selon la FAQ, 1 mois selon une page de prix). Les événements, qui portent les questions Q1 à Q5, ne sont pas concernés. À revérifier au moment de l'installation.
- *Écarté :* Microsoft Clarity (gratuit sans limite, mais enregistrements gardés 30 jours, export limité aux derniers jours en totaux, événements sur mesure limités).

### Réglages (validés par Serge le 2026-12-30)

- **Hébergement des données :** PostHog Cloud EU (données stockées dans l'Union européenne), le plus simple pour le RGPD.
- **Chargement :** le script PostHog n'est chargé qu'après « Accepter ». Sans accord, rien n'est chargé ni collecté (constitution, règle 13).
- **Enregistrements de visite :** activés, tout texte saisi masqué. Le site n'a pas de formulaire en v1, mais le réglage protège les ajouts futurs.
- **Bandeau de consentement :** composant écrit pour le site, sans service tiers (un script de moins). En bas de page, discret, « Refuser » aussi visible qu'« Accepter » (constitution, règle 6). Le choix est gardé dans le navigateur du visiteur et modifiable depuis la page « Confidentialité ».
- **Loi marocaine (loi 09-08, CNDP) :** obligations à vérifier avant la mise en ligne (phase 7) ; je ne les ai pas encore lues.

### Plan de marquage (validé par Serge le 2026-12-30)

Chaque événement répond à une question du brief (constitution, règle 14).

| Événement | Déclencheur | Propriétés | Question |
|---|---|---|---|
| `$pageview` (automatique) | Chargement d'une page | page, langue, site de provenance, appareil, pays | Q4, Q5 |
| `$pageleave` (automatique) | Départ d'une page | page, profondeur de défilement | Q1, Q4 |
| `projet_ouvert` | Clic sur un projet depuis l'accueil ou une sortie de page projet | projet, position, page d'origine | Q2 |
| `chiffre_cle_vu` | Le chiffre clé d'un projet entre à l'écran | projet | Q2 |
| `contact_clic` | Clic sur « Me contacter », « Copier l'adresse » ou LinkedIn | canal, page, section | Q3 |
| `cv_telecharge` | Clic sur « Télécharger le CV » | langue du CV, page, section | Q3 |

- **Liens de candidature :** les liens envoyés par Serge portent une marque de provenance (paramètres `utm_`, par exemple `?utm_source=candidature`), que PostHog lit automatiquement (Q5).
- *Écarté :* `langue_changee` (proposé dans le modèle du playbook) : il ne répond à aucune des questions Q1 à Q5.

### Stockage à long terme

**Validé par Serge le 2026-12-30 : reporté après la mise en ligne.** PostHog garde déjà un an de données. Un export mensuel automatique (GitHub Actions, vers un dépôt privé séparé) sera mis en place avant la fin de cette année de conservation. Il demandera une clé d'accès PostHog rangée dans les secrets de GitHub, jamais dans le dépôt (constitution, règle 12).

## 6. Scripts tiers

Constitution, règle 9 : chacun listé et justifié ici.

| Script | Rôle | Chargé quand | Justification |
|---|---|---|---|
| PostHog | Mesure d'audience | Seulement après « Accepter » | Répond aux questions Q1 à Q5 (section 5) |

C'est le seul. Les polices sont hébergées avec le site, pas chargées depuis Google Fonts : aucune requête vers un tiers sans consentement, et un affichage plus rapide. Les composants React venus des librairies de Serge font partie du site lui-même, pas des scripts tiers, mais chacun est noté avec sa licence dans `03-design-system.md` au moment de son ajout.

## 7. Budgets de performance

**Validé par Serge le 2026-12-30.** Mesurés sur mobile, sans consentement donné (c'est ce que voit Lighthouse et un nouveau visiteur).

| Mesure | Budget | Source |
|---|---|---|
| Score Lighthouse mobile | ≥ 90 sur chaque page | Constitution, règle 7 |
| Affichage du plus grand élément (LCP) | < 2,5 s | Playbook, `quality-gates.md` |
| Décalage de mise en page (CLS) | < 0,1 | Idem |
| Réactivité au clic (INP) | < 200 ms | Idem ; la base de connaissances veut des boutons « réactifs à la seconde où on clique » |
| Poids de la page d'accueil | < 1 Mo au total, images comprises | Proposé : de quoi charger vite en 4G |
| Code envoyé au navigateur (JavaScript) | < 100 Ko compressés sur l'accueil | Proposé : laisse la place à quelques composants animés |
| Polices | 2 familles, au format WOFF2, limitées aux caractères utilisés | Proposé |

Un budget dépassé bloque la story concernée jusqu'à correction, ou jusqu'à une acceptation écrite de Serge dans `07-audit.md`.
