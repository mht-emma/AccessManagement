import React, { useState, useEffect } from 'react'
import api from '../services/api'
import StatusBadge from '../components/StatusBadge'
import './AdminPages.css'

const AccessAttempts = () => {
  const [attempts, setAttempts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filters, setFilters] = useState({
    status: '',
    userId: '',
    resource: ''
  })

  useEffect(() => {
    fetchAttempts()
  }, [filters])

  const fetchAttempts = async () => {
    try {
      setError('')
      const params = new URLSearchParams()
      if (filters.status) params.append('status', filters.status)
      if (filters.userId) params.append('userId', filters.userId)
      if (filters.resource) params.append('resource', filters.resource)

      const response = await api.get(`/access-attempts?${params.toString()}`)
      setAttempts(response.data)
    } catch (error) {
      const errorMessage = error.userMessage || 
                          error.response?.data?.message || 
                          'Erreur lors du chargement des tentatives d\'accès'
      setError(errorMessage)
      console.error('Erreur lors du chargement des tentatives d\'accès:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    return new Date(dateString).toLocaleString('fr-FR')
  }

  if (loading) return <div className="admin-page">Chargement...</div>

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>Tentatives d'Accès</h1>
        <button className="btn-primary" onClick={fetchAttempts}>
          Actualiser
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="filters-section">
        <h3>Filtres</h3>
        <div className="filters-grid">
          <div className="form-group">
            <label>Statut</label>
            <select
              value={filters.status}
              onChange={(e) =>
                setFilters({ ...filters, status: e.target.value })
              }
            >
              <option value="">Tous</option>
              <option value="AUTHORIZED">Autorisé</option>
              <option value="REFUSED">Refusé</option>
              <option value="SUSPICIOUS">Suspect</option>
            </select>
          </div>
          <div className="form-group">
            <label>Ressource</label>
            <input
              type="text"
              value={filters.resource}
              onChange={(e) =>
                setFilters({ ...filters, resource: e.target.value })
              }
              placeholder="ex: /dashboard"
            />
          </div>
        </div>
      </div>

      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Utilisateur</th>
              <th>Ressource</th>
              <th>Adresse IP</th>
              <th>Statut</th>
              <th>Raison</th>
              <th>Date/Heure</th>
            </tr>
          </thead>
          <tbody>
            {attempts.length === 0 ? (
              <tr>
                <td colSpan="7" style={{ textAlign: 'center', padding: '2rem' }}>
                  Aucune tentative d'accès enregistrée
                </td>
              </tr>
            ) : (
              attempts.map((attempt) => (
                <tr key={attempt.id}>
                  <td>{attempt.id}</td>
                  <td>{attempt.user?.username || 'N/A'}</td>
                  <td>{attempt.resource?.path || attempt.resource || 'N/A'}</td>
                  <td>{attempt.ip?.address || 'N/A'}</td>
                  <td>
                    <StatusBadge status={attempt.status} />
                  </td>
                  <td>{attempt.reason || 'N/A'}</td>
                  <td>{formatDate(attempt.timestamp)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AccessAttempts

