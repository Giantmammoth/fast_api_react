from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pandas as pd
import numpy as np
from typing import List, Optional
import os

app = FastAPI(title="Data Analysis Service", version="1.0.0")

# Configuration CORS pour permettre les requêtes depuis React
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Modèles Pydantic pour les requêtes
class AnalysisRequest(BaseModel):
    operation: str  # "aggregate", "filter", "statistics", "correlation"
    column: Optional[str] = None
    value: Optional[float] = None
    min_value: Optional[float] = None
    max_value: Optional[float] = None

class AnalysisResponse(BaseModel):
    success: bool
    message: str
    data: Optional[dict] = None
    statistics: Optional[dict] = None

# Charger les données au démarrage
DATA_FILE = "sample_data.csv"
df = None

def load_data():
    """Charge les données depuis le fichier CSV"""
    global df
    if os.path.exists(DATA_FILE):
        df = pd.read_csv(DATA_FILE)
        print(f"Données chargées: {len(df)} lignes, {len(df.columns)} colonnes")
    else:
        # Créer des données d'exemple si le fichier n'existe pas
        np.random.seed(42)
        df = pd.DataFrame({
            'id': range(1, 101),
            'age': np.random.randint(18, 65, 100),
            'salaire': np.random.normal(50000, 15000, 100),
            'experience': np.random.randint(0, 20, 100),
            'departement': np.random.choice(['IT', 'Marketing', 'Ventes', 'RH', 'Finance'], 100),
            'performance': np.random.normal(75, 15, 100)
        })
        df.to_csv(DATA_FILE, index=False)
        print(f"Fichier de données créé: {DATA_FILE}")

@app.on_event("startup")
async def startup_event():
    load_data()

@app.get("/")
async def root():
    return {
        "message": "Service d'analyse de données",
        "endpoints": {
            "/health": "Vérifier l'état du service",
            "/data/info": "Obtenir des informations sur les données",
            "/data/analyze": "POST - Effectuer une analyse"
        }
    }

@app.get("/health")
async def health():
    """Vérifie l'état du service"""
    return {
        "status": "healthy",
        "data_loaded": df is not None,
        "rows": len(df) if df is not None else 0
    }

@app.get("/data/info")
async def get_data_info():
    """Retourne des informations générales sur les données"""
    if df is None:
        raise HTTPException(status_code=500, detail="Données non chargées")
    
    return {
        "shape": df.shape,
        "columns": df.columns.tolist(),
        "dtypes": df.dtypes.astype(str).to_dict(),
        "sample": df.head(5).to_dict(orient="records"),
        "missing_values": df.isnull().sum().to_dict()
    }

@app.post("/data/analyze", response_model=AnalysisResponse)
async def analyze_data(request: AnalysisRequest):
    """Effectue une analyse des données selon les paramètres fournis"""
    global df
    
    if df is None:
        raise HTTPException(status_code=500, detail="Données non chargées")
    
    try:
        result = {}
        statistics = {}
        
        if request.operation == "aggregate":
            # Agrégation par colonne
            if request.column and request.column in df.columns:
                if df[request.column].dtype in ['int64', 'float64']:
                    result = {
                        "column": request.column,
                        "sum": float(df[request.column].sum()),
                        "mean": float(df[request.column].mean()),
                        "median": float(df[request.column].median()),
                        "std": float(df[request.column].std()),
                        "min": float(df[request.column].min()),
                        "max": float(df[request.column].max())
                    }
                else:
                    result = {
                        "column": request.column,
                        "value_counts": df[request.column].value_counts().to_dict()
                    }
            else:
                # Statistiques générales
                numeric_cols = df.select_dtypes(include=[np.number]).columns
                result = {
                    "numeric_columns": numeric_cols.tolist(),
                    "summary": df[numeric_cols].describe().to_dict()
                }
        
        elif request.operation == "filter":
            # Filtrage des données
            filtered_df = df.copy()
            
            if request.column and request.column in df.columns:
                if request.min_value is not None:
                    filtered_df = filtered_df[filtered_df[request.column] >= request.min_value]
                if request.max_value is not None:
                    filtered_df = filtered_df[filtered_df[request.column] <= request.max_value]
                if request.value is not None:
                    if df[request.column].dtype in ['int64', 'float64']:
                        filtered_df = filtered_df[
                            np.abs(filtered_df[request.column] - request.value) < 0.01
                        ]
                    else:
                        filtered_df = filtered_df[filtered_df[request.column] == str(request.value)]
            
            result = {
                "filtered_rows": len(filtered_df),
                "original_rows": len(df),
                "data": filtered_df.head(20).to_dict(orient="records")
            }
        
        elif request.operation == "statistics":
            # Statistiques complètes
            numeric_cols = df.select_dtypes(include=[np.number]).columns
            statistics = {}
            
            for col in numeric_cols:
                statistics[col] = {
                    "mean": float(df[col].mean()),
                    "median": float(df[col].median()),
                    "std": float(df[col].std()),
                    "variance": float(df[col].var()),
                    "skewness": float(df[col].skew()),
                    "kurtosis": float(df[col].kurtosis()),
                    "quantiles": {
                        "25%": float(df[col].quantile(0.25)),
                        "50%": float(df[col].quantile(0.50)),
                        "75%": float(df[col].quantile(0.75))
                    }
                }
            
            result = {
                "numeric_columns": numeric_cols.tolist(),
                "total_rows": len(df)
            }
        
        elif request.operation == "correlation":
            # Matrice de corrélation
            numeric_cols = df.select_dtypes(include=[np.number]).columns
            if len(numeric_cols) > 1:
                corr_matrix = df[numeric_cols].corr()
                result = {
                    "correlation_matrix": corr_matrix.to_dict(),
                    "columns": numeric_cols.tolist()
                }
            else:
                result = {"message": "Pas assez de colonnes numériques pour la corrélation"}
        
        else:
            raise HTTPException(
                status_code=400, 
                detail=f"Opération non supportée: {request.operation}"
            )
        
        return AnalysisResponse(
            success=True,
            message=f"Analyse '{request.operation}' effectuée avec succès",
            data=result,
            statistics=statistics if statistics else None
        )
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Erreur lors de l'analyse: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

