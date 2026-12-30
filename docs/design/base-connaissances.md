# General Design — Base de connaissances

## 1. Gradients — 10 associations à utiliser

| Gradient | Sensation |
|---|---|
| Peach, coral, rust | Warm |
| Turquoise, teal, navy | Trustworthy |
| Oatmeal, taupe, charcoal | Expensive |

## 2. Palettes à 3 couleurs — la troisième fait la différence

- **Pale gold + light glowing gold** → making client to stay
- **Lime and black + hot pink** → festival feeling
- **Black and ice white (classic) + touch of amara green** → worthy

> « Two picks get it right. The third gets it noticed. »

Règle : la couleur qu'on croit de trop est celle dont le site a besoin. Exemples :
- Burgundy + blush pink + chartreuse → mud sans le chartreuse, vivant avec
- Steel gray + ice blue + fire orange → froid sans l'orange, énergique avec
- Pistachio green + warm sand + cherry red → oubliable sans le rouge, mémorable avec

## 3. Design premium — principes

- **Une seule police**, deux tailles max (2/3 du temps)
- **Plus d'espace vide que de contenu** — faire respirer le design
- **Une seule couleur d'accent**, réservée à ce qu'on peut cliquer
- **Icônes d'une même librairie** — jamais de mélange de styles
- **Ombres très douces**
- **Boutons réactifs à la seconde** où on clique ou touche
- **Erreurs humaines, concrètes, compréhensibles** — pas de 404 générique

## 4. Galerie et librairies de composants

- **Melvyn EA / 9 skills** — skills Claude Code pour le design (apple-design, impeccable, better-interface, ui-ux-pro-max)
- **Kitchen** (dqnamo.com/kitchen) — composants premium avec code (lecteur cassette, bouton à maintenir, checkout qui imprime)
- **React Bits** (reactbits.dev) — 200+ composants animés gratuits, MIT + Commons Clause
- **Skiper UI** (skiper-ui.com) — composants peu communs pour shadcn/ui (cartes empilées, carrousel 3D, parallaxe)
- **Vengeance UI** (vengenceui.com) — composants et blocs animés pour sites vitrines, MIT
- **21st.dev** — 12 000+ composants React/Tailwind, recherche gratuite
- **shadcn.io/design** — design systems de 500 marques (Airbnb, Stripe, Notion…) avec DESIGN.md

## 5. Palette couleurs — rabbit photo timber

Utiliser des photos avec des lunettes pour le design (pâté rouge). Ancrer la direction artistique sur une image réelle, pas sur un code hex abstrait.

## 6. Vidéo transitions de l'IA

Référence : Nelson Louis — transitions vidéo générées par IA à étudier pour le projet vidéo à venir.

## 7. Micro-interactions — les mouvements qui comptent

Ces animations ne sont pas décoratives. Chacune donne un retour physique à l'utilisateur.

| Animation | Comportement |
|---|---|
| **Maintenir pour confirmer** | Le bouton se remplit. Lâcher trop tôt → ça se vide. |
| **Bouton magnétique** | Le bouton se penche vers la souris, le texte suit. |
| **Onglet glissant** | L'avant part en premier, l'arrière rattrape (spring). |
| **Chargement relais** | La lumière du changement fait apparaître le contenu sans coupure. |
| **Bouton → barre de progression** | Se transforme en barre, puis revient à sa forme initiale. |
| **Menu contextuel** | Sort du bouton cliqué, pas du centre de l'écran. |
| **Recherche déroulante** | La loupe se déroule en champ de texte. |
| **Inclinaison à la vitesse** | La bulle balance selon la vitesse de la souris. |
| **Cœur liquide** | Se remplit comme un verre — ça bouge, puis ça se pose. |
| **Interrupteur écrasé** | Maintenir pour écraser, relâcher pour basculer. |

Principe : ces transitions, l'IA ne les trouvera pas seule. Il faut les spécifier explicitement dans le prompt de développement.

## 8. Les détails invisibles — 3 règles

1. **Suer les micro-décisions.** Élargir un espace trop serré. Couper la ligne au bon endroit. Ajuster les couleurs de hover. Personne ne nommera ces choix, mais tout le monde les sentira.
2. **Construire avec l'IA, polir en humain.** Le premier jet vient du modèle. Le regard critique et les corrections viennent de toi.
3. **L'alignement crée la confiance.** Ce qui est presque aligné semble accidentel. Ce qui partage un bord semble décidé. Personne ne remarque la précision, mais tout le monde remarque quand elle manque.

## 9. Anti-patterns IA — à éviter systématiquement

- Triplets symétriques (3 cartes, 3 icônes, 3 colonnes identiques)
- Grilles de cards identiques (icône + titre + paragraphe)
- Cercles/cadrans avec scintillement ou particules
- Dégradés génériques bleu-violet
- Illustrations abstraites (blobs, formes flottantes)
- Hero centré (titre + sous-titre + bouton, tous centrés)
- Bullet points avec coches vertes alignées
- Animations d'apparition identiques sur tous les éléments
- Mises en page parfaitement symétriques
- Police Inter, effet néon, dégradé violet sur fond noir (le look par défaut de Claude)

## 10. Direction typographique

- **Titres** : serif éditoriale (Playfair Display, Cormorant Garamond, Source Serif Pro) — style BCG, éditorial
- **Corps** : sans-serif neutre (Inter, Söhne, Helvetica Neue)
- Pas de polices décoratives, pas de script, pas de monospace hors code

## 11. Outils de finition

- **Impeccable** (github.com/pbakaus/impeccable) — regard de designer, marque aux finitions
- **better-interface** (github.com/jakubkrehel/skills) — améliore un écran en un passage (accessibilité, typo, couleurs, animations)
- **Logo Design Skill** (github.com/kaankiziltug/logo-design-skill) — logo de A à Z dans Claude Code
- **Hairline** (github.com/lucasmarkes/hairline) — animations au trait qui suivent le curseur, MIT

## 12. Workflow recommandé

1. Un composant par prompt — plus propre, changements visibles
2. Une section à la fois (hero d'abord, puis la suivante)
3. Après construction : audit avec apple-design, puis impeccable, puis better-interface
4. Vérifier contraste et rendu mobile avant de passer à la section suivante
