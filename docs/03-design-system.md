---
title: "03 · Design system du portfolio"
status: draft
phase: 3
agent: Sally (UX)
sources:
  - docs/00-brief.md
  - docs/01-reverse-engineering.md
  - docs/02-prd.md
  - docs/constitution.md
---

# 03 · Design system du portfolio

> Phase 3 (design system). Statut : **en cours**.
> Règle (constitution, règle 3) : chaque couleur, police et animation est justifiée ici. Pour chaque choix : la valeur, le rôle, le pourquoi.

## 1. Directive de design : éviter les motifs génériques de l'IA

**Fournie par Serge le 2026-12-28, à appliquer avant toute maquette.** Elle s'impose à chaque wireframe, maquette et composant de ce document. Elle est adaptée ci-dessous au contenu réel du site (`02-prd.md`).

### Interdit

| Motif interdit | Où le risque existe sur ce site | Ce qu'on fait à la place |
|---|---|---|
| Les triplets symétriques (trois cartes, trois icônes, trois colonnes égales) | Les 3 projets (accueil, section 2) ; les 2 autres projets en sortie de page projet | Le premier projet (180DC) est mis en avant, plus grand ; les deux autres sont plus petits et décalés. Jamais trois colonnes égales. |
| Les grilles de cartes identiques « icône + titre + paragraphe » | « Ma façon de travailler » (section 3) | Un texte éditorial, pas des cartes. Les étapes (écouter, déceler, structurer, 20/80) sont des phrases, éventuellement numérotées en typographie, sans icônes. |
| Cercles ou cadrans avec brillance, particules, scintillement | Tentation d'illustrer « l'IA » | Aucune illustration de l'IA. L'IA se lit dans le texte, pas dans un visuel. |
| Dégradés bleu-violet génériques | Fonds, boutons | Aucun dégradé. Couleurs pleines. |
| Illustrations abstraites (blobs, formes flottantes, lignes ondulées) | Remplissage des blancs | Les blancs restent blancs. Seules les photos de Serge portent l'image. |
| Hero centré (titre, sous-titre, bouton centrés) | Premier écran (section 1) | Phrase alignée à gauche, large, boutons alignés à gauche sous la ligne d'appui ; le portrait (si retenu) décalé à droite, sans symétrie. |
| Listes à coches vertes ou icônes rondes alignées | Parcours (section 4), livrables | Listes typographiques simples (dates, tirets) ou phrases. |
| Animations d'apparition identiques sur tout (fondu du bas, en même temps) | Défilement de l'accueil | Très peu d'animations, chacune avec un rôle (voir section Mouvement, à venir) ; jamais le même effet appliqué à tous les blocs. Version sans mouvement obligatoire (constitution, règle 5). |
| Mises en page parfaitement symétriques | Toutes les sections | Grille asymétrique : texte sur une colonne étroite décalée, blancs irréguliers, un élément dominant par section. |

### Obligatoire : direction typographique

- **Titres :** une serif éditoriale, dans l'esprit de BCG. Candidates de Serge : Playfair Display, Cormorant Garamond, Source Serif (aujourd'hui « Source Serif 4 »). Choix final à la question « Typographie ».
- **Texte courant :** une sans-serif neutre et lisible. Candidates de Serge : Inter, Söhne, Helvetica Neue.
  - **Contrainte de licence et de budget :** Söhne et Helvetica Neue sont payantes pour un usage web. Le budget est « gratuit d'abord » (brief, section 13 bis), donc **Inter** est la seule des trois retenue à ce stade (licence libre SIL OFL). Playfair Display, Cormorant Garamond et Source Serif 4 sont aussi sous licence libre.
- Pas de police décorative, de script, ni de monospace hors code.

### Ce qui fait la différence

- Des blancs généreux et irréguliers.
- Une hiérarchie forte : grand titre serif, petit texte sans-serif.
- Les images portent l'émotion et la couleur ; l'interface reste sobre (références, principe 2).
- Un seul accent de couleur à rôle fixe : boutons, liens, chiffres clés. Jamais décoratif (références, principe 1).
- De l'asymétrie voulue dans les mises en page.

## 1 bis. Base de connaissances design

