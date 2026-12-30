---
title: "02 · Contenu et pages du portfolio"
status: validated
phase: 2
agent: John (produit)
sources:
  - docs/00-brief.md
  - docs/01-reverse-engineering.md
  - docs/questions.md
  - docs/constitution.md
---

# 02 · Contenu et pages du portfolio

> Phase 2 (contenu et pages). Statut : **validé par Serge le 2026-12-28** (fin de la phase 2). Les contenus marqués `[À FOURNIR]` arrivent pendant les phases suivantes.
> Règle : aucun contenu inventé. Ce qui manque est marqué `[À FOURNIR]` et listé dans `docs/questions.md`.

Ce document dit ce que contient le site, page par page et section par section. Il sert ensuite à Sally (design, phase 3) et à Winston (architecture, phase 4).

## 1. Arborescence des pages

**Décidé le 2026-12-28 : une page d'accueil longue et une page par projet.**

| Page | Rôle | Langues |
|---|---|---|
| Accueil | Tout le parcours du visiteur sur une page : la phrase, l'aperçu des projets, le parcours, le contact et le CV | FR, EN |
| Projet (une par projet) | Récit court d'un projet : défi, solution, un chiffre clé, puis sortie vers d'autres projets et le contact | FR, EN |

Le contact et le CV sont une section de l'accueil, pas une page à part. Les adresses exactes des pages (et la façon de passer d'une langue à l'autre) sont décidées en phase 4 (architecture).

**Ajout du 2026-12-30 (phase 4, validé par Serge) :** une page « Confidentialité » (FR) / « Privacy » (EN), exigée par la mesure d'audience. Elle dit ce qui est mesuré et pourquoi, et permet de modifier son choix de consentement. Détail : `04-architecture.md`, sections 4 et 5.

**Pourquoi :**
- Le recruteur fait défiler, il ne cherche pas : il voit l'essentiel sans menu à explorer.
- Une page par projet permet de mesurer quels projets sont ouverts et lus jusqu'au résultat (brief, question Q2).
- Deux modèles de page seulement, en deux langues : compatible avec le délai du 11 janvier 2027.

*Écarté :* un site à pages séparées (À propos, Projets, Contact). Plus de clics pour le visiteur, plus de travail avant le délai.

Rappels du brief : v1 = accueil, projets, contact et CV, en français et en anglais (sections 10 et 13 bis). Le français est la langue de référence ; l'anglais est rédigé à partir du français et relu par Serge.

## 2. Page d'accueil : sections

**Ordre décidé le 2026-12-28 :**

| # | Section | But | Appel à l'action |
|---|---|---|---|
| 1 | Premier écran | Faire comprendre le positionnement en 10 secondes | « Me contacter » (principal), « Télécharger le CV » (secondaire) |
| 2 | Projets | Montrer tout de suite un exemple où la bonne question a été trouvée | Ouvrir un projet |
| 3 | Ma façon de travailler | Expliquer, après coup, ce que le visiteur vient de voir dans les projets : le consultant augmenté | Aucun (transition vers le parcours) |
| 4 | Parcours | Formation à l'ECC, expériences, engagements | Aucun |
| 5 | Contact et CV | Fin de page : convertir | « Me contacter », « Télécharger le CV » |

### Contenu de chaque section

