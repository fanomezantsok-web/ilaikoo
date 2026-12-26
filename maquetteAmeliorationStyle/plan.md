# Plan : nouveau style d'Ilaikoo

## Objectif

Appliquer les trois maquettes de ce dossier et adapter dans le même style les écrans qui ne sont pas dessinés.

| Maquette | Écran |
| --- | --- |
| `IMG_3561.png` | Accueil |
| `IMG_3562.png` | Page d'un projet |
| `IMG_3563.png` | Fenêtre « Nouveau produit » |

## Règles

- Travailler sur la branche `amelioration-style`. Un push sur `main` met directement l'application en ligne.
- Ne pas modifier la base de données (`src/db/db.js`) ni le format des sauvegardes : les données déjà saisies doivent rester intactes.
- Ne retirer aucune fonction. Un bouton peut changer de place, pas disparaître.
- Le thème clair remplace le thème sombre (pas de choix entre les deux).
- Après chaque tâche : `npm test`, puis contrôle visuel.

## Choix validés

| Sujet | Décision |
| --- | --- |
| Images des produits | Le bouton **⋮** actuel reste sur l'image, avec « Changer l'image » et « Télécharger l'image » |
| Police | La plus proche des maquettes : **Inter**, à la place de Manrope et Sora |
| Description | Affichée quand un produit en a une |
| Thème | Le thème clair remplace le thème sombre |

## Tâches

### Tâche 0 : préparer le travail

- [x] Créer la branche `amelioration-style`
- [x] Lancer `npm test` et `npm run build` pour noter l'état de départ
- [x] Prendre des captures de l'application actuelle, pour comparer

### Tâche 1 : les bases du thème

Fichiers : `src/styles/theme.css`, `src/main.jsx`, `package.json`, `index.html`, `vite.config.js`

- [x] Remplacer les couleurs de `:root` : fond crème, texte presque noir, gris pour le texte secondaire, or pour les boutons, or foncé pour les liens et les catégories, vert pâle, rouge. Relever les valeurs sur les maquettes
- [x] Ajouter le fond en dégradés (orange en haut à gauche, bleu en haut à droite, vert en bas à gauche, rose en bas), fixe au défilement
- [x] Créer un style commun « verre » (blanc translucide, flou, bordure blanche, ombre légère, grands arrondis), avec `-webkit-backdrop-filter` pour Safari
- [x] Installer Inter avec `@fontsource` (disponible hors ligne) et retirer Manrope et Sora
- [x] Mettre la couleur claire dans `theme-color` et `background_color`

Contrôle : le texte reste bien lisible sur toutes les zones du dégradé, et la police correspond à celle des maquettes (comparer les lettres et les chiffres).

### Tâche 2 : les éléments communs

Fichiers : `src/styles/theme.css`, `src/components/Modal.jsx`

- [x] Boutons : principal (or), secondaire (blanc), vert, rouge sans fond, désactivé
- [x] Champs de saisie : blancs, bordure fine, arrondis
- [x] Contour visible au clavier sur les boutons, liens et champs
- [x] Fenêtres : panneau blanc translucide, arrière-plan clair et flouté
- [x] Créer un menu **⋮** réutilisable (`src/components/Menu.jsx`) qui se ferme au clic à côté et avec la touche Échap

### Tâche 3 : la barre latérale et la sauvegarde

Fichiers : `Sidebar.jsx`, `BackupStatus.jsx`, `Transfer.jsx`, `theme.css`

- [x] Barre flottante détachée des bords, lien actif sur fond blanc
- [x] En bas, un bloc réduit : état de la sauvegarde et lien **Gérer**
- [x] **Gérer** ouvre une fenêtre avec toutes les actions actuelles : choisir un dossier, restaurer, autoriser, garder les données, importer, exporter
- [x] Prévoir un texte court pour chaque état : aucun dossier, sauvegardé, en attente, conflit, erreur
- [x] Les états « en attente », « conflit » et « erreur » doivent se voir sans ouvrir la fenêtre
- [x] Sur iPhone et les navigateurs sans dossier : **Gérer** donne accès à l'import et à l'export

Contrôle : la barre reste en place quand la page défile.

### Tâche 4 : l'accueil (`IMG_3561.png`)

