---
title: "05 · Plan de construction (découpage en stories)"
status: validated
phase: 5
agent: Sofia (découpage)
sources:
  - docs/02-prd.md
  - docs/03-design-system.md
  - docs/04-architecture.md
  - docs/constitution.md
  - .claude/skills/site-playbook/references/analytics.md
  - .claude/skills/site-playbook/references/quality-gates.md
---

# 05 · Plan de construction

> Phase 5 (découpage). Statut : **validé par Serge le 2026-12-30** (fin de la phase 5). Proposé par Sofia le 2026-12-30.
> Une story = une session de travail en phase 6. Chaque story dit d'où vient sa règle (Contexte), ce qu'elle touche (Fichiers), et la preuve qui la clôt (Fait quand). Une case cochée veut dire : preuve montrée, commit fait.

## 0. Comment ce plan est construit

- **Ordre (playbook, phase 5) :** socle → pages sans habillage → consentement et mesure → design (valeurs, composants, sections) → photos → animations → contenu final. Les animations viennent en dernier : elles se posent sur des pages qui marchent déjà sans elles.
- **Deux blocs selon ce qui les bloque :**
  - **Bloc A** ne prend aucune décision visuelle : il peut avancer pendant que la phase 3 attend tes références.
  - **Bloc B** a besoin de la maquette validée de l'accueil (constitution, règle 11, exception du 2026-12-28).
- **Contrôles communs à chaque story** (playbook, `quality-gates.md`) : `npm run build` passe sans nouvel avertissement ; captures mobile (375 px) et ordinateur (1440 px) de ce qui a changé ; navigation au clavier possible ; contraste AA pour tout texte ajouté. Ils ne sont pas répétés dans chaque story.
- **Textes manquants :** une story peut se terminer avec des `[À FOURNIR]` visibles. Seule la story S-18 exige qu'il n'en reste aucun.

## 1. Calendrier proposé (délai : 11 janvier 2027)

| Dates | Stories | Condition |
|---|---|---|
| 31 déc. – 2 janv. | S-01 à S-06 | Ton accord sur ce plan |
| 3 – 4 janv. | S-07 à S-09 | Compte PostHog créé par toi (S-09) |
| **4 janv.** | — | **Date limite :** maquette de l'accueil validée, contenus « Souhaitable » arrivés (02-prd, section 7) |
| 5 – 8 janv. | S-10 à S-17 | Maquette validée |
| 9 janv. | S-18, S-19 | Tous les `[À FOURNIR]` reçus |
| 10 janv. | Phase 7 : audit qualité | — |
| 11 janv. | Phase 8 : mise en ligne | — |

**Le risque principal est la maquette, pas le code.** Si elle n'est pas validée le 4 janvier, le bloc B se resserre sur 4 jours ou moins. Le site serait alors mis en ligne fonctionnel mais avec un habillage simple, puis embelli en v2.

## 2. Bloc A · socle, pages et mesure (sans décision visuelle)

### S-01 · Installer Astro dans ce dépôt
- [x] Fait (2026-12-30)
- **Contexte :** 04-architecture, sections 1 et 4.
- **Fichiers :** `package.json`, `astro.config.mjs`, `tsconfig.json`, `src/pages/index.astro` (page vide), `CLAUDE.md` (commandes confirmées), `04-architecture.md` (versions installées).
- **Fait quand :** `npm run build` passe ; `npm run dev` affiche la page vide (capture) ; les versions d'Astro, React et Tailwind sont notées dans `04-architecture.md`.

