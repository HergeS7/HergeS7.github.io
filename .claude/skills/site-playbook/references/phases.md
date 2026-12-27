# Les phases en détail

Chaque phase répond à une question. Si la question n'a pas de réponse écrite, la phase n'est pas finie.

## 0. Cadrage : pourquoi ce site existe-t-il ?

Questions à poser (une à la fois) :
- Qui doit visiter le site, et que doit-il faire en partant (contacter, télécharger le CV, retenir un nom) ?
- Quelle phrase le visiteur doit-il retenir après 10 secondes ?
- Comment saura-t-on que le site marche (prises de contact, entretiens, temps passé sur les projets) ?
- Langues, délais, budget, contraintes de confidentialité.

Piège : commencer par les couleurs. Le design sert le message, donc le message vient d'abord.

## 1. Références : qu'est-ce qui marche ailleurs, et pourquoi ?

Méthode : observation seule des sites de référence (niveau L4 de RES). Mesurer dans la page les couleurs, polices, échelles et transitions ; lire la structure ; noter ce qui casse (poids, pop-ups, lisibilité).

Livrable : des principes, pas une copie. Chaque principe dit d'où il vient et pourquoi il marche.

## 2. Contenu et pages : que contient le site, exactement ?

- Arborescence des pages et rôle de chacune.
- Pour chaque section : son but, son contenu réel (ou la question à poser pour l'obtenir), son appel à l'action.
- Inventaire des médias : photos, vidéos, logos, avec qui les fournit et dans quel format.
- Priorités : indispensable pour la mise en ligne, souhaitable, plus tard.

Piège : écrire des textes provisoires qui restent. Tout contenu provisoire est marqué `[À FOURNIR]` et listé dans `docs/questions.md`.

## 3. Design system : comment le site parle-t-il visuellement ?

Pour chaque choix, trois lignes : la valeur, le rôle, le pourquoi.
- Couleurs : rôles fixes (fond, texte, accent, état), contraste WCAG calculé pour chaque paire utilisée.
- Typographie : familles, échelle, interlignes ; licence de chaque police vérifiée.
- Espacements, grille, rayons, ombres.
- Mouvement : durées, courbes, ce qui bouge et pourquoi ; version sans animation.
- Composants : boutons, cartes, navigation, page projet type, avec leurs états (repos, survol, focus, désactivé).

Validation : une maquette de la page d'accueil, regardée et approuvée par Serge avant tout code de production.

## 4. Architecture : avec quoi et comment est-il construit ?

- Stack et raisons du choix (performance, facilité d'ajout de contenu, coût, maintenance).
- Arborescence du repo.
- Où vit le contenu (fichiers Markdown, CMS) et comment on l'ajoute.
- Hébergement, domaine, déploiement automatique.
- Budgets : poids de page, Core Web Vitals, nombre de scripts tiers.
- Mettre à jour `docs/constitution.md` et `CLAUDE.md` avec les commandes réelles.

## 5. Découpage : dans quel ordre construit-on ?

Format d'une story :

```
### S-012 · Section hero de la page d'accueil
Contexte : docs/02-prd.md §Accueil, docs/03-design-system.md §Hero
Fichiers : src/components/Hero.*, src/pages/index.*
Fait quand : `npm run build` passe, Lighthouse mobile ≥ 90, contraste AA vérifié, capture mobile et desktop fournies
```

Ordre conseillé : socle (repo, déploiement d'une page vide) → tokens et composants de base → pages une par une → contenu réel → animations → audit.

Piège : les animations en premier. Elles se construisent sur des pages qui fonctionnent déjà sans elles.

## 6. Construction

Voir la boucle d'une story dans `SKILL.md`. Une story par session.

## 7. Qualité

Voir `quality-gates.md`.

## 8. Mise en ligne

- Déploiement depuis la branche principale.
- Domaine et HTTPS.
- Mesure d'audience respectueuse de la vie privée, sans bandeau cookies si possible.
- Procédure écrite pour ajouter un projet, testée une fois de bout en bout.

## 9. Capitalisation

Rétro en trois questions : qu'est-ce qui a marché ? qu'est-ce qui a coûté trop de temps ou de tokens ? que change-t-on dans ce playbook ? Puis mettre le playbook à jour.
