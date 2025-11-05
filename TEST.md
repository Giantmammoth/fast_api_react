# 🧪 Guide de Test

Ce document explique comment tester les deux applications.

## Prérequis

- Python 3.8+ installé
- Node.js 18+ installé
- npm ou yarn installé

## Tests du Backend

### 1. Installation et démarrage

```bash
cd backend

# Créer l'environnement virtuel
python3 -m venv venv
source venv/bin/activate  # Sur Windows: venv\Scripts\activate

# Installer les dépendances
pip install -r requirements.txt

# Démarrer le serveur
python main.py
```

Le serveur devrait démarrer sur `http://localhost:8000`

### 2. Tests manuels avec curl

#### Test de santé
```bash
curl http://localhost:8000/health
```

Résultat attendu:
```json
{
  "status": "healthy",
  "data_loaded": true,
  "rows": 100
}
```

#### Test des informations sur les données
```bash
curl http://localhost:8000/data/info
```

#### Test d'analyse - Agrégation
```bash
curl -X POST "http://localhost:8000/data/analyze" \
  -H "Content-Type: application/json" \
  -d '{"operation": "aggregate", "column": "salaire"}'
```

#### Test d'analyse - Statistiques
```bash
curl -X POST "http://localhost:8000/data/analyze" \
  -H "Content-Type: application/json" \
  -d '{"operation": "statistics"}'
```

#### Test d'analyse - Corrélation
```bash
curl -X POST "http://localhost:8000/data/analyze" \
  -H "Content-Type: application/json" \
  -d '{"operation": "correlation"}'
```

### 3. Tests automatisés

```bash
cd backend
source venv/bin/activate
python test_backend.py
```

## Tests du Frontend

### 1. Installation et démarrage

```bash
cd frontend
npm install
npm run dev
```

L'application devrait démarrer sur `http://localhost:3000`

### 2. Tests manuels

1. **Vérifier que l'interface se charge**
   - Ouvrir `http://localhost:3000`
   - Vérifier que le titre "Analyse de Données" s'affiche
   - Vérifier que les informations sur les données sont affichées

2. **Test de l'opération Agrégation**
   - Sélectionner "Agrégation" dans le menu déroulant
   - Sélectionner une colonne (ex: "salaire")
   - Cliquer sur "Lancer l'analyse"
   - Vérifier que les résultats s'affichent (moyenne, médiane, etc.)

3. **Test de l'opération Filtrage**
   - Sélectionner "Filtrage" dans le menu déroulant
   - Sélectionner une colonne numérique (ex: "age")
   - Entrer une valeur minimum (ex: 30)
   - Entrer une valeur maximum (ex: 50)
   - Cliquer sur "Lancer l'analyse"
   - Vérifier que les données filtrées s'affichent dans un tableau

4. **Test de l'opération Statistiques**
   - Sélectionner "Statistiques complètes"
   - Cliquer sur "Lancer l'analyse"
   - Vérifier que les statistiques détaillées s'affichent pour toutes les colonnes numériques

5. **Test de l'opération Corrélation**
   - Sélectionner "Corrélation"
   - Cliquer sur "Lancer l'analyse"
   - Vérifier que la matrice de corrélation s'affiche dans un tableau

6. **Test de gestion d'erreurs**
   - Arrêter le backend
   - Essayer de lancer une analyse depuis le frontend
   - Vérifier qu'un message d'erreur s'affiche

## Tests d'intégration

### Test complet du flux

1. **Démarrer le backend**
   ```bash
   cd backend
   source venv/bin/activate
   python main.py
   ```

2. **Démarrer le frontend** (dans un autre terminal)
   ```bash
   cd frontend
   npm run dev
   ```

3. **Tester l'intégration complète**
   - Ouvrir `http://localhost:3000`
   - Vérifier que les informations sur les données se chargent automatiquement
   - Effectuer plusieurs analyses différentes
   - Vérifier que les résultats s'affichent correctement
   - Vérifier que l'interface est réactive et moderne

### Vérification de la communication

1. Ouvrir les outils de développement du navigateur (F12)
2. Aller dans l'onglet "Network" (Réseau)
3. Lancer une analyse
4. Vérifier qu'une requête POST est envoyée à `http://localhost:8000/data/analyze`
5. Vérifier que la réponse contient les données attendues

## Checklist de validation

### Backend
- [ ] Le serveur démarre sans erreur
- [ ] L'endpoint `/health` retourne un statut "healthy"
- [ ] L'endpoint `/data/info` retourne les informations sur les données
- [ ] L'endpoint `/data/analyze` avec `aggregate` fonctionne
- [ ] L'endpoint `/data/analyze` avec `filter` fonctionne
- [ ] L'endpoint `/data/analyze` avec `statistics` fonctionne
- [ ] L'endpoint `/data/analyze` avec `correlation` fonctionne
- [ ] Les erreurs sont gérées correctement (colonnes inexistantes, etc.)
- [ ] Le fichier `sample_data.csv` est créé automatiquement

### Frontend
- [ ] L'application se charge sans erreur
- [ ] Les informations sur les données s'affichent au chargement
- [ ] Le formulaire permet de sélectionner une opération
- [ ] Le formulaire permet de sélectionner une colonne
- [ ] Les champs de filtrage s'affichent conditionnellement
- [ ] Le bouton "Lancer l'analyse" déclenche une requête
- [ ] Les résultats s'affichent correctement selon le type d'opération
- [ ] Les erreurs s'affichent de manière claire
- [ ] L'interface est responsive et moderne
- [ ] Le bouton "Réinitialiser" fonctionne

### Intégration
- [ ] Le frontend communique avec le backend
- [ ] Les requêtes CORS fonctionnent
- [ ] Les données sont correctement formatées
- [ ] Les résultats sont affichés de manière lisible
- [ ] Les erreurs réseau sont gérées

## Résolution de problèmes

### Backend ne démarre pas
- Vérifier que Python 3.8+ est installé : `python3 --version`
- Vérifier que toutes les dépendances sont installées : `pip list`
- Vérifier que le port 8000 n'est pas utilisé : `lsof -i :8000`

### Frontend ne démarre pas
- Vérifier que Node.js est installé : `node --version`
- Vérifier que npm est installé : `npm --version`
- Supprimer `node_modules` et réinstaller : `rm -rf node_modules && npm install`

### Frontend ne communique pas avec le backend
- Vérifier que le backend est démarré
- Vérifier l'URL dans `frontend/src/App.jsx` (devrait être `http://localhost:8000`)
- Vérifier les logs du backend pour les erreurs CORS
- Vérifier la console du navigateur (F12) pour les erreurs

### Les données ne s'affichent pas
- Vérifier que le fichier `backend/sample_data.csv` existe
- Vérifier les logs du backend
- Vérifier la structure des données dans le fichier CSV