### S-02 · Publication automatique sur GitHub Pages
- [ ] Fait
- **Contexte :** 04-architecture, sections 2 et 4.
- **Fichiers :** `.github/workflows/deploy.yml`.
- **À faire par toi avant :** créer le dépôt `HergeS7.github.io` sur GitHub et activer GitHub Pages par GitHub Actions (je te guide pas à pas). L'envoi du code sur GitHub se fait avec ton accord.
- **Point à décider avec toi pendant la story :** GitHub Pages gratuit exige un dépôt **public**. Le dossier `docs/` contient tes fiches de projet et les décisions ; il serait lisible par tous. Deux options : le garder (aucun nom réel de client n'y figure, 02-prd section 4) ou le sortir du dépôt publié. **Décidé par Serge le 2026-12-30 : `docs/` reste public** (04-architecture, section 2).
- **Fait quand :** l'exécution GitHub Actions est verte (`gh run list`) et `https://herges7.github.io` répond 200 (`curl -I`).

### S-03 · Deux langues et sélecteur FR · EN
- [ ] Fait
- **Contexte :** 04-architecture, section 3.
- **Fichiers :** `astro.config.mjs` (réglage des langues), `src/i18n/fr.json`, `src/i18n/en.json`, `src/pages/en/index.astro`, `src/components/SelecteurLangue.astro`, `src/layouts/Base.astro`.
- **Fait quand :** le build produit `/` et `/en/` ; chaque page déclare sa version dans l'autre langue (`grep hreflang` dans le site construit) ; le sélecteur mène à la même page dans l'autre langue (capture).

### S-04 · Fichiers des projets et leur contrôle
- [ ] Fait
- **Contexte :** 02-prd, sections 3 et 4 ; 04-architecture, section 4.
- **Fichiers :** `src/content.config.ts` (champs obligatoires), `src/content/projets/fr/{180dc,mtspro,baic}.md`, `src/content/projets/en/{180dc,mtspro,baic}.md`.
- **Contenu :** repris tel quel du PRD en français. L'anglais est une traduction de travail, marquée « à relire par Serge ». Rien n'est ajouté.
- **Fait quand :** `npm run build` passe avec les 6 fichiers ; si on retire un champ obligatoire d'un fichier, le build échoue avec un message qui nomme le champ (sortie montrée, puis champ remis).

### S-05 · Pages projet, structure sans habillage
- [ ] Fait
- **Contexte :** 02-prd, section 3 (les 7 blocs) ; 04-architecture, section 3.
- **Fichiers :** `src/pages/projets/[projet].astro`, `src/pages/en/projects/[projet].astro`, `src/components/projet/*.astro`.
- **Fait quand :** le build produit les 6 pages (`/projets/180dc/`… `/en/projects/baic/`), chacune avec les 7 blocs dans l'ordre et des titres hiérarchisés (un seul `h1`) ; capture d'une page.

### S-06 · Accueil, structure sans habillage
- [ ] Fait
- **Contexte :** 02-prd, section 2 (les 5 sections et leur contenu).
- **Fichiers :** `src/pages/index.astro`, `src/pages/en/index.astro`, `src/components/accueil/*.astro`.
- **Fait quand :** les 5 sections apparaissent dans l'ordre, en FR et en EN ; les cartes projet mènent aux bonnes pages (liens vérifiés) ; un seul `h1`.

### S-07 · Contact et CV
- [ ] Fait
- **Contexte :** 02-prd, section 5.
- **Fichiers :** `src/components/Contact.*` (petit composant interactif : afficher le bloc, « Copier l'adresse »), `public/cv/cv-fr.pdf`, `public/cv/cv-en.pdf`.
- **Dépend de toi :** adresse e-mail, profil LinkedIn, les deux CV. En leur absence, la story se fait avec `[À FOURNIR]` et des PDF de remplacement.
- **Fait quand :** « Me contacter » ouvre le bloc à la souris et au clavier ; « Copier l'adresse » place l'adresse dans le presse-papiers (vérifié dans le navigateur) ; « Télécharger le CV » donne le PDF de la langue de la page.

### S-08 · Bandeau de consentement et page Confidentialité
- [ ] Fait
- **Contexte :** constitution, règles 6 et 13 ; 04-architecture, section 5 (réglages).
- **Fichiers :** `src/components/Consentement.*`, `src/pages/confidentialite.astro`, `src/pages/en/privacy.astro`.
- **Texte de la page :** rédigé à partir de `04-architecture` section 5 (ce qui est mesuré, pourquoi, où sont les données), relu par toi.
- **Fait quand :** le bandeau apparaît en bas à la première visite, « Refuser » aussi visible qu'« Accepter » (capture) ; le choix est gardé après rechargement ; la page Confidentialité permet de le changer ; tout se fait au clavier.

### S-09 · Mesure PostHog après consentement
- [ ] Fait
- **Contexte :** 04-architecture, sections 5 et 6 (plan de marquage) ; playbook, `analytics.md`.
- **Fichiers :** `src/scripts/mesure.ts`, ajouts dans les composants qui portent un événement (cartes projet, chiffre clé, contact, CV).
- **À faire par toi avant :** créer le compte PostHog Cloud EU et me donner la clé du projet (elle est faite pour être publique, mais elle sera rangée dans un réglage, pas dans le code).
- **Fait quand :**
  - sans « Accepter », aucune requête vers PostHog (liste des requêtes du navigateur montrée) ;
  - après « Accepter », les 4 événements du plan (`projet_ouvert`, `chiffre_cle_vu`, `contact_clic`, `cv_telecharge`) et la provenance `utm_` apparaissent dans PostHog (capture) ;
  - l'enregistrement de visite masque les textes saisis (réglage montré) ;
  - la durée de conservation des enregistrements est revérifiée et notée (04-architecture, « point à surveiller »).

## 3. Bloc B · design (après validation de la maquette)

Le détail de ces stories sera ajusté quand la maquette v2 existera : elle peut ajouter ou fusionner des composants. Les fichiers indiqués sont donc provisoires.

### S-10 · Valeurs du design system dans le code
- [ ] Fait
- **Contexte :** 03-design-system, sections 2 à 5 (complétées d'ici là).
- **Fichiers :** `src/styles/*`, réglages Tailwind, `public/fonts/*.woff2`.
- **Fait quand :** chaque couleur, police et espacement vient d'un seul endroit (recherche des couleurs écrites en dur : aucune hors de ce fichier) ; polices hébergées avec le site, en WOFF2, 2 familles au plus (04-architecture, section 7) ; contrastes recalculés par un script, tous AA.

### S-11 · Composants de base
- [ ] Fait
- **Contexte :** 03-design-system, section 7.
- **Fichiers :** `src/components/ui/*` (boutons principal et secondaire, liens, en-tête, pied de page).
- **Fait quand :** focus visible sur chaque élément cliquable (capture au clavier) ; chaque composant pris dans une librairie est noté avec sa licence dans `03-design-system.md`.

### S-12 · Accueil · premier écran
- [ ] Fait
- **Contexte :** maquette validée ; 02-prd, section 2, ligne 1 ; 03-design-system, sections 1 et 4 bis.
- **Fait quand :** conforme à la maquette (captures côte à côte) ; Lighthouse mobile ≥ 90 sur l'accueil.

### S-13 · Accueil · section Projets
- [ ] Fait
- **Contexte :** maquette ; 03-design-system, section 1 (180DC mis en avant, pas de trois colonnes égales).
- **Fait quand :** conforme à la maquette (captures) ; `projet_ouvert` toujours envoyé (S-09).

### S-14 · Accueil · Ma façon de travailler, Parcours, Contact
- [ ] Fait
- **Contexte :** maquette ; 02-prd, section 2, lignes 3 à 5.
- **Fait quand :** conforme à la maquette (captures) ; Lighthouse mobile ≥ 90 sur l'accueil.

### S-15 · Pages projet habillées
- [ ] Fait
- **Contexte :** maquette ; 02-prd, section 3.
- **Fait quand :** les 6 pages conformes (captures d'une page FR et d'une page EN) ; le chiffre clé déclenche `chiffre_cle_vu` ; Lighthouse mobile ≥ 90 sur une page projet.

### S-16 · Photos
- [ ] Fait
- **Contexte :** 02-prd, section 6 ; constitution, règle 8.
- **Fichiers :** `src/assets/*`.
- **À faire par toi :** je n'ouvre pas `media-src/` (réglage de confidentialité du projet). Tu copies les photos retenues (portrait, une image floutée par projet) dans `src/assets/`, ou tu m'autorises à le faire pour des fichiers que tu nommes.
- **Fait quand :** images servies en AVIF ou WebP avec dimensions déclarées (vérifié dans le site construit) ; texte alternatif sur chaque image qui porte du sens ; poids de l'accueil < 1 Mo (04-architecture, section 7).

### S-17 · Animations
- [ ] Fait
- **Contexte :** 03-design-system, section 6.
- **Fait quand :** chaque animation a sa version sans mouvement (capture avec `prefers-reduced-motion` activé) ; JavaScript de l'accueil < 100 Ko compressés ; CLS < 0,1.

## 4. Fin de construction

### S-18 · Contenu final
- [ ] Fait
- **Contexte :** constitution, règle 1 ; `questions.md`.
- **Fait quand :** la recherche de `[À FOURNIR]`, `[À CONFIRMER]`, `[À CHOISIR]` et `[À AFFINER]` dans le site construit ne renvoie rien ; tu as relu les textes FR et EN (ton accord écrit ici).

### S-19 · Référencement et aperçu LinkedIn
- [ ] Fait
- **Contexte :** playbook, `quality-gates.md` (SEO).
- **Fichiers :** `src/layouts/Base.astro`, `public/robots.txt`, plan du site généré.
- **Fait quand :** titre et description uniques par page (liste extraite du site construit) ; balises Open Graph présentes et aperçu vérifié avec l'outil d'inspection de LinkedIn ; `sitemap` et `robots.txt` servis.

### Stories « Souhaitable » (seulement si le contenu arrive au plus tard le 4 janvier)

- **S-20 · Preuves tierces** (recommandations, témoignages).
- **S-21 · Bloc « Engagements »**, si des résultats chiffrés sont fournis (02-prd, section 2).
- **S-22 · Touche personnelle** (sport, convictions).

Elles seront détaillées le jour où le contenu existe. Sinon, elles passent en v2.

## 5. Décision : le bloc A avant la maquette

**Décidé par Serge le 2026-12-30 : oui.** Le bloc A (S-01 à S-09) peut être construit avant la validation de la maquette. Le bloc B (S-10 à S-17) reste bloqué jusqu'à cette validation. Décision inscrite dans la constitution, règle 11.

**Pourquoi (proposition de Sofia) :** le bloc A ne contient aucun choix visuel (installation, publication, langues, structure des pages, consentement, mesure) ; rien n'y sera refait quand la maquette arrivera, seul l'habillage s'ajoutera. Sans cela, tout le code se concentrerait sur 5 jours après le 4 janvier.

*Écarté :* attendre la maquette pour tout commencer.
