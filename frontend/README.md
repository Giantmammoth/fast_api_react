# Frontend - Interface d'Analyse de Données

## Description

Application React moderne pour interagir avec le service d'analyse de données backend. L'interface permet de soumettre des paramètres d'analyse et d'afficher les résultats de manière interactive et visuelle.

## Technologies

- **React 18** : Bibliothèque JavaScript pour construire des interfaces utilisateur
- **Vite** : Outil de build moderne et rapide
- **Axios** : Client HTTP pour les requêtes API
- **CSS3** : Styles modernes avec gradients et animations

## Installation

1. Installer les dépendances :
```bash
cd frontend
npm install
```

## Démarrage

```bash
npm run dev
```

L'application sera accessible sur : `http://localhost:3000`

## Build de production

```bash
npm run build
```

Les fichiers optimisés seront générés dans le dossier `dist/`.

## Fonctionnalités

### Interface utilisateur

- **Formulaire d'entrée** : Permet de sélectionner le type d'opération et les paramètres
- **Affichage des résultats** : Présentation visuelle des résultats d'analyse
- **Tableaux interactifs** : Affichage des données dans des tableaux formatés
- **Cartes statistiques** : Visualisation des statistiques sous forme de cartes colorées

### Opérations disponibles

1. **Agrégation** : Statistiques de base sur une colonne ou toutes les colonnes
2. **Filtrage** : Filtrage des données selon des critères
3. **Statistiques complètes** : Statistiques détaillées avec variance, asymétrie, etc.
4. **Corrélation** : Matrice de corrélation entre les colonnes numériques

## Configuration

Le fichier `vite.config.js` configure un proxy pour rediriger les requêtes `/api` vers le backend sur `http://localhost:8000`.

## Structure du projet

```
frontend/
├── public/          # Fichiers statiques
├── src/
│   ├── App.jsx      # Composant principal
│   ├── App.css      # Styles du composant
│   ├── main.jsx     # Point d'entrée
│   └── index.css    # Styles globaux
├── index.html       # Template HTML
├── package.json     # Dépendances
└── vite.config.js   # Configuration Vite
```

