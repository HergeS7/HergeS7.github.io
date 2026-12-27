# Contrôles de qualité

## À chaque story

- Le build passe sans avertissement nouveau.
- La page concernée est vérifiée sur mobile (375 px) et desktop (1440 px), captures à l'appui.
- Navigation au clavier possible, focus visible.
- Contraste AA au minimum pour chaque texte ajouté.

## Avant chaque mise en ligne

Référence : workflow « Launch » du Front-End Checklist (https://frontendchecklist.io/checklists/launch-checklist). Son serveur MCP s'active seulement pour l'audit, puis se désactive avec `/mcp`.

- **Performance** : Lighthouse mobile ≥ 90 ; LCP < 2,5 s ; CLS < 0,1 ; INP < 200 ms ; images en AVIF ou WebP avec dimensions déclarées ; vidéos compressées, chargées à l'arrivée à l'écran, avec image de remplacement.
- **Accessibilité** : audit axe sans erreur ; textes alternatifs sur toutes les images porteuses de sens ; titres hiérarchisés ; `prefers-reduced-motion` respecté.
- **SEO** : titre et description uniques par page ; balises Open Graph (aperçu LinkedIn) ; sitemap ; robots.txt.
- **Sécurité et vie privée** : HTTPS ; aucun secret dans le repo ; scripts tiers listés et justifiés.
- **Contenu** : aucun `[À FOURNIR]` restant ; orthographe relue ; liens testés.

Les scores et les écarts acceptés sont consignés dans `docs/07-audit.md`.
