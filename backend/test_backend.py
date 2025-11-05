#!/usr/bin/env python3
"""
Script de test pour le backend
"""
import requests
import json

BASE_URL = "http://localhost:8000"

def test_health():
    """Test de l'endpoint /health"""
    print("🔍 Test de /health...")
    try:
        response = requests.get(f"{BASE_URL}/health")
        print(f"   Status: {response.status_code}")
        print(f"   Réponse: {json.dumps(response.json(), indent=2)}")
        return response.status_code == 200
    except Exception as e:
        print(f"   ❌ Erreur: {e}")
        return False

def test_data_info():
    """Test de l'endpoint /data/info"""
    print("\n🔍 Test de /data/info...")
    try:
        response = requests.get(f"{BASE_URL}/data/info")
        print(f"   Status: {response.status_code}")
        data = response.json()
        print(f"   Shape: {data.get('shape')}")
        print(f"   Colonnes: {data.get('columns')}")
        return response.status_code == 200
    except Exception as e:
        print(f"   ❌ Erreur: {e}")
        return False

def test_analyze_aggregate():
    """Test de l'analyse d'agrégation"""
    print("\n🔍 Test de /data/analyze (aggregate)...")
    try:
        payload = {
            "operation": "aggregate",
            "column": "salaire"
        }
        response = requests.post(
            f"{BASE_URL}/data/analyze",
            json=payload
        )
        print(f"   Status: {response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print(f"   Succès: {data.get('success')}")
            print(f"   Message: {data.get('message')}")
            if data.get('data'):
                print(f"   Moyenne: {data['data'].get('mean', 'N/A')}")
        return response.status_code == 200
    except Exception as e:
        print(f"   ❌ Erreur: {e}")
        return False

def test_analyze_statistics():
    """Test de l'analyse statistique"""
    print("\n🔍 Test de /data/analyze (statistics)...")
    try:
        payload = {
            "operation": "statistics"
        }
        response = requests.post(
            f"{BASE_URL}/data/analyze",
            json=payload
        )
        print(f"   Status: {response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print(f"   Succès: {data.get('success')}")
            print(f"   Colonnes analysées: {len(data.get('data', {}).get('numeric_columns', []))}")
        return response.status_code == 200
    except Exception as e:
        print(f"   ❌ Erreur: {e}")
        return False

def test_analyze_correlation():
    """Test de l'analyse de corrélation"""
    print("\n🔍 Test de /data/analyze (correlation)...")
    try:
        payload = {
            "operation": "correlation"
        }
        response = requests.post(
            f"{BASE_URL}/data/analyze",
            json=payload
        )
        print(f"   Status: {response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print(f"   Succès: {data.get('success')}")
            if data.get('data', {}).get('columns'):
                print(f"   Colonnes: {data['data']['columns']}")
        return response.status_code == 200
    except Exception as e:
        print(f"   ❌ Erreur: {e}")
        return False

def main():
    """Fonction principale de test"""
    print("=" * 50)
    print("🧪 TESTS DU BACKEND")
    print("=" * 50)
    
    results = []
    results.append(("Health Check", test_health()))
    results.append(("Data Info", test_data_info()))
    results.append(("Analyze Aggregate", test_analyze_aggregate()))
    results.append(("Analyze Statistics", test_analyze_statistics()))
    results.append(("Analyze Correlation", test_analyze_correlation()))
    
    print("\n" + "=" * 50)
    print("📊 RÉSUMÉ DES TESTS")
    print("=" * 50)
    
    passed = sum(1 for _, result in results if result)
    total = len(results)
    
    for name, result in results:
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"   {status} - {name}")
    
    print(f"\n   Résultat: {passed}/{total} tests réussis")
    
    if passed == total:
        print("\n   🎉 Tous les tests sont passés !")
    else:
        print("\n   ⚠️  Certains tests ont échoué")
        print("   Assurez-vous que le serveur backend est démarré sur http://localhost:8000")

if __name__ == "__main__":
    main()

