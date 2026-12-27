---
name: site-playbook
description: Méthode de construction d'un site web de A à Z (cadrage, contenu, design system, architecture, découpage, construction, qualité, mise en ligne). À charger au début de chaque phase et avant toute décision de design, de stack ou de structure.
---

# Site playbook

Méthode réutilisable pour construire un site solide. Elle assemble le workflow officiel de Claude Code (explorer, planifier, coder, vérifier), le spec-first de Harper Reed (une question à la fois, puis plan et todo), la constitution de GitHub Spec Kit, les boucles de validation du context engineering (Cole Medin), les agents de BMAD et le Front-End Checklist comme contrôle de sortie.

## Règles de travail (toujours)

1. Lire `docs/constitution.md` avant de coder. Ses règles ne se négocient pas.
2. Une seule phase ou une seule story par session. `/clear` entre deux.
3. Ne jamais passer à la phase suivante sans la validation explicite de Serge sur le livrable.
4. Prouver au lieu d'affirmer : sortie de commande, score, capture. « C'est fait » ne suffit pas.
5. Ne rien inventer sur Serge : aucun projet, chiffre, compétence ou expérience qu'il n'a pas fourni. Un trou devient une question dans `docs/questions.md`.
6. Toute décision est écrite dans le document de sa phase, avec son pourquoi. Ce qui n'est pas écrit n'est pas décidé.
7. Questions à Serge : une à la fois, avec une recommandation et ses raisons. Il n'est pas développeur.

## Choisir la voie

- **Voie rapide** : la tâche touche 1 ou 2 fichiers, sans décision de design ni de structure (texte, couleur déjà définie, bug isolé). Faire directement, vérifier, committer.
- **Voie complète** : tout le reste. Suivre les phases ci-dessous.

## Les phases

Chaque phase a un agent BMAD (si BMAD est installé), un livrable, un critère de fin et un modèle conseillé.

| # | Phase | Agent BMAD | Livrable | Terminé quand | Modèle |
|---|---|---|---|---|---|
| 0 | Cadrage | Mary (analyste) | `docs/00-brief.md` | Objectif, cible, message en une phrase, indicateurs de succès et contraintes validés par Serge | Opus, plan mode |
| 1 | Références | Mary | `docs/01-reverse-engineering.md` | Principes tirés des sites de référence, avec leurs défauts à éviter | Opus |
| 2 | Contenu et pages | John (produit) | `docs/02-prd.md` | Liste des pages, sections, contenu de chaque section, inventaire des médias, priorités (indispensable / souhaitable / plus tard) | Opus, plan mode |
| 3 | Design system | Sally (UX) | `docs/03-design-system.md` + fichier de tokens | Chaque couleur, police, espacement et animation justifiés, contrastes calculés, maquette de la page d'accueil validée | Opus |
| 4 | Architecture | Winston (architecte) | `docs/04-architecture.md` | Stack, arborescence, hébergement, budgets de performance, choix justifiés ; constitution mise à jour | Opus, plan mode |
| 5 | Découpage | Sofia (découpage) | `docs/05-plan.md` | Stories ordonnées ; chacune tient en une session et a un critère d'acceptation vérifiable par commande | Opus |
| 6 | Construction | Amelia (dev) | Code + commits | Chaque story : critère d'acceptation prouvé, commit fait, case cochée dans le plan | Sonnet |
| 7 | Qualité | Amelia + checklist | `docs/07-audit.md` | Checklist de lancement passée, scores consignés, tout écart corrigé ou accepté par écrit | Sonnet |
| 8 | Mise en ligne | Winston | `docs/08-deploiement.md` | Site en ligne, procédure « ajouter un projet » écrite et testée | Sonnet |
| 9 | Capitalisation | Mary | Mise à jour de ce playbook | Rétro écrite : ce qui a marché, ce qui a coûté, ce qu'on change pour le prochain site | Sonnet |
| ∞ | Amélioration continue | Mary + Sally | `docs/10-revues/AAAA-MM.md` | Chaque mois : données lues, une hypothèse, un changement, son effet mesuré le mois suivant | Sonnet |

Détail de chaque phase, questions à poser et pièges : `references/phases.md`.
Checklists de qualité : `references/quality-gates.md`.
Hygiène de contexte et de tokens : `references/tokens.md`.
Mesure du comportement des visiteurs (temps, défilement, clics, base de données) : `references/analytics.md`. Elle concerne les phases 0, 2, 3, 4, 5, 7 et la revue mensuelle après mise en ligne.

## Boucle d'une story (phase 6)

1. **Explorer** : lire la story, la constitution, et seulement les fichiers qu'elle cite.
2. **Planifier** : en plan mode, lister les fichiers à créer ou modifier et la commande qui prouvera le résultat. Attendre l'accord.
3. **Coder** : uniquement ce que la story demande.
4. **Vérifier** : lancer la commande de preuve, montrer la sortie. Corriger jusqu'à ce qu'elle passe.
5. **Committer** : message clair, case cochée dans `docs/05-plan.md`, puis proposer `/clear`.

## Modèles

Sonnet par défaut. Opus en plan mode pour les phases 0 à 5 et les bugs difficiles. Fable seulement si Opus échoue. Sous-agents sur Haiku pour les tâches mécaniques (images, liens, rapports d'outils).