**Fournie par Serge le 2026-12-30 : `docs/design/base-connaissances.md`** (copie à l'identique de son fichier). C'est la référence pour toute décision visuelle, au même titre que la directive de la section 1, qu'elle reprend (sections 9 et 10).

### Écarts avec les décisions déjà prises, à trancher avec Serge

| # | La base dit | Décision actuelle | Écart |
|---|---|---|---|
| E1 | Section 9 : éviter la police Inter (« le look par défaut de Claude ») ; section 10 la cite pourtant comme candidate | Texte courant en Inter (section 4) | Contradiction interne à la base. À trancher : garder Inter ou choisir une autre sans-serif gratuite. |
| E2 | Section 3 : « une seule police, deux tailles max » | Deux polices : Source Serif 4 et Inter (section 4) | La section 10 demande pourtant serif + sans-serif. À trancher. |
| E3 | Section 3 : l'accent est réservé à ce qu'on peut cliquer | Terracotta aussi sur les chiffres clés (section 3) | Un chiffre en terracotta pourrait se lire comme un lien. À trancher. |
| E4 | Section 2 : une palette de 3 couleurs, « la troisième fait la différence » | Fond, encre, un seul accent (section 3) | Pas de troisième couleur aujourd'hui. À explorer avec les références de Serge. |
| E5 | Section 1 : dégradés (chaud, confiance, luxe) | Aucun dégradé (directive, section 1) | La directive interdit les dégradés génériques bleu-violet, pas ceux-ci. À préciser. |
| E6 | Section 7 : micro-interactions (bouton magnétique, bouton qui devient barre de progression, menu qui sort du bouton…) | Rien de décidé | Toutes auront une version sans mouvement (constitution, règle 5). Plusieurs sont faites pour des applications (cœur, interrupteur, recherche) ; à retenir seulement celles qui servent ce site (par exemple « Me contacter », « Copier l'adresse »). |
| E7 | Section 6 : transitions vidéo générées par IA | Pas de vidéo en v1 (brief, section 13 bis) | Pour le « projet vidéo à venir », donc hors v1. |
| E8 | Section 5 : « rabbit photo timber », « photos avec des lunettes (pâté rouge) » | — | Formulation peu claire. Compris : ancrer la palette sur une vraie photo plutôt que sur un code couleur. À confirmer par Serge. |

### Conséquences pour l'architecture (phase 4)

- Les librairies de la section 4 (React Bits, 21st.dev, Skiper UI, Vengeance UI, shadcn) sont écrites en React, avec Tailwind CSS pour la plupart. L'outil de construction doit pouvoir les accueillir.
- Licences à vérifier composant par composant avant usage. React Bits : MIT + Commons Clause (usage libre sur le site, revente interdite).
- Les outils de finition (section 11 : Impeccable, better-interface, Logo Design Skill, Hairline) et les skills de la section 4 sont des dépôts GitHub tiers : leur installation demande l'accord de Serge, après lecture de leur contenu.

## 2. Fond

**Décidé par Serge le 2026-12-28 : fond clair, dans la logique BCG.**

- **Valeur de travail :** blanc cassé `#FAFAF7` (à confirmer avec la palette).
- **Rôle :** fond de toutes les pages.
- **Pourquoi :**
  - Les visiteurs cibles (RH de cabinet, managers, recruteurs) connaissent les sites de cabinets, presque tous clairs : le fond clair place Serge dans leur monde.
  - Le site montre surtout du texte et des livrables floutés, pas des vidéos colorées comme Soho. Sur un fond sombre, les longs paragraphes fatiguent plus vite.
  - De Soho, on garde le principe d'un seul accent à rôle fixe, qui marche aussi sur fond clair.
- **Compensation envisagée :** un seul bloc sombre (par exemple la section « Contact et CV ») pour retrouver de l'impact. À valider sur la maquette de l'accueil.
- *Écarté :* le fond sombre (moins adapté au texte long et au public des cabinets) ; le mode clair/sombre au choix du visiteur (double les contrastes à calculer et à tester, reporté en v2 au plus tôt vu le délai du 11 janvier 2027).

## 3. Couleurs

### Accent : terracotta

**Décidé par Serge le 2026-12-28.**

- **Valeur :** `#A63D1F`.
- **Rôle :** la seule couleur vive de l'interface. Boutons principaux (« Me contacter »), liens, chiffres clés des projets. Jamais décorative : pas de fond de section, pas d'ornement, pas de titre coloré pour faire joli.
- **Pourquoi :**
  - Elle distingue Serge : le bleu est la couleur par défaut du conseil et de l'IA, le vert sapin ferait copie de BCG.
  - Couleur de terre chaude, elle évoque Casablanca et le Bénin, et pourra faire écho aux lieux ancrés dans les photos.
  - Sur blanc cassé avec un texte presque noir, elle garde un ton éditorial.
- **Contrastes :** 6,07:1 sur le fond ; 6,35:1 pour du texte blanc posé dessus. Passe AA pour tout texte (constitution, règle 4).
- **Précaution :** la terracotta peut se confondre avec un rouge d'erreur. Les messages d'erreur (par exemple l'échec de « Copier l'adresse ») n'utilisent donc pas de rouge proche, et portent toujours une icône et un texte explicite. Couleur d'état à définir avec les composants (section 7).
- *Écarté :* bleu `#1F4FA0` (trop générique), vert sapin `#1E5B45` (trop proche de BCG), ocre `#8A5A00` (contraste le plus faible, ton plus terne).

### Contrastes de travail

Calculés (formule WCAG 2.1) sur le fond `#FAFAF7` :

| Couleur | Valeur | Sur le fond | Texte blanc posé dessus |
|---|---|---|---|
| Encre (texte principal) | `#1A1A18` | 16,67:1 | — |
| Gris (texte secondaire) | `#5C5C58` | 6,42:1 | — |
| Accent candidat · terracotta | `#A63D1F` | 6,07:1 | 6,35:1 |
| Accent candidat · bleu | `#1F4FA0` | 7,48:1 | 7,82:1 |
| Accent candidat · vert sapin | `#1E5B45` | 7,61:1 | 7,96:1 |
| Accent candidat · ocre | `#8A5A00` | 5,67:1 | 5,93:1 |

Toutes ces paires dépassent le minimum AA de 4,5:1 (constitution, règle 4).

## 4. Typographie

**Décidé par Serge le 2026-12-28.**

### Titres : Source Serif 4

- **Rôle :** la phrase d'accroche, les titres de section et de page, « la bonne question » de chaque projet, les chiffres clés.
- **Pourquoi :**
  - Elle reste nette à toutes les tailles grâce à ses tailles optiques (elle redessine ses traits selon la taille d'affichage). Le site sera beaucoup lu sur mobile.
  - Éditoriale, avec des empattements doux : la plus proche de l'esprit BCG retenu par Serge (références, site B).
- **Licence :** SIL Open Font License, gratuite pour le web. Hébergée avec le site (choix technique en phase 4).
- *Écarté :* Playfair Display (très répandue sur les modèles de sites, risque d'effet « template », contraire à la directive de la section 1) ; Cormorant Garamond (traits très fins, peu lisible en petit sur écran).

### Texte courant et interface : Inter

- **Rôle :** paragraphes, boutons, navigation, étiquettes.
- **Pourquoi :** neutre et très lisible à l'écran ; seule candidate gratuite de la directive (section 1).
- **Licence :** SIL Open Font License.

L'échelle des tailles, les graisses et les interlignes seront fixés avec la maquette de l'accueil.

## 4 bis. Portrait

**Décidé par Serge le 2026-12-28 : dans le premier écran, décalé à droite** (le choix était laissé à la phase 3 par `02-prd.md`, sections 2 et 6).

- **Rôle :** confirmer au visiteur qu'il est au bon endroit et donner un visage à la phrase.
- **Pourquoi :**
  - La plupart des visiteurs arrivent de LinkedIn ou d'une candidature : ils connaissent déjà le visage de Serge, le retrouver rassure.
  - Il apporte l'image qui porte l'émotion et l'asymétrie demandées par la directive (section 1).
- **Mise en page :** le portrait est plus petit que le bloc de texte et décalé vers le haut, pour éviter le titre centré et les deux moitiés égales. Sur mobile, il passe sous les boutons : la phrase reste la première chose lue.
- *Écarté :* le portrait seulement dans « Parcours » (la phrase est plus seule, mais le premier écran perd le visage et devient plus froid).

## 4 ter. Ancrage des lieux

**Décidé par Serge le 2026-12-28 : on garde une photo de la mosquée Hassan II** pour ancrer Casablanca (références, site B, principe 3).

- **Rôle :** situer le parcours de Serge à Casablanca (ECC, OCP, JESA) d'un coup d'œil.
- **Pourquoi (Serge) :** c'est l'élément de BCG qu'il a retenu en phase 1 ; un monument que tout le monde reconnaît situe la page sans texte.
- **Réserve de Sally, notée et acceptée par Serge :** une photo de monument venant d'une banque d'images peut rappeler BCG et faire « carte postale ». Pour limiter ce risque, la photo ne reprend pas le cadrage du hero de BCG (voir l'emplacement ci-dessous).
- **Droits :** la photo doit être soit prise par Serge, soit sous une licence libre qui autorise l'usage sur un site (par exemple Unsplash ou une licence Creative Commons, avec mention de l'auteur si elle l'exige). Source et licence notées ici avant intégration.
- **Emplacement :** à décider (question en cours).
- **Bénin :** ancrage non décidé à ce stade.

## 5. Espacements, grille, rayons

À venir.

## 6. Mouvement

À venir.

## 7. Composants

À venir.

## 8. Mesure par section

À venir (playbook, `references/analytics.md` : pour chaque section, ce qu'on observe et ce qui prouverait qu'elle marche).

## 9. Maquette de la page d'accueil

Elle doit être validée par Serge avant tout code (playbook, phase 3).

- **v1 (2026-12-28) :** `docs/maquettes/accueil-v1.html`. Demandée par Serge pour juger sur un rendu complet avant de fixer l'emplacement de la photo de la mosquée Hassan II. Une barre en haut de la maquette (hors design) permet de placer la photo dans « Contact », dans « Parcours » ou de la retirer. Les images sont des emplacements gris (Claude ne lit pas `media-src/`) ; les textes surlignés sont à fournir ou à valider. Statut : **refusée par Serge le 2026-12-28** (« ça ne me plaît absolument pas »). Elle reste trop proche des productions génériques de l'IA que la directive (section 1) veut éviter.
- **Suite décidée par Serge le 2026-12-28 :** il fournira ses propres références (modèles de sites, boutons et composants d'interface, couleurs). La maquette v2 partira de ces références, pas d'une proposition de Sally. Les décisions déjà prises (fond clair, terracotta, Source Serif 4 et Inter, portrait au premier écran, mosquée Hassan II) restent valables jusqu'à ce que ses références disent le contraire.
- **La phase 3 reste ouverte**, en attente de ces références. La phase 4 avance en parallèle (constitution, règle 11, exception du 2026-12-28).
