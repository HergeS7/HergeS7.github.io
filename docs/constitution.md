# Constitution du projet

Règles immuables. Une règle ne change que si Serge le décide, et le changement est noté ici avec sa date.

## Contenu

1. Aucun contenu inventé sur Serge : projets, chiffres, compétences, expériences, citations. Ce qui manque est marqué `[À FOURNIR]` et va dans `docs/questions.md`.
2. Les informations confidentielles des entreprises (données, documents internes) n'apparaissent jamais ; on décrit le problème, le rôle et le résultat.

## Design

3. Chaque couleur, police et animation est justifiée dans `docs/03-design-system.md`.
4. Contraste WCAG AA minimum pour tout texte (4,5:1, ou 3:1 pour les grands titres).
5. Toute animation a une version sans mouvement (`prefers-reduced-motion`).
6. Aucun pop-up, aucune vidéo avec son en lecture automatique. Seule exception : le bandeau de consentement à la mesure d'audience, discret, en bas de page, avec « Refuser » aussi visible qu'« Accepter ».

## Mesure

13. Aucune donnée de comportement collectée sans consentement. Données personnelles masquées dans les enregistrements.
14. Chaque événement mesuré répond à une question écrite dans `docs/00-brief.md`. Pas de collecte « au cas où ».

## Performance

7. Lighthouse mobile ≥ 90 sur chaque page avant mise en ligne.
8. Images en AVIF ou WebP, dimensions déclarées. Vidéos compressées, chargées à l'arrivée à l'écran, avec image de remplacement et une version légère pour mobile.
9. Chaque script tiers est listé et justifié dans `docs/04-architecture.md`.

## Accessibilité

10. Navigation complète au clavier, focus visible, titres hiérarchisés, textes alternatifs.

## Méthode

11. Aucune phase ne commence sans validation écrite de la précédente.
    - *Exception décidée par Serge le 2026-12-28 :* la phase 4 (architecture) commence alors que la phase 3 (design system) reste ouverte, en attente des références visuelles de Serge. La maquette de l'accueil doit tout de même être validée avant tout code de production (phase 6).
    - *Précision décidée par Serge le 2026-12-30 :* le bloc A du plan (`docs/05-plan.md`, stories S-01 à S-09 : socle, publication, langues, structure des pages sans habillage, contact, consentement, mesure) peut être construit avant la validation de la maquette, car il ne contient aucun choix visuel. Le bloc B (design, S-10 à S-17) reste bloqué jusqu'à cette validation.
12. Aucun secret (clé API, mot de passe) dans le repo.
