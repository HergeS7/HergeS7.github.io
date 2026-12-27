# Portfolio · Serge-Désiré Zola

Site portfolio en construction, selon une méthode écrite et réutilisable.

## Organisation du repo

| Élément | Rôle |
|---|---|
| `CLAUDE.md` | Consignes courtes chargées à chaque session de Claude Code |
| `.claude/skills/site-playbook/` | La méthode de A à Z, réutilisable pour tout futur site |
| `.claude/settings.json` | Dossiers que Claude ne lit pas (dépendances, builds, médias bruts, secrets) |
| `docs/constitution.md` | Règles immuables du projet |
| `docs/00-…` à `docs/08-…` | Un document par phase, avec les décisions et leur justification |
| `docs/questions.md` | Questions ouvertes |
| `media-src/` | Photos et vidéos originales, non lues par Claude, non publiées telles quelles |

## Réutiliser pour un autre site

Copier `.claude/skills/site-playbook/`, `.claude/settings.json` et `docs/constitution.md`, adapter la constitution, réécrire `CLAUDE.md`, puis repartir de la phase 0.