| # | Section | Contenu | Source | Statut |
|---|---|---|---|---|
| 1 | Premier écran | Nom ; rôle (« consultant en stratégie et transformation digitale, augmenté par l'IA ») ; la phrase ; la ligne d'appui ; les deux boutons | Brief, sections 1, 2 et 11 | Ligne d'appui [À AFFINER] ; place du portrait décidée en phase 3 |
| 2 | Projets | Une carte par projet, dans l'ordre 180DC, MTSPRO, BAIC : nom, la bonne question, le chiffre clé, lien vers la page | Section 4 | Prêt |
| 3 | Ma façon de travailler | Écouter les équipes métiers, déceler le vrai problème derrière les symptômes, structurer avec le bon cadre, viser la solution 20/80 ; l'IA prend le travail à faible valeur pour que l'humain se concentre sur le contexte, la reformulation et la structure | Brief, sections 1 et 4 | Texte final [À RÉDIGER à partir du brief, relu par Serge] |
| 4 | Parcours | Formation en cours à l'École Centrale Casablanca (Data Science & Digitalisation, dernière année) ; MTSPRO (stage de césure, août à décembre 2025) ; 180DC ECC ; BAIC ; JESA/OCP en une ligne ; Centrale Diversity Council ; langues (français langue maternelle, anglais solide) | Brief, sections 3, 5, 8 et 10 ; section 4 | Dates, intitulés et lignes JESA/OCP et Centrale Diversity Council [À FOURNIR, depuis le CV] |
| 5 | Contact et CV | Voir section 5 | Section 5 | Adresses et PDF [À FOURNIR] |

**Pourquoi les projets juste après la phrase (mots de Serge) :** un recruteur qui lit « je trouve la bonne question » veut voir immédiatement un exemple. Mettre le parcours avant, c'est lui demander de croire sur parole pendant trois écrans ; il ne le fera pas.

**Pourquoi « Ma façon de travailler » après les projets :** une affirmation abstraite (« je suis rigoureux ») ne convainc pas. Montrer d'abord comment les missions ont été structurées, puis expliquer pourquoi on travaille ainsi, convainc.

*Écarté :* le parcours avant les projets. Plus rassurant pour un RH de cabinet, mais il retarde la preuve pour le manager opérationnel et le recruteur en sourcing.

**Engagements (180DC, BAIC, Centrale Diversity Council), décision conditionnelle :** par défaut dans « Parcours ». S'ils produisent des résultats chiffrables (exemple donné par Serge : nombre de personnes formées, partenariats signés), ils auront leur propre bloc entre « Projets » et « Parcours ». On tranche quand le contenu réel est fourni. [À FOURNIR : résultats des engagements]

Acquis du brief :
- Phrase en 10 secondes : *« L'IA fait l'analyse. Moi, je trouve la bonne question. »*
- Ligne d'appui (formulation de travail) : *« 20 % d'effort bien placé, 80 % de l'impact. »* [À AFFINER]
- Appel à l'action : « Me contacter » en principal, « Télécharger le CV » en secondaire, côte à côte.

## 3. Page projet : modèle commun

**Décidé le 2026-12-28.** Les trois pages projet suivent le même plan :

| # | Bloc | Contenu | Source |
|---|---|---|---|
| 1 | En-tête | Nom du projet, rôle de Serge, contexte en une ligne | Fiche : contexte, rôle |
| 2 | La bonne question | En une phrase, la question trouvée derrière le problème du client | [À FOURNIR pour chaque projet] |
| 3 | Le défi | Le problème du client, un court paragraphe | Fiche : problème |
| 4 | L'approche | La démarche, trois étapes maximum | Fiche : approche |
| 5 | Le chiffre clé | Mis en grand | Section 4 |
| 6 | Rôle et livrables | Ce que Serge a fait et remis ; image floutée d'un livrable quand c'est possible | Fiche : rôle, livrables, confidentialité |
| 7 | Sortie | Les deux autres projets, puis « Me contacter » et « Télécharger le CV » | — |

**Pourquoi le bloc « La bonne question » :** il prouve la phrase d'accroche (« Moi, je trouve la bonne question ») trois fois, une par projet ; reformuler le problème avant de le résoudre est le réflexe que les cabinets cherchent ; il distingue le site des portfolios « défi, solution, résultat ».

*Écarté :* le modèle court défi, solution, chiffre (références, principe 4). Plus rapide à remplir, mais sans lien avec la phrase d'accroche.

Mesure : la question Q2 (« lisent-ils jusqu'au résultat ? ») se mesure à l'arrivée du visiteur sur le bloc 5.

## 4. Projets retenus

**Décidé le 2026-12-28 : 3 projets en v1**, dans l'ordre où Serge les a cités.

| # | Projet | Rôle de Serge | Fiche |
|---|---|---|---|
| 1 | Mission de conseil 180DC | Consultant et responsable Business Development (180DC ECC), pilote de la mission | Reçue, à relire |
| 2 | ERP chez MTSPRO | PMO advisor (Project Manager), seul sur la cartographie et la modélisation des processus | Reçue, à relire |
| 3 | IA avec BAIC | Responsable de la cellule Formation et montée en compétences IA, en co-direction | Reçue, à relire |

**Intitulés décidés le 2026-12-28 :** Serge a demandé de fusionner ses réponses et les fiches. Les précisions « pilote de la mission », « seul sur la cartographie » et « en co-direction » viennent des fiches et sont vérifiées avec elles.

**Critères de choix :** droit d'en parler, un résultat à montrer, fiche remplissable dans les premiers jours.

**Pourquoi 3 :** six pages à écrire (FR et EN) avant le 11 janvier ; trois projets bien racontés valent mieux que cinq survolés.

**Dans « Parcours » :** la formation en cours à l'École Centrale Casablanca (ECC), Data Science & Digitalisation, dernière année (c'est l'école de Serge, pas une expérience) ; la supply chain chez JESA/OCP en une ligne, qui pourra devenir une page projet en v2.

### Statut des fiches

Fiches transmises par Serge le 2026-12-28. Elles ont été **reconstituées par une IA** à partir de sa mémoire et de son profil : chaque fait reste à relire par Serge avant publication. Les points contradictoires sont marqués [À CONFIRMER].

**Règles appliquées (brief, section 14 ; constitution, règle 2) :**
- Les noms réels des clients ne figurent ni ici ni sur le site (ce dépôt peut devenir public). Clients désignés par une description ; nom fictif [À CHOISIR].
- Les collègues ne sont pas nommés (données personnelles de tiers) : on décrit leur rôle.

### 4.1 · Mission de conseil 180DC

- **La bonne question (choisie par Serge le 2026-12-28, parmi trois formulations proposées par John) :** *« Parmi des milliers d'acteurs, lesquels ont une vraie raison de financer cette ONG ? »*
- **Contexte :** une ONG marocaine de développement rural (nom fictif [À CHOISIR]). Mission menée dans le cadre de 180DC ECC, la branche de conseil étudiante de l'École Centrale Casablanca.
- **Problème :** l'ONG devait structurer sa recherche de financements. Pas de cartographie de ses partenaires potentiels, pas de base exploitable de ses parties prenantes (ONG similaires, bailleurs, entreprises dont la stratégie RSE est alignée), pas de méthode reproductible pour identifier et approcher des financeurs.
- **Approche :** construire une vue complète avant d'agir. 1) Cartographier l'écosystème : ~1 400 ONG marocaines scorées et classées en tiers A/B/C. 2) Identifier les bailleurs institutionnels (AFD, GIZ, UNDP, UNESCO, USAID…). 3) Repérer les entreprises privées par alignement concret de leur RSE avec les projets de l'ONG. Chaque piste documentée par des sources vérifiables.
- **Rôle :** voir tableau. Selon la fiche : pilotage de la mission ; construction de la base de ~1 400 ONG (56 colonnes, scoring pondéré) ; conception d'un pipeline d'enrichissement automatisé (recherche web par API + extraction par un modèle d'IA) ; table consolidée des bailleurs ; prospection RSE entreprise par entreprise avec tableau de suivi. Une équipe de 8 membres enrichissait les bases sous sa coordination, avec un consultant co-intervenant.
- **Livrables :** base Excel scorée de ~1 400 ONG (56 colonnes, tiers A/B/C) ; table consolidée des bailleurs de fonds ; pipeline d'enrichissement automatisé (Python) ; tableau de suivi de prospection RSE (secteur, axes RSE datés, sources, projets reliés) ; taxonomie de 12 catégories de financeurs et cadre de scoring sur 39 ONG de référence.
- **Résultat :** ~1 400 ONG cartographiées et scorées ; un pipeline de prospection reproductible. [À FOURNIR plus tard : résultat côté client, par exemple partenariats décrochés, montant levé, rendez-vous obtenus]
- **Chiffre clé affiché (décidé le 2026-12-28) :** « 1 400 ONG cartographiées », un chiffre de moyens, accompagné d'une phrase qui dit à quoi il sert. Formulation de travail proposée par John, à valider par Serge : *« pour que l'ONG sache enfin qui approcher en premier »*. Le résultat côté client remplacera ce chiffre dès qu'il existera.
- **Confidentialité :** nom fictif pour le client ; livrables montrables en version floutée (structure visible, données masquées).

### 4.2 · ERP chez MTSPRO

- **La bonne question (choisie par Serge le 2026-12-28, parmi trois formulations proposées par John) :** *« Le problème vient-il de l'outil, ou de processus que personne n'a jamais écrits ? »*
- **Contexte :** une place de marché B2B technologique marocaine (nom fictif [À CHOISIR]), filiale d'un groupe de distribution de solutions audiovisuelles et de bâtiment connecté. Stage de césure, d'août à décembre 2025.
- **Problème :** l'ERP Zoho était en place mais mal exploité : processus non formalisés, stock physique désaligné du stock dans l'ERP, cycle de vente (de la demande client à la livraison) non cartographié, pilotage par réunions ponctuelles sans structure. L'entreprise devait remettre de l'ordre dans ses opérations pour soutenir sa croissance.
- **Approche :** partir du terrain. Observer et documenter chaque processus tel qu'il fonctionne réellement (qui fait quoi, par quel canal, avec quel outil) avant de proposer une cible. Cartographie macro (niveau L1) d'abord, puis modèle BPMN détaillé (9 phases, plusieurs acteurs, l'ERP comme source de données). Chaque choix de modélisation justifié par les pratiques BPM.
- **Rôle :** voir tableau. Selon la fiche : seul sur la cartographie et la modélisation ; entretiens avec la direction générale, l'assistante de direction, l'administration des ventes et la comptabilité ; cartographie L1 (management, réalisation, support) et modèle BPMN détaillé ; alignement du stock ERP sur le stock physique après la refonte.
- **Livrables :** cartographie des processus L1 ; modèle BPMN détaillé (9 phases, importable dans Bizagi ou Camunda) ; refonte et alignement de l'ERP Zoho (stock, facturation, cycle client et fournisseur).
- **Résultat :** stock de l'ERP aligné sur le stock physique après la refonte ; processus formalisés pour la première fois. [À FOURNIR plus tard : un avant/après chiffré, par exemple écart de stock, références corrigées, temps de traitement]
- **Chiffre clé affiché (décidé le 2026-12-28) :** « 9 phases cartographiées » (les 9 phases du modèle BPMN du cycle de vente). Le résultat chiffré remplacera ce chiffre dès qu'il existera.
- **Confidentialité :** nom fictif ; livrables montrables en version floutée.

### 4.3 · Formation IA avec BAIC

- **La bonne question (choisie par Serge le 2026-12-28, parmi trois formulations proposées par John) :** *« Comment former à l'IA des gens qui n'ont pas le même point de départ ? »*
- **Contexte :** BAIC (Benin AI Community), communauté d'IA au Bénin. Serge est responsable de la cellule Formation et montée en compétences IA, en co-direction.
- **Problème :** aucun programme structuré de formation à l'IA accessible à la communauté béninoise. Les profils intéressés (pas seulement data : aussi médecins et profils non techniques) n'avaient pas de parcours adapté. Il fallait concevoir, lancer et piloter un programme complet à partir de zéro, avec des formateurs bénévoles à coordonner.
- **Approche :** le traiter comme un vrai projet. Programme de 24 semaines en 5 modules (fondations de l'IA, machine learning, IA générative, MLOps, tendances et projet final) ; deux parcours (AI Engineer, AI Beginner) ; sélection des candidats et des formateurs ; suivi hebdomadaire avec un formateur par créneau ; outils de gestion de projet (Jira) ; communauté WhatsApp structurée ; quiz Slido pour mesurer la compréhension ; mesure d'impact prévue sur le parcours professionnel des participants.
- **Rôle :** chef de projet opérationnel. Selon la fiche : conception du programme ; appel à formateurs ; sélection des candidats (envoi de mails automatisé) ; bibliothèque de ressources (nomenclature stricte, vérification des contenus) ; application web de suivi (développée avec Claude Code, déployée sur Vercel) ; communauté WhatsApp ; tutoriels pour les formateurs ; Carnet de la Cohorte (document souvenir). Les 10 formateurs retenus animent chacun leurs semaines.
- **Livrables :** programme de 24 semaines en 5 modules ; application web de suivi (dépôt privé) ; bibliothèque de ressources vérifiées ; communauté WhatsApp (3 groupes) ; Carnet de la Cohorte 1 ; partenariat avec Afri Citizen pour les certifications DataCamp.
- **Résultat :** 49 participants au lancement (14 novembre 2026), ~39 actifs, 10 formateurs sélectionnés. Cohorte 1 en cours. [À FOURNIR au fil de l'eau : taux de complétion, certifications obtenues, effets sur le parcours des participants]
- **Chiffre clé affiché (décidé le 2026-12-28) :** « 49 participants », avec en dessous la ligne « 10 formateurs bénévoles coordonnés ». Le nombre d'actifs (~39) n'est pas affiché tant que la cohorte est en cours : il pourrait se lire comme un abandon. À la fin de la cohorte, on le remplacera par le taux de complétion ou le nombre de certifications.
- **Confidentialité :** BAIC peut être cité. Livrables montrables [À CONFIRMER : tous, ou avec des limites ?].

Conséquence pour les engagements : 180DC et BAIC deviennent des projets. Seul le Centrale Diversity Council reste un engagement, dans « Parcours ».

## 5. Contact et CV

### Canal du contact

**Décidé le 2026-12-28 : e-mail et LinkedIn, sans formulaire en v1.**

- Le bouton « Me contacter » ouvre un petit bloc : l'adresse e-mail, un bouton « Copier l'adresse », le lien vers le profil LinkedIn.
- Adresse e-mail à afficher : [À FOURNIR]
- Adresse du profil LinkedIn : [À FOURNIR]

**Pourquoi :**
- Les recruteurs utilisent déjà ces deux canaux (e-mail pour le RH de cabinet, LinkedIn pour le recruteur en sourcing).
- Un formulaire, sur un site hébergé par GitHub, exige un service extérieur : un script tiers à justifier (constitution, règle 9), des messages indésirables, des données de visiteurs stockées ailleurs.
- La mesure reste possible : clics sur « Me contacter » et « Copier l'adresse » (brief, Q3). Les messages se comptent dans la boîte mail.
- « Copier l'adresse » sert les visiteurs sans logiciel de messagerie installé (Gmail ou Outlook dans le navigateur), pour qui un simple lien e-mail ne mène nulle part.

*Reporté en v2 :* un formulaire, si les données montrent des clics sur « Me contacter » sans message reçu.

### CV

**Décidé le 2026-12-28 : un seul CV en v1, en français et en anglais (deux PDF).** Le bouton « Télécharger le CV » donne la version dans la langue de la page.

- CV en français : [À FOURNIR]
- CV en anglais : [À FOURNIR]

**Pourquoi :** deux fichiers à tenir à jour avant le 11 janvier au lieu de quatre ; le positionnement « consultant augmenté » réunit déjà stratégie et digital ; un seul bouton évite au visiteur d'hésiter entre deux CV. Pour une candidature précise, Serge peut envoyer un CV ciblé par e-mail.

*Écarté :* deux CV ciblés (stratégie, transformation digitale) en v1. Plus précis, mais deux fois plus de travail, et un choix imposé au visiteur.

## 6. Inventaire des médias

Serge confirme le 2026-12-28 disposer de toutes les photos nécessaires. Elles sont déposées dans `media-src/`, que Claude ne lit pas ; la liste détaillée des fichiers sera faite au moment de leur intégration (phase 6).

| Média | Emplacement | Format attendu | Fourni par | Statut |
|---|---|---|---|---|
| 1 portrait professionnel | Premier écran ou « Parcours » (choix en phase 3) | Photo nette, fond simple | Serge | Disponible selon Serge |
| 1 image de livrable floutée par projet (×3) | Bloc « Rôle et livrables » des pages projet | Capture floutée : structure visible, données masquées | Serge | Disponible selon Serge |
| Photos de mise en situation (facultatif) | À décider en phase 3 | — | Serge | Disponible selon Serge |
| CV en PDF, FR et EN | Bouton « Télécharger le CV » | PDF | Serge | [À FOURNIR] |

Conversion au format du web (AVIF ou WebP, dimensions déclarées) au moment de l'intégration (constitution, règle 8). Aucune vidéo en v1 (brief, section 13 bis).

## 7. Priorités : indispensable, souhaitable, plus tard

**Validé par Serge le 2026-12-28.**

| Priorité | Contenu |
|---|---|
| **Indispensable** (en ligne le 11 janvier 2027) | Page d'accueil et ses 5 sections · 3 pages projet (180DC, MTSPRO, BAIC) · contact par e-mail et LinkedIn · CV en FR et en EN · tout le site en FR et en EN · bandeau de consentement à la mesure |
| **Souhaitable** (en v1 si le contenu est arrivé le **4 janvier 2027**, sinon en v2) | Preuves tierces (recommandations, témoignages) · bloc « Engagements » séparé si chiffres · touche personnelle (sport, convictions) |
| **Plus tard** (v2 et après) | Formulaire de contact · CV ciblés par orientation · page projet JESA/OCP · section « projets non aboutis » · vrais chiffres de résultat 180DC et MTSPRO, ajoutés dès qu'ils existent |

**Pourquoi :** la colonne « Indispensable » reprend le minimum du brief (section 13 bis) et raconte à elle seule toute l'histoire. Les « Souhaitable » dépendent de tiers (encadrants, anciens clients) : la date limite du 4 janvier laisse une semaine de construction. Les projets non aboutis demandent du recul et une rédaction délicate, à ne pas bâcler en deux semaines.

## 8. Mesure : quelle section répond à quelle question

Chaque mesure répond à une question du brief (section 12 ; constitution, règle 14). Aucune mesure sans consentement (règle 13). Le choix de l'outil se fait en phase 4.

| Question du brief | Ce qu'on observe | Où |
|---|---|---|
| Q1 · Dépassent-ils le premier écran ? | Défilement au-delà du premier écran | Accueil, section 1 |
| Q2 · Quels projets ouvrent-ils, et lisent-ils jusqu'au résultat ? | Ouverture de chaque page projet ; arrivée à l'écran du chiffre clé | Accueil, section 2 ; page projet, bloc 5 |
| Q3 · Après un projet, cliquent-ils sur le contact ou le CV ? | Clics sur « Me contacter », « Copier l'adresse », le lien LinkedIn, « Télécharger le CV » | Pages projet (bloc 7) et accueil (sections 1 et 5) |
| Q4 · Où partent ceux qui ne contactent pas ? | Dernière page et dernière section vues avant le départ | Toutes les pages |
| Q5 · D'où viennent-ils ? | Site de provenance (LinkedIn, recherche, lien direct) ; liens de candidature marqués de leur provenance | Arrivée sur le site |

## 9. Questions ouvertes

Le détail est dans [questions.md](questions.md), partie « Phase 2 ». À fournir par Serge :

- **Avant le 4 janvier 2027 :** CV en FR et en EN ; adresse e-mail à afficher et profil LinkedIn ; relecture des trois fiches (section 4) et de la phrase d'appui du chiffre 180DC ; noms fictifs des deux clients ; limites éventuelles sur les livrables BAIC ; dates et intitulés du parcours.
- **Contenus « Souhaitable » (avant le 4 janvier, sinon v2) :** preuves tierces ; chiffres des engagements ; touche personnelle.
- **Plus tard :** résultats côté client pour 180DC et MTSPRO ; taux de complétion et certifications BAIC en fin de cohorte.
- **À rédiger, puis relu par Serge :** le texte « Ma façon de travailler » et la ligne d'appui du premier écran.
