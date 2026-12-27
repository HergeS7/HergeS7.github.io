# 01 · Reverse engineering des sites de référence

Portfolio de Serge-Désiré Zola. Ce document est la phase d'observation : il décrit ce que font les deux sites de référence et en tire des principes. Aucune décision de design n'est prise ici ; elles viendront dans `02-design-system.md`, une fois les couleurs, la cible et les projets arrêtés.

Date de l'analyse : 27 décembre 2026.

## Méthode

Le gist [AI Reverse Engineering: Tools, Workflows & Research](https://gist.github.com/arenagroove/433207520abd819ed7cd5e317c1af5c3) distingue deux approches. La reconstruction comportementale étudie ce qu'un produit fait (interface, états, réseau) pour en écrire une spécification indépendante. Le reverse engineering interne étudie comment il est codé. Pour un site vitrine, seule la première a du sens : on ne veut pas leur code, on veut comprendre leurs choix.

Le gist recommande pour un produit web l'outil [RES](https://github.com/alextnetto/res) et son cycle observer, inspecter, spécifier, reconstruire, comparer. RES est conçu pour des applications SaaS avec compte de test ; ici, les deux sites sont publics, donc l'analyse reste au niveau L4 de RES (observation seule, aucune écriture). J'ai repris sa grille :

1. **Observer** : navigation dans le site, captures, lecture de la structure.
2. **Inspecter** : extraction des design tokens dans la page (couleurs calculées, familles et échelle typographique, transitions, polices chargées, scripts tiers), sur le modèle du script `tokens.js` de RES.
3. **Spécifier** : traduire chaque observation en principe réutilisable, avec sa justification.
4. **Comparer** : plus tard, confronter notre prototype aux références.

Les valeurs marquées *mesuré* viennent du DOM ou des pixels. Celles marquées *estimé* viennent d'une lecture visuelle et seront vérifiées avant d'être reprises.

---

## Site A · Soho Experiential (sohoexp.com)

Agence d'événementiel et d'expérience de marque, New York. Construit sur Squarespace.

### Ce que Serge retient

Le noir comme couleur dominante, et la façon dont les autres couleurs s'y intègrent.

### Palette (mesuré)

| Rôle | Valeur | Usage observé |
|---|---|---|
| Fond | `#000000` | Toute la page, en-tête compris |
| Texte courant | `#FFFFFF` | Paragraphes, titres secondaires |
| Accent unique | `#FFCC33` (jaune) | Titres de section, liseré sous l'en-tête, bordures des boutons, chiffres clés, liens du pied de page |
| Accent translucide | `rgba(255, 204, 51, 0.5)` | Survols et voiles |
| Gris de transition | `#303030` | Fond affiché pendant le chargement de la vidéo |
| Crème | `#FFFBF0` | Fond du menu plein écran |

Contrastes WCAG calculés : jaune sur noir 13,9:1, blanc sur noir 21:1, crème sur noir 20,3:1. Tout passe le niveau AAA. À noter : jaune sur blanc ne donne que 1,5:1, d'où le fait que le jaune n'apparaît jamais sur fond clair.

**Comment le noir accueille les couleurs.** C'est le point que Serge a remarqué, et il tient à trois mécanismes :

1. **Le site lui-même n'a qu'une couleur.** Noir, blanc, un jaune. Toute la couleur vive vient des photos et vidéos des projets (une Ferrari rouge, des néons, une foule). Le noir agit comme le mur d'une galerie : il ne rivalise jamais avec les images, donc elles éclatent.
2. **Le jaune a un rôle fixe.** Il signale ce qui est important ou cliquable (titres de section, boutons, chiffres). Le visiteur apprend en quelques secondes que « jaune = à regarder », sans qu'on le lui dise.
3. **Les images n'ont pas de cadre.** Pas d'arrondi, pas d'ombre, pas de bordure (aucun `border-radius` mesuré sur la page). L'image touche directement le noir, ce qui renforce l'effet de fenêtre ouverte sur l'événement.

### Typographie (mesuré)

- **Titres** : Oswald 700, toujours en capitales. Police condensée, ce qui permet des titres très grands sans casser les lignes. Échelle observée : 159 px (nom du client sur une page projet), 102 px (bandeau défilant), 97 px, 56 px, 41 px, 26 px, 16 px.
- **Texte courant** : Helvetica Neue / Arial 400, environ 18,5 px, interligne 1,5.
- **Slogan du hero** (« WE LIVE FOR (THIS) ») : Anton, une autre condensée encore plus serrée, posée en vertical sur la vidéo.
- Polices chargées aussi : Epilogue, Lato (usages marginaux).

Le contraste entre une condensée très grasse en capitales et un texte courant neutre crée la hiérarchie à lui seul.

### Structure de la page d'accueil

1. Vidéo plein écran en boucle (muette, autoplay), slogan en surimpression.
2. Bandeau défilant géant « SOHO EXPERIENTIAL » (texte blanc ~102 px).
3. Proposition de valeur en jaune, une phrase en blanc dessous.
4. « Who we work with » : grille de 6 cartes client, chacune une **vidéo** en boucle avec le nom du client en dessous.
5. « What we do » + bouton « Capabilities ».
6. « Where we activate » : icônes au trait des villes (Statue de la Liberté, Hollywood, Capitole…).
7. « How we think », FAQ en accordéon.
8. Pied de page sur un plan de rues de New York en noir sur noir, avec inscription à la newsletter.

Navigation : un menu hamburger qui ouvre un panneau plein écran crème. Logo centré. En-tête noir de 80 px avec un liseré jaune dessous.

### La page projet (le modèle le plus utile pour un portfolio)

Exemple : `/work/global-poker`.

1. Vidéo hero.
2. Nom du client en énorme (159 px), sous-titre de la campagne (97 px).
3. **The Challenge** : un paragraphe.
4. **The Solution** : un paragraphe.
5. **Un seul chiffre**, en jaune, en grand : « Total attendees over 4 stops : 54,310 ».
6. « More case studies » : trois autres projets.
7. Retour à la liste.

C'est un récit problème, solution, résultat, qui se lit en moins d'une minute. Le chiffre est le point culminant visuel de la page.

### Mouvement (mesuré)

- Transition dominante : `transform, opacity 0.65s ease`, appliquée à environ 60 éléments. Les blocs apparaissent en fondu et glissement au défilement.
- Survols courts : 0,1 s à 0,3 s.
- Une transition avec une courbe `linear()` personnalisée (effet ressort) sur un élément.
- Effets d'image Squarespace chargés : grain de film, parallaxe, effet liquide, cercles et lignes réfractés.

### Ce qui fonctionne

- Une identité reconnaissable avec trois couleurs.
- La preuve par l'image : on voit les événements au lieu de lire qu'ils existent.
- Un modèle de page projet court et toujours identique, donc facile à parcourir.

### Ce qui casse (à ne pas reproduire)

- **Poids** : 7 vidéos 1920×1080 en lecture automatique sur la seule page d'accueil. Sur mobile ou en 4G, c'est lourd, et le premier écran reste gris (`#303030`) plusieurs secondes avant que la vidéo n'arrive.
- **Interruptions** : un bandeau cookies, puis un pop-up publicitaire (rapport de tendances) qui couvre un quart de l'écran et qui suit le défilement.
- **Lisibilité** : les capitales condensées partout fatiguent sur les blocs longs ; elles conviennent aux titres, pas aux phrases.
- **Animations de défilement** : le contenu bouge en décalage par rapport au scroll, ce qui gêne la lecture rapide.
- **Scripts tiers** : HubSpot (5 scripts), LinkedIn Insight, Google Tag Manager, en plus de Squarespace.

---

## Site B · BCG, bureau de Casablanca (bcg.com/offices/casablanca)

### Ce que Serge retient

La contextualisation : la page parle de Casablanca, avec la mosquée Hassan II mise en valeur.

### Le hero contextualisé

- Titre « BCG in Casablanca » en serif vert foncé, aligné à gauche, sans fioriture.
- Dessous, une grande photo arrondie (rayon ~20 px *estimé*) de la mosquée Hassan II à l'heure bleue : minaret et façade éclairés en or chaud, ciel violet, reflets sur l'eau au premier plan.
- Posée sur la photo, en bas à droite, une **carte d'adresse en verre dépoli** (fond blanc translucide flouté) avec l'adresse, le téléphone et un bouton carte.

Pourquoi ça marche :

1. **Un monument que tout le monde reconnaît** situe la page en une fraction de seconde. Aucun texte n'est nécessaire pour comprendre « nous sommes ici ».
2. **L'heure bleue** donne un contraste complémentaire chaud/froid (or contre violet) qui rend l'image vivante, alors que le reste du site est sobre.
3. **La carte en verre** fait le lien entre le lieu (la photo) et l'information pratique (l'adresse) dans un même bloc : le contexte et l'action sont au même endroit.
4. La photo est la seule image forte de l'écran ; tout autour est blanc. Même principe que Soho, inversé : un fond neutre qui laisse l'image porter l'émotion.

