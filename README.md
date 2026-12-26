# Ilaikoo

Application web pour planifier ses achats par projet et connaître leur coût en Ariary (Ar).

**Version en ligne :** https://fanomezantsok-web.github.io/ilaikoo/

## Sommaire

- [Présentation](#présentation)
- [Fonctionnalités](#fonctionnalités)
- [Installer l'application sur son appareil](#installer-lapplication-sur-son-appareil)
- [Installer le projet pour le développement](#installer-le-projet-pour-le-développement)
- [Lancer l'application](#lancer-lapplication)
- [Guide d'utilisation](#guide-dutilisation)
- [Sauvegarde des données](#sauvegarde-des-données)
- [Technologies](#technologies)
- [Structure du projet](#structure-du-projet)
- [Mise en ligne](#mise-en-ligne)
- [Fonctionnalités à venir](#fonctionnalités-à-venir)

## Présentation

Quand les achats à prévoir sont nombreux, certains sont oubliés et le budget reste flou. Ilaikoo les regroupe par **projet** (par exemple « Apprentissage » ou « Outfits »), puis par **catégorie**, et calcule les totaux.

L'application n'a ni compte ni serveur : les données restent sur l'appareil.

## Fonctionnalités

- Créer, renommer et supprimer des projets
- Ajouter un produit : nom, catégorie, prix estimé, image et description (image et description facultatives)
- Afficher les produits en cartes, les filtrer par catégorie et les trier par prix ou par catégorie
- Voir le total de chaque projet et le total général
- Modifier le nom, la description et le prix d'un produit, changer ou télécharger son image
- Marquer une dépense comme effectuée, puis la retrouver dans l'historique
- Remettre une dépense validée par erreur
- Télécharger en PDF les dépenses à faire d'un projet
- Sauvegarder les données dans un dossier du PC et les restaurer
- Exporter les données dans un fichier et les importer, sur PC comme sur mobile
- Installer l'application et l'utiliser sans Internet

## Installer l'application sur son appareil

Aucun téléchargement de fichier n'est nécessaire. Ouvrez d'abord la [version en ligne](https://fanomezantsok-web.github.io/ilaikoo/).

| Appareil | Étapes |
| --- | --- |
| PC (Chrome ou Edge) | Cliquer sur l'icône d'installation à droite de la barre d'adresse, puis sur **Installer** |
| Android (Chrome) | Menu **⋮**, puis **Installer l'application** ou **Ajouter à l'écran d'accueil** |
| iPhone (Safari) | Bouton **Partager**, puis **Sur l'écran d'accueil** |

Après la première ouverture, l'application fonctionne sans Internet.

## Installer le projet pour le développement

### Prérequis

- [Node.js](https://nodejs.org/) 22.12 ou plus récent (version LTS conseillée)
- [Git](https://git-scm.com/)

### Installation

```bash
git clone https://github.com/fanomezantsok-web/ilaikoo.git
cd ilaikoo
npm install
```

## Lancer l'application

### Mode développement

```bash
npm run dev
```

Ouvrez ensuite http://localhost:5173/ dans le navigateur. La page se met à jour à chaque modification du code. Pour arrêter le serveur : `Ctrl + C`.

### Version de production

À utiliser pour tester l'installation et le mode hors ligne.

```bash
npm run build
npm run preview
```

Ouvrez ensuite l'adresse affichée dans le terminal (par défaut http://localhost:4173/).

### Tests

```bash
npm test
```

> Les données sont propres à chaque adresse : ce que vous saisissez en local n'apparaît pas dans la version en ligne, et inversement.

## Guide d'utilisation

1. Au premier lancement, créez votre premier projet. Si vous avez déjà une sauvegarde, utilisez plutôt **Gérer**.
2. Cliquez sur **Ouvrir**, puis sur **+ Ajouter un produit**.
3. Saisissez le nom, la catégorie et le prix. Dans **Catégorie**, choisissez une catégorie existante ou écrivez-en une nouvelle. Ajoutez une image et une description si vous le souhaitez.
4. Filtrez les cartes par catégorie, ou changez le tri.
5. Après un achat, cliquez sur **Effectuée** : la dépense quitte le total et rejoint l'historique. **Remettre** annule une validation faite par erreur.
6. Pour obtenir la liste à faire, cliquez sur **Télécharger en PDF**.

Les autres actions :

| Pour | Où cliquer |
| --- | --- |
| Renommer ou supprimer un projet | Menu **⋮** de la carte du projet, sur l'accueil |
| Modifier le nom, le prix ou la description | Crayon de la carte du produit |
| Changer ou télécharger l'image | Menu **⋮** sur l'image du produit |
| Sauvegarder, restaurer, exporter ou importer | **Gérer**, à côté de l'état de la sauvegarde |

**Supprimer** efface définitivement une dépense, sans l'ajouter à l'historique.

## Sauvegarde des données

### 1. La base de données du navigateur (PC et mobile)

Sur PC comme sur mobile, les données sont enregistrées dans **IndexedDB**, une base de données intégrée au navigateur. C'est la source principale de l'application : elle fonctionne sans Internet et rien n'est envoyé sur un serveur.

Effacer les données du navigateur ou supprimer l'application peut donc faire perdre les dépenses.

### 2. La copie dans un dossier (PC seulement)

Sur PC, vous pouvez choisir un dossier, par exemple `Documents/Ilaikoo`. L'application y écrit automatiquement une **copie** des données d'IndexedDB après chaque changement. Ce dossier permet ensuite de les restaurer.

```mermaid
flowchart LR
    A[Ilaikoo] --> B[(IndexedDB<br>PC et mobile)]
    B -- copie automatique --> C[Dossier choisi<br>PC seulement]
    C -- bouton Restaurer --> B
```

Pour choisir le dossier, cliquez sur **Gérer**, puis sur **Choisir un dossier**. L'état de la sauvegarde reste affiché à côté de **Gérer**. Si le navigateur redemande l'accès au dossier, il indique **En attente** : cliquez sur **Autoriser**.

Le dossier contient :

| Fichier | Contenu |
| --- | --- |
| `donnees.json` | Projets, catégories et dépenses |
| `donnees-precedentes.json` | Version précédente, en secours |
| `images/` | Images des produits |

**Restaurer sur un PC neuf ou après un effacement :** cliquez sur **Gérer**, puis sur **Choisir un dossier**, sélectionnez le dossier de sauvegarde et cliquez sur **Restaurer**.

### 3. Le fichier d'export (PC et mobile)

Dans **Gérer**, **Exporter en un fichier** réunit toutes les données, images comprises, dans un seul fichier. **Importer un fichier** les reprend sur le même appareil ou sur un autre. L'importation **remplace** les données présentes.

**Compatibilité :** la sauvegarde dans un dossier est prévue pour Chrome et Edge sur PC. Elle n'est pas disponible sur iPhone, et n'a pas été testée sur Android. Les appareils ne se synchronisent pas entre eux.

## Technologies

| Besoin | Outil |
| --- | --- |
| Interface | React, React Router |
| Outil de build | Vite |
| Base de données locale | IndexedDB avec Dexie.js |
| Mode hors ligne et installation | vite-plugin-pwa |
| PDF | jsPDF, jspdf-autotable |
| Sauvegarde | File System Access API |
| Tests | Vitest |
| Hébergement | GitHub Pages |

## Structure du projet

```text
src/
├── pages/        écrans de l'application
├── components/   éléments réutilisables
├── hooks/        état de la sauvegarde
├── db/           accès à la base locale
├── services/     sauvegarde, PDF, images
├── utils/        montants, tris, totaux
└── styles/       thème
tests/            tests automatiques
public/           icônes
```

Dans le code, les projets portent le nom technique `domains`.

## Mise en ligne

Ilaikoo est hébergée sur **GitHub Pages**, avec un **déploiement automatique** par **GitHub Actions**.

```mermaid
flowchart LR
    A[Git<br>commit] --> B[GitHub<br>push sur main]
    B --> C[GitHub Actions<br>tests et build]
    C --> D[Dossier dist/]
    D --> E[GitHub Pages<br>en ligne]
```

| Étape | Rôle |
| --- | --- |
| **Git** | Enregistrer le code avec des commits |
| **GitHub** | Recevoir le projet sur le dépôt [`fanomezantsok-web/ilaikoo`](https://github.com/fanomezantsok-web/ilaikoo) |
| **GitHub Actions** | Installer les dépendances (`npm ci`), lancer les tests (`npm test`), puis compiler pour la production (`npm run build`) |
| **GitHub Pages** | Publier sur Internet le contenu du dossier `dist/` |

Le workflow est défini dans `.github/workflows/deploy.yml`. Si les tests ou la compilation échouent, la nouvelle version n'est pas publiée et l'ancienne reste en ligne.

### Publier une mise à jour

```bash
git add .
git commit -m "Description du changement"
git push origin main
```

Le suivi du déploiement est visible dans l'onglet **Actions** du dépôt.

### Activer le déploiement sur une copie du projet

Dans le dépôt GitHub, ouvrez **Settings → Pages**, puis choisissez **GitHub Actions** comme source.

## Fonctionnalités à venir

Ces fonctions sont envisagées et **ne sont pas encore disponibles**.

- [ ] Indiquer une quantité
- [ ] Définir une priorité
