# Hygiène de contexte et de tokens

Sources : guide « Économiser ses tokens » (MCF studio, nov. 2026) et JDN, « Agents de code : les 5 techniques incontournables » (sept. 2026).

Principe : à chaque message, toute la conversation repart au modèle. Un contexte court coûte moins et donne de meilleures réponses ; la qualité baisse au-delà d'environ 80 % de remplissage.

## Réglages une fois pour toutes

- Modèle par défaut : Sonnet (`/config`).
- `/mcp` : désactiver les serveurs inutiles au projet.
- `/statusline` : afficher le remplissage du contexte.
- `.claude/settings.json` : interdire la lecture des dépendances, builds et médias lourds.

## En session

- `/clear` à chaque changement de tâche (gratuit).
- `/compact` seulement à un point d'étape, jamais en pleine implémentation ; la consigne de compactage est dans `CLAUDE.md`.
- Plan mode (Shift+Tab) pour les phases 0 à 5 et les gros changements ; inutile pour un petit correctif.
- Échap dès que Claude part dans la mauvaise direction, puis `/rewind`.
- Demandes groupées : une liste de modifications par fichier en un seul message.
- Toujours nommer les fichiers concernés.
- Coller l'erreur et une vingtaine de lignes autour, jamais tout le log.
- Les retouches triviales se font à la main.
- Vérifier `/usage` et `/context` de temps en temps.

## Structure

- `CLAUDE.md` court (cible : moins de 100 lignes). Les procédures longues vont dans des skills ou dans `docs/`, chargés à la demande.
- Sous-agents sur Haiku pour les tâches mécaniques ; ils renvoient un résumé, pas la sortie brute.
- Pas d'agent teams ni d'instances parallèles sans besoin réel.
- Graphe de connaissances (Graphify, CodeSight, à évaluer) : seulement quand le repo devient trop grand pour être décrit en quelques lignes.