### Palette

| Rôle | Valeur | Source |
|---|---|---|
| Fond | `#FFFFFF` | mesuré |
| Vert profond (titres, blocs pleins) | ~`#0B2B14` à `#143019` | mesuré sur capture |
| Vert vif (boutons d'action) | ~`#95F879` | mesuré sur capture |
| Vert très pâle (cartes secondaires) | ~`#E3FDDA` | mesuré sur capture |
| Beige (bandeaux carrières, réseaux, pied de page) | à mesurer | estimé |

Contrastes calculés : vert profond sur blanc 15,3:1 ; vert profond sur vert vif 11,7:1 ; vert profond sur vert pâle 14,1:1. Le vert vif sur blanc ne donne que 1,3:1, ce qui explique que les boutons vert vif portent toujours un texte vert foncé et jamais blanc.

La logique est l'inverse de Soho : fond clair, une couleur de marque déclinée en trois intensités (profond pour le texte et les blocs, vif pour l'action, pâle pour le secondaire).

### Typographie (estimé)

- **Titres** : une serif aux empattements doux, poids régulier, grande taille (« BCG in Casablanca », « Meet Our Team »). Elle donne un ton éditorial, celui d'une publication.
- **Texte et interface** : une sans-serif humaniste fine, avec capitales espacées pour les étiquettes (« HEAD OF BCG AFRICA », « ARTICLE », « LOCAL ARTICLE »).
- Les polices exactes restent à confirmer par inspection ; il s'agit probablement de la famille propriétaire de BCG, qu'on ne pourra de toute façon pas reprendre.

