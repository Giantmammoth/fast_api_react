#!/bin/bash

# Script de démarrage pour les deux applications
# Usage: ./start.sh [backend|frontend|all]

echo "🚀 Script de démarrage de l'application d'analyse de données"
echo ""

case "$1" in
  backend)
    echo "📊 Démarrage du backend..."
    cd backend
    if [ ! -d "venv" ]; then
      echo "   Création de l'environnement virtuel..."
      python3 -m venv venv
    fi
    source venv/bin/activate
    pip install -q -r requirements.txt
    echo "   Démarrage du serveur sur http://localhost:8000"
    python main.py
    ;;
  frontend)
    echo "⚛️  Démarrage du frontend..."
    cd frontend
    if [ ! -d "node_modules" ]; then
      echo "   Installation des dépendances..."
      npm install
    fi
    echo "   Démarrage du serveur de développement sur http://localhost:3000"
    npm run dev
    ;;
  all|"")
    echo "📦 Démarrage des deux applications..."
    echo ""
    echo "⚠️  Note: Vous devrez ouvrir deux terminaux:"
    echo "   1. Terminal 1: ./start.sh backend"
    echo "   2. Terminal 2: ./start.sh frontend"
    echo ""
    echo "Ou utilisez:"
    echo "   ./start.sh backend    # Pour le backend uniquement"
    echo "   ./start.sh frontend   # Pour le frontend uniquement"
    ;;
  *)
    echo "Usage: ./start.sh [backend|frontend|all]"
    exit 1
    ;;
esac

