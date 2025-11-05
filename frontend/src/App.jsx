import React, { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

const API_BASE_URL = 'http://localhost:8000'

function App() {
  const [operation, setOperation] = useState('aggregate')
  const [column, setColumn] = useState('')
  const [value, setValue] = useState('')
  const [minValue, setMinValue] = useState('')
  const [maxValue, setMaxValue] = useState('')
  const [columns, setColumns] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [result, setResult] = useState(null)
  const [dataInfo, setDataInfo] = useState(null)

  // Charger les informations sur les données au démarrage
  useEffect(() => {
    loadDataInfo()
  }, [])

  const loadDataInfo = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/data/info`)
      setDataInfo(response.data)
      setColumns(response.data.columns || [])
    } catch (err) {
      console.error('Erreur lors du chargement des informations:', err)
    }
  }

  const handleAnalyze = async () => {
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const requestData = {
        operation: operation
      }

      // Ajouter les paramètres selon l'opération
      if (column) {
        requestData.column = column
      }

      if (operation === 'filter') {
        if (minValue) requestData.min_value = parseFloat(minValue)
        if (maxValue) requestData.max_value = parseFloat(maxValue)
        if (value) requestData.value = parseFloat(value)
      }

      const response = await axios.post(`${API_BASE_URL}/data/analyze`, requestData)
      
      setResult(response.data)
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Une erreur est survenue')
      console.error('Erreur:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setOperation('aggregate')
    setColumn('')
    setValue('')
    setMinValue('')
    setMaxValue('')
    setResult(null)
    setError(null)
  }

  const renderResult = () => {
    if (!result) return null

    const { data, statistics, message } = result

    return (
      <div className="results">
        <h2>Résultats de l'analyse</h2>
        {message && (
          <div className="success-message">{message}</div>
        )}
        
        {statistics && (
          <div>
            <h3>Statistiques détaillées</h3>
            <div className="stats-grid">
              {Object.entries(statistics).map(([col, stats]) => (
                <div key={col} className="stat-card">
                  <h3>{col}</h3>
                  <div className="value">{stats.mean.toFixed(2)}</div>
                  <div style={{ fontSize: '0.8rem', marginTop: '5px' }}>
                    Moyenne
                  </div>
                </div>
              ))}
            </div>
            <div className="data-display">
              <pre>{JSON.stringify(statistics, null, 2)}</pre>
            </div>
          </div>
        )}

        {data && (
          <div>
            {data.correlation_matrix && (
              <div>
                <h3>Matrice de corrélation</h3>
                <div className="table-container">
                  <table>
                    <thead>
                      <tr>
                        <th>Colonnes</th>
                        {data.columns.map(col => (
                          <th key={col}>{col}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {data.columns.map(row => (
                        <tr key={row}>
                          <td><strong>{row}</strong></td>
                          {data.columns.map(col => (
                            <td key={col}>
                              {data.correlation_matrix[row]?.[col]?.toFixed(3) || '-'}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {data.summary && (
              <div>
                <h3>Résumé statistique</h3>
                <div className="table-container">
                  <table>
                    <thead>
                      <tr>
                        <th>Statistique</th>
                        {Object.keys(data.summary).map(col => (
                          <th key={col}>{col}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {Object.keys(data.summary[Object.keys(data.summary)[0]] || {}).map(stat => (
                        <tr key={stat}>
                          <td><strong>{stat}</strong></td>
                          {Object.keys(data.summary).map(col => (
                            <td key={col}>
                              {typeof data.summary[col][stat] === 'number'
                                ? data.summary[col][stat].toFixed(2)
                                : data.summary[col][stat]}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {data.data && Array.isArray(data.data) && (
              <div>
                <h3>Données filtrées ({data.filtered_rows || data.data.length} lignes)</h3>
                <div className="table-container">
                  <table>
                    <thead>
                      <tr>
                        {Object.keys(data.data[0] || {}).map(key => (
                          <th key={key}>{key}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {data.data.slice(0, 20).map((row, idx) => (
                        <tr key={idx}>
                          {Object.values(row).map((val, i) => (
                            <td key={i}>{String(val)}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {(data.sum || data.mean !== undefined) && (
              <div>
                <h3>Résultats de l'agrégation - {data.column}</h3>
                <div className="stats-grid">
                  {data.sum !== undefined && (
                    <div className="stat-card">
                      <h3>Somme</h3>
                      <div className="value">{data.sum.toFixed(2)}</div>
                    </div>
                  )}
                  {data.mean !== undefined && (
                    <div className="stat-card">
                      <h3>Moyenne</h3>
                      <div className="value">{data.mean.toFixed(2)}</div>
                    </div>
                  )}
                  {data.median !== undefined && (
                    <div className="stat-card">
                      <h3>Médiane</h3>
                      <div className="value">{data.median.toFixed(2)}</div>
                    </div>
                  )}
                  {data.std !== undefined && (
                    <div className="stat-card">
                      <h3>Écart-type</h3>
                      <div className="value">{data.std.toFixed(2)}</div>
                    </div>
                  )}
                  {data.min !== undefined && (
                    <div className="stat-card">
                      <h3>Minimum</h3>
                      <div className="value">{data.min.toFixed(2)}</div>
                    </div>
                  )}
                  {data.max !== undefined && (
                    <div className="stat-card">
                      <h3>Maximum</h3>
                      <div className="value">{data.max.toFixed(2)}</div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {data.value_counts && (
              <div>
                <h3>Comptage des valeurs - {data.column}</h3>
                <div className="table-container">
                  <table>
                    <thead>
                      <tr>
                        <th>Valeur</th>
                        <th>Nombre</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.entries(data.value_counts).map(([val, count]) => (
                        <tr key={val}>
                          <td>{val}</td>
                          <td>{count}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {!data.correlation_matrix && !data.summary && !data.data && 
             data.sum === undefined && !data.value_counts && (
              <div className="data-display">
                <pre>{JSON.stringify(data, null, 2)}</pre>
              </div>
            )}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="app">
      <div className="header">
        <h1>📊 Analyse de Données</h1>
        <p>Interface d'analyse interactive avec Pandas et NumPy</p>
      </div>

      {dataInfo && (
        <div className="card" style={{ marginBottom: '20px' }}>
          <h2>Informations sur les données</h2>
          <p><strong>Lignes:</strong> {dataInfo.shape[0]} | <strong>Colonnes:</strong> {dataInfo.shape[1]}</p>
          <p><strong>Colonnes disponibles:</strong> {dataInfo.columns.join(', ')}</p>
        </div>
      )}

      <div className="container">
        <div className="card">
          <h2>Paramètres d'analyse</h2>
          
          <div className="form-group">
            <label htmlFor="operation">Type d'opération</label>
            <select
              id="operation"
              value={operation}
              onChange={(e) => setOperation(e.target.value)}
            >
              <option value="aggregate">Agrégation</option>
              <option value="filter">Filtrage</option>
              <option value="statistics">Statistiques complètes</option>
              <option value="correlation">Corrélation</option>
            </select>
          </div>

          {(operation === 'aggregate' || operation === 'filter') && (
            <div className="form-group">
              <label htmlFor="column">Colonne (optionnel)</label>
              <select
                id="column"
                value={column}
                onChange={(e) => setColumn(e.target.value)}
              >
                <option value="">Toutes les colonnes</option>
                {columns.map(col => (
                  <option key={col} value={col}>{col}</option>
                ))}
              </select>
            </div>
          )}

          {operation === 'filter' && (
            <>
              <div className="form-group">
                <label htmlFor="minValue">Valeur minimum</label>
                <input
                  id="minValue"
                  type="number"
                  value={minValue}
                  onChange={(e) => setMinValue(e.target.value)}
                  placeholder="Ex: 0"
                />
              </div>

              <div className="form-group">
                <label htmlFor="maxValue">Valeur maximum</label>
                <input
                  id="maxValue"
                  type="number"
                  value={maxValue}
                  onChange={(e) => setMaxValue(e.target.value)}
                  placeholder="Ex: 100"
                />
              </div>

              <div className="form-group">
                <label htmlFor="value">Valeur exacte</label>
                <input
                  id="value"
                  type="number"
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  placeholder="Ex: 50"
                />
              </div>
            </>
          )}

          <div className="button-group">
            <button
              className="btn btn-primary"
              onClick={handleAnalyze}
              disabled={loading}
            >
              {loading ? 'Analyse en cours...' : 'Lancer l\'analyse'}
            </button>
            <button
              className="btn btn-secondary"
              onClick={handleReset}
              disabled={loading}
            >
              Réinitialiser
            </button>
          </div>
        </div>

        <div className="card">
          <h2>Aide</h2>
          <div style={{ lineHeight: '1.8' }}>
            <p><strong>Agrégation:</strong> Calcule des statistiques (somme, moyenne, médiane, etc.) sur une colonne ou toutes les colonnes numériques.</p>
            
            <p><strong>Filtrage:</strong> Filtre les données selon des critères (min, max, ou valeur exacte).</p>
            
            <p><strong>Statistiques complètes:</strong> Affiche des statistiques détaillées (moyenne, médiane, écart-type, variance, asymétrie, etc.) pour toutes les colonnes numériques.</p>
            
            <p><strong>Corrélation:</strong> Calcule et affiche la matrice de corrélation entre toutes les colonnes numériques.</p>
          </div>
        </div>
      </div>

      {error && (
        <div className="results">
          <div className="error">
            <strong>Erreur:</strong> {error}
          </div>
        </div>
      )}

      {loading && (
        <div className="results">
          <div className="loading">⏳ Analyse en cours...</div>
        </div>
      )}

      {result && renderResult()}
    </div>
  )
}

export default App