### Structure de la page

1. En-tête en trois pilules flottantes séparées (menu + logo ; navigation « BCG in Africa » ; recherche + connexion), avec ombre douce.
2. Hero contextualisé (ci-dessus).
3. « Meet Our Team » : grille de 18 cartes (photo, rôle en capitales, nom souligné, titre, ville, icône mail).
4. Bandeau « Africa Unleashed » : photo de paysage assombrie, titre serif blanc, texte, bouton vert vif.
5. « Explore Our Latest Thinking » : cartes article où l'image occupe toute la carte et où le texte est posé dans une seconde carte en verre dépoli.
6. Bandeau carrières beige, carrousel des autres bureaux d'Afrique, réseaux sociaux.
7. « Explore More » : un grand bloc vert profond « Next section » et deux cartes vert pâle.
8. Pied de page beige.

### Ce qui fonctionne

- **Le local dans un cadre global** : le système visuel est celui de tout le site BCG, mais l'image et les contenus (équipe, bureaux africains, rapports sur l'Afrique) sont locaux.
- **Le verre dépoli comme motif récurrent** : carte d'adresse, cartes d'articles. Il crée une continuité entre les sections.
- **Une sortie de page explicite** (« Next section »), qui guide la suite du parcours au lieu de laisser le visiteur sur une impasse.
- Respect des étiquettes en capitales espacées pour classer (rôle, type de contenu, date) sans alourdir.

### Ce qui casse

- La grille de 18 cartes identiques est longue et monotone ; on la fait défiler sans lire.
- Le carrousel des bureaux affiche des zones vides le temps que les images chargent.
- Les titres d'articles sont tronqués (« Advancing Africa's AI and Digital… »), ce qui cache l'information principale.
- Le navigateur automatisé intégré n'a pas pu charger la page (protection anti-robots probable) ; l'analyse a été faite dans un navigateur cloud, et l'inspection fine des tokens reste à compléter.

---

## Synthèse croisée : principes candidats pour le portfolio

Ces principes sont des pistes à valider avec Serge, pas des décisions.

1. **Un fond neutre et dominant, une seule couleur d'accent avec un rôle fixe.** Soho le fait en sombre (noir + jaune), BCG en clair (blanc + vert). Dans les deux cas, l'accent signale l'important et le cliquable, et rien d'autre.
2. **Les images portent la couleur et l'émotion, l'interface reste sobre.** Le site ne rivalise pas avec ce qu'il montre.
3. **Contextualiser par un lieu reconnaissable.** BCG ancre la page à Casablanca avec un monument. Pour un portfolio entre Casablanca (ECC, OCP, JESA) et le Bénin (BAIC), l'idée d'ancrer visuellement ces deux lieux est à explorer.
4. **Une page projet courte et toujours identique** : défi, solution, un chiffre clé mis en scène. C'est le format SCQ/STAR que les recruteurs de cabinets lisent déjà.
5. **Un couple typographique contrasté** : une police de caractère pour les titres (condensée chez Soho, serif chez BCG) et une sans-serif neutre pour lire.
6. **Un motif de composant récurrent** (le verre dépoli chez BCG) pour relier les sections.
7. **Guider la sortie de chaque page** (« Next section », « More case studies »).
8. **Ne pas reprendre leurs défauts** : vidéos lourdes en autoplay, pop-ups, capitales sur du texte long, grilles répétitives, titres tronqués.

## Questions ouvertes (à traiter avec Serge, une par une)

- Fond sombre (logique Soho) ou clair (logique BCG), ou les deux avec un mode clair/sombre ?
- Quelles couleurs Serge veut-il donner ?
- Quels lieux ancrer visuellement, et avec quelles images (photos personnelles, libres de droits, vidéo) ?
- Quels projets, dans quel ordre, avec quelles limites de confidentialité ?
- Langue(s) du site et cible prioritaire.

## Sources

- Gist méthodologique : https://gist.github.com/arenagroove/433207520abd819ed7cd5e317c1af5c3
- RES, Reverse Engineering SaaS : https://github.com/alextnetto/res
- https://www.sohoexp.com/ et https://www.sohoexp.com/work/global-poker
- https://www.bcg.com/offices/casablanca
