# Portfolio de Serge-Désiré Zola

Site portfolio personnel : consultant en stratégie avec un angle IA et transformation digitale (« consultant augmenté »). Hébergé sur GitHub.

## Méthode

Charger le skill `site-playbook` au début de chaque phase. Phase en cours : **6, construction** (agent Amelia), bloc A du plan (`docs/05-plan.md`) : S-01 faite, prochaine story S-02. Phases 0, 1, 2, 4 et 5 validées. Le bloc B (design) attend la maquette validée. Phase 3 (design system, Sally) ouverte en parallèle : maquette v1 refusée, Serge doit fournir ses références visuelles.
Règles immuables : `docs/constitution.md`. Les lire avant de coder.

## Documents

- `docs/00-brief.md` … `docs/08-deploiement.md` (le plan de la phase 5 est `docs/05-plan.md`) : un document par phase (voir le playbook).
- `docs/questions.md` : questions ouvertes pour Serge.
- `docs/design/base-connaissances.md` : base de connaissances design fournie par Serge. À lire avant toute maquette, tout composant ou toute décision visuelle. Ne pas la modifier sans son accord ; ses écarts avec les décisions sont suivis dans `docs/03-design-system.md`, section 1 bis.
- Lire un document seulement quand la tâche en a besoin.

## Stack et commandes

Décidé en phase 4 (`docs/04-architecture.md`) : Astro, React et Tailwind CSS seulement là où un composant les demande, publié sur GitHub Pages (`herges7.github.io`, dépôt `HergeS7.github.io`) par GitHub Actions. Mesure : PostHog Cloud EU, chargé seulement après consentement.

Installé en S-01 le 2026-12-30 (versions dans `docs/04-architecture.md`, section 1). Commandes confirmées :
- `npm run dev` : site en local pendant le travail (http://localhost:4321)
- `npm run build` : construction du site dans `dist/` (doit passer sans erreur avant chaque commit)
- `npm run preview` : aperçu du site construit

## Façon de travailler avec Serge

- Il n'est pas développeur : expliquer chaque choix en une ou deux phrases, sans jargon inutile.
- Une question à la fois, avec une recommandation.
- Ne jamais inventer de contenu sur lui (projet, chiffre, compétence).
- Prouver chaque résultat (sortie de commande, score, capture).

## Compact instructions

Quand tu compactes, garde : la phase et la story en cours, la liste des fichiers modifiés, les décisions prises et leur document, les questions en attente.
