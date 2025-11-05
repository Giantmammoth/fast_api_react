# 📊 Application d'Analyse de Données - Full Stack

Application complète pour l'analyse de données avec un frontend React et un backend Python utilisant Pandas et NumPy.

## 🎯 Objectif

Développer une application full-stack permettant :
- **Frontend (React)** : Interface utilisateur réactive pour soumettre des paramètres et afficher des résultats d'analyse
- **Backend (Python/Data)** : Service de traitement intensif de données avec Pandas/NumPy via un micro-service FastAPI

## 🏗️ Architecture

```
Fabrice/
├── frontend/          # Application React
│   ├── src/
│   ├── package.json
│   └── vite.config.js
├── backend/           # Service Python FastAPI
│   ├── main.py
│   ├── requirements.txt
│   └── sample_data.csv (généré automatiquement)
└── README.md
```

## 🚀 Installation et Démarrage

### Prérequis

- **Node.js** (version 18 ou supérieure)
- **Python** (version 3.8 ou supérieure)
- **npm** ou **yarn**

### 1. Backend (Python)

```bash
# Naviguer vers le dossier backend
cd backend

# Créer un environnement virtuel (recommandé)
python -m venv venv

# Activer l'environnement virtuel
# Sur macOS/Linux:
source venv/bin/activate
# Sur Windows:
venv\Scripts\activate

# Installer les dépendances
pip install -r requirements.txt

# Démarrer le serveur
python main.py
```

Le backend sera accessible sur : `http://localhost:8000`

**Documentation API interactive :**
- Swagger UI : http://localhost:8000/docs
- ReDoc : http://localhost:8000/redoc

### 2. Frontend (React)

Ouvrir un nouveau terminal :

```bash
# Naviguer vers le dossier frontend
cd frontend

# Installer les dépendances
npm install

# Démarrer le serveur de développement
npm run dev
```

Le frontend sera accessible sur : `http://localhost:3000`

## 📖 Utilisation

### Interface utilisateur

1. **Ouvrir l'application** : Accéder à `http://localhost:3000`
2. **Sélectionner une opération** : Choisir parmi :
   - **Agrégation** : Statistiques sur une colonne
   - **Filtrage** : Filtrer les données selon des critères
   - **Statistiques complètes** : Analyse détaillée de toutes les colonnes
   - **Corrélation** : Matrice de corrélation entre colonnes numériques
3. **Configurer les paramètres** : Sélectionner la colonne et les valeurs si nécessaire
4. **Lancer l'analyse** : Cliquer sur "Lancer l'analyse"
5. **Visualiser les résultats** : Les résultats s'affichent sous forme de tableaux, cartes statistiques et graphiques

### API Backend

#### Endpoints disponibles

- `GET /` : Informations sur le service
- `GET /health` : État de santé du service
- `GET /data/info` : Informations sur le dataset
- `POST /data/analyze` : Effectuer une analyse

#### Exemple de requête

```bash
curl -X POST "http://localhost:8000/data/analyze" \
  -H "Content-Type: application/json" \
  -d '{
    "operation": "aggregate",
    "column": "salaire"
  }'
```

## 🧪 Tests

### Tests rapides

Voir le fichier [TEST.md](./TEST.md) pour un guide complet de test.

### Tester le backend

```bash
cd backend
source venv/bin/activate
python test_backend.py
```

Ou manuellement avec curl :
```bash
# Test de santé
curl http://localhost:8000/health

# Test des informations sur les données
curl http://localhost:8000/data/info

# Test d'analyse
curl -X POST "http://localhost:8000/data/analyze" \
  -H "Content-Type: application/json" \
  -d '{"operation": "statistics"}'
```

### Tester le frontend

1. Démarrer le backend
2. Démarrer le frontend
3. Ouvrir `http://localhost:3000`
4. Essayer différentes opérations depuis l'interface

## 📊 Données

Par défaut, le backend génère automatiquement un fichier `sample_data.csv` avec des données d'exemple contenant :
- `id` : Identifiant unique
- `age` : Âge (18-65 ans)
- `salaire` : Salaire (distribution normale)
- `experience` : Années d'expérience (0-20 ans)
- `departement` : Département (IT, Marketing, Ventes, RH, Finance)
- `performance` : Score de performance

Vous pouvez remplacer ce fichier par vos propres données CSV.

## 🛠️ Technologies utilisées

### Backend
- **FastAPI** : Framework web moderne et rapide
- **Pandas** : Manipulation et analyse de données
- **NumPy** : Calcul numérique
- **Uvicorn** : Serveur ASGI

### Frontend
- **React 18** : Bibliothèque UI
- **Vite** : Outil de build
- **Axios** : Client HTTP
- **CSS3** : Styles modernes

## 📝 Fonctionnalités

### Opérations d'analyse

1. **Agrégation** : 
   - Calcul de somme, moyenne, médiane, écart-type, min, max
   - Support des colonnes numériques et catégorielles

2. **Filtrage** :
   - Filtrage par valeur minimale/maximale
   - Filtrage par valeur exacte
   - Affichage des données filtrées

3. **Statistiques complètes** :
   - Moyenne, médiane, écart-type, variance
   - Asymétrie (skewness) et aplatissement (kurtosis)
   - Quantiles (25%, 50%, 75%)

4. **Corrélation** :
   - Matrice de corrélation entre toutes les colonnes numériques
   - Affichage sous forme de tableau

## 🔧 Configuration

### Backend

Le fichier `backend/main.py` contient la configuration du serveur. Pour modifier le port :

```python
uvicorn.run(app, host="0.0.0.0", port=8000)
```

### Frontend

Le fichier `frontend/vite.config.js` configure le proxy et le port. Pour modifier l'URL du backend :

```javascript
proxy: {
  '/api': {
    target: 'http://localhost:8000',
    // ...
  }
}
```

## 📚 Documentation

- **Backend** : Voir `backend/README.md`
- **Frontend** : Voir `frontend/README.md`
- **API** : Documentation interactive sur `http://localhost:8000/docs`

## 🐛 Résolution de problèmes

### Le backend ne démarre pas

- Vérifier que Python 3.8+ est installé
- Vérifier que toutes les dépendances sont installées : `pip install -r requirements.txt`
- Vérifier que le port 8000 est disponible

### Le frontend ne se connecte pas au backend

- Vérifier que le backend est démarré et accessible sur `http://localhost:8000`
- Vérifier la configuration CORS dans `backend/main.py`
- Vérifier la console du navigateur pour les erreurs

### Les données ne s'affichent pas

- Vérifier que le fichier `sample_data.csv` existe dans le dossier `backend/`
- Vérifier les logs du backend pour les erreurs
- Vérifier que le format des données est correct (CSV)

## 📄 Licence

Ce projet est un exemple éducatif pour démontrer l'intégration d'un frontend React avec un backend Python pour l'analyse de données.

## 👨‍💻 Développement

### Structure du code

- **Backend** : Service RESTful avec endpoints pour l'analyse
- **Frontend** : Composants React réactifs avec gestion d'état
- **Communication** : Requêtes HTTP avec JSON

### Améliorations possibles

- Ajout de graphiques avec Chart.js ou Recharts
- Export des résultats en CSV/Excel
- Authentification et gestion des utilisateurs
- Support de fichiers CSV uploadés
- Cache des résultats d'analyse
- Tests unitaires et d'intégration

