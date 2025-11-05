# Backend - Service d'Analyse de Données

## Description

Service Python utilisant FastAPI pour effectuer des analyses de données avec Pandas et NumPy.

## Technologies

- **FastAPI** : Framework web moderne et rapide pour Python
- **Pandas** : Bibliothèque pour la manipulation et l'analyse de données
- **NumPy** : Bibliothèque pour le calcul numérique
- **Uvicorn** : Serveur ASGI pour exécuter FastAPI

## Installation

1. Créer un environnement virtuel (recommandé) :
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Sur Windows: venv\Scripts\activate
```

2. Installer les dépendances :
```bash
pip install -r requirements.txt
```

## Démarrage

```bash
python main.py
```

Ou avec uvicorn directement :
```bash
uvicorn main:app --reload --port 8000
```

Le service sera accessible sur : `http://localhost:8000`

## Documentation API

Une fois le serveur démarré, la documentation interactive est disponible sur :
- Swagger UI : `http://localhost:8000/docs`
- ReDoc : `http://localhost:8000/redoc`

## Endpoints

### GET `/`
Retourne les informations sur le service et les endpoints disponibles.

### GET `/health`
Vérifie l'état du service et des données.

### GET `/data/info`
Retourne des informations générales sur le dataset :
- Nombre de lignes et colonnes
- Liste des colonnes
- Types de données
- Échantillon des données
- Valeurs manquantes

### POST `/data/analyze`
Effectue une analyse selon les paramètres fournis.

**Corps de la requête :**
```json
{
  "operation": "aggregate|filter|statistics|correlation",
  "column": "nom_colonne" (optionnel),
  "value": 0.0 (optionnel),
  "min_value": 0.0 (optionnel),
  "max_value": 100.0 (optionnel)
}
```

**Opérations disponibles :**
- `aggregate` : Agrégation et statistiques sur une colonne ou toutes les colonnes numériques
- `filter` : Filtrage des données selon des critères
- `statistics` : Statistiques complètes (moyenne, médiane, écart-type, etc.)
- `correlation` : Matrice de corrélation entre les colonnes numériques

## Données

Par défaut, le service génère un fichier `sample_data.csv` avec des données d'exemple si aucun fichier n'est trouvé. Vous pouvez remplacer ce fichier par vos propres données.