Fichiers : `Accueil.jsx`, `DomainCard.jsx`, `theme.css`

- [x] Grand panneau du total : verre, très grand montant
- [x] Titre « Mes projets » et bouton **+ Nouveau projet**
- [x] Cartes : nom, menu **⋮** (Renommer, Supprimer), montant, nombre de produits, bouton **Ouvrir** sur toute la largeur

### Tâche 5 : la page d'un projet, en-tête (`IMG_3562.png`)

Fichiers : `Domaine.jsx`, `theme.css`

- [x] Lien « ← Mes projets », titre, nombre de produits et total
- [x] Boutons **Télécharger en PDF** et **+ Ajouter un produit** à droite
- [x] Filtres en pastilles, la pastille active en or
- [x] Tri en bouton arrondi, sans le texte « Trier par » (conservé pour les lecteurs d'écran)

Contrôle : avec beaucoup de catégories, les filtres passent à la ligne proprement.

### Tâche 6 : la fenêtre « Nouveau produit » (`IMG_3563.png`)

Fichiers : `ExpenseForm.jsx`, nouveau `ImagePicker.jsx`, `theme.css`

- [x] Deux colonnes : zone d'image à gauche, champs à droite
- [x] Zone d'image en pointillés « Ajouter une image, facultatif », avec aperçu après le choix et utilisable au clavier
- [x] Un seul champ **Catégorie** « Choisir ou écrire » à la place des deux champs actuels (`input` et `datalist`). `createCategory` réutilise déjà une catégorie du même nom
- [x] Catégorie et prix côte à côte
- [x] Boutons **Annuler** et **Enregistrer le produit** à droite

Contrôle : créer un produit avec une catégorie existante, puis avec une nouvelle. Vérifier le menu des catégories sur iPhone.

### Tâche 7 : les cartes produit (`IMG_3562.png`)

Fichiers : `ProductCard.jsx`, `ExpenseGrid.jsx`, `theme.css`

- [x] Carte en verre, image avec marge et coins arrondis, zone « Pas d'image » claire
- [x] Catégorie en or foncé et crayon sur la même ligne
- [x] Nom, description éventuelle, prix en grand
- [x] **✓ Effectuée** à gauche (vert pâle), **Supprimer** à droite (texte rouge)
- [x] Garder le bouton **⋮** sur l'image et ses deux actions, avec le menu dans le nouveau style

### Tâche 8 : les écrans non dessinés, pages

Fichiers : `Historique.jsx`, `Lancement.jsx`, `theme.css`

- [x] Historique : carte « Déjà dépensé » et listes par mois en verre
- [x] Historique sur mobile : une ligne par achat empilée, sans défilement horizontal
- [x] Historique vide : un message clair
- [x] Premier lancement : panneau central en verre, avec la sauvegarde en version réduite

### Tâche 9 : les écrans non dessinés, fenêtres

Fichiers : `ProductCard.jsx`, `Confirm.jsx`, `NameForm.jsx`, `theme.css`

- [x] « Modifier le produit » : mêmes champs qu'aujourd'hui (nom, description, prix), avec le style de « Nouveau produit »
- [x] Nouveau projet et renommer le projet
- [x] Confirmations : effectuée, supprimer, restaurer, remplacer, importer

### Tâche 10 : mobile et tablette

Aucune maquette mobile : proposition à valider sur captures.

- [x] La barre latérale devient une barre compacte en haut
- [x] Cartes sur une colonne
- [x] Fenêtre produit sur une colonne, avec défilement si l'écran est bas
- [x] Zones tactiles d'au moins 44 px

Contrôle : largeurs 390 px, 768 px et 1440 px.

### Tâche 11 : vérification et mise en ligne

- [x] `npm test` et `npm run build`
- [x] Comparer avec les trois maquettes à 1440 × 900
- [x] Parcours complet : projet, produit, modification, image, effectuée, historique, remettre, PDF, export, import, sauvegarde
- [x] `npm run preview` : installation et mode hors ligne
- [x] Mettre à jour `README.md` (guide d'utilisation)
- [ ] Validation de l'auteur, puis fusion dans `main`

## Hors périmètre

- Les fonctions « à venir » du README (quantité, priorité)
- Les icônes de l'application et les couleurs du PDF
