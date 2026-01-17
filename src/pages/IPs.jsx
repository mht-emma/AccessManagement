import React, { useState, useEffect } from 'react'
import api from '../services/api'
import './AdminPages.css'

const IPs = () => {
  const [ips, setIPs] = useState([])
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({ address: '', userId: '', isSuspicious: false })
  const [showForm, setShowForm] = useState(false)
  const [editingIP, setEditingIP] = useState(null)

  useEffect(() => {
    fetchIPs()
    fetchUsers()
  }, [])

  const fetchIPs = async () => {
    try {
      setError('')
      const response = await api.get('/ips')
      // S'assurer que response.data est un tableau
      const ipsData = Array.isArray(response.data) ? response.data : []
      setIPs(ipsData)
    } catch (error) {
      const errorMessage = error.userMessage || 
                          error.response?.data?.message || 
                          'Erreur lors du chargement des adresses IP'
      setError(errorMessage)
      console.error('Erreur lors du chargement des adresses IP:', error)
      // S'assurer que ips est un tableau même en cas d'erreur
      setIPs([])
    } finally {
      setLoading(false)
    }
  }

  const fetchUsers = async () => {
    try {
      const response = await api.get('/users')
      setUsers(response.data)
    } catch (error) {
      console.error('Erreur lors du chargement des utilisateurs:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      setError('')
      if (editingIP) {
        await api.put(`/ips/${editingIP.id}`, formData)
      } else {
        await api.post('/ips', formData)
      }
      setShowForm(false)
      setEditingIP(null)
      setFormData({ address: '', userId: '', isSuspicious: false })
      fetchIPs()
    } catch (error) {
      const errorMessage = error.userMessage || 
                          error.response?.data?.message || 
                          'Erreur lors de la sauvegarde'
      setError(errorMessage)
      console.error('Erreur lors de la sauvegarde:', error)
    }
  }

  const handleEdit = (ip) => {
    setEditingIP(ip)
    setFormData({
      address: ip.address,
      userId: ip.user?.id || '',
      isSuspicious: ip.isSuspicious || false
    })
    setShowForm(true)
  }

  const handleDelete = async (ipId) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette adresse IP ?')) {
      return
    }
    try {
      setError('')
      await api.delete(`/ips/${ipId}`)
      fetchIPs()
    } catch (error) {
      const errorMessage = error.userMessage || 
                          error.response?.data?.message || 
                          'Erreur lors de la suppression'
      setError(errorMessage)
      console.error('Erreur lors de la suppression:', error)
    }
  }

  if (loading) return <div className="admin-page">Chargement...</div>

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>Gestion des Adresses IP</h1>
        <button
          className="btn-primary"
          onClick={() => {
            setShowForm(!showForm)
            setEditingIP(null)
            setFormData({ address: '', userId: '', isSuspicious: false })
          }}
        >
          {showForm ? 'Annuler' : '+ Nouvelle adresse IP'}
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {showForm && (
        <div className="admin-form">
          <h2>{editingIP ? 'Modifier' : 'Créer'} une adresse IP</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Adresse IP</label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
                placeholder="ex: 192.168.1.1"
                required
              />
            </div>
            <div className="form-group">
              <label>Utilisateur associé</label>
              <select
                value={formData.userId}
                onChange={(e) =>
                  setFormData({ ...formData, userId: e.target.value })
                }
              >
                <option value="">-- Aucun utilisateur --</option>
                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.username}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={formData.isSuspicious}
                  onChange={(e) =>
                    setFormData({ ...formData, isSuspicious: e.target.checked })
                  }
                />
                IP suspecte
              </label>
            </div>
            <button type="submit" className="btn-primary">
              {editingIP ? 'Modifier' : 'Créer'}
            </button>
          </form>
        </div>
      )}

      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Adresse IP</th>
              <th>Utilisateur</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {ips.map((ip) => (
              <tr key={ip.id}>
                <td>{ip.id}</td>
                <td>{ip.address}</td>
                <td>{ip.user?.username || 'N/A'}</td>
                <td>
                  {ip.isSuspicious ? (
                    <span className="suspicious-badge">SUSPECTE</span>
                  ) : (
                    <span className="normal-badge">NORMALE</span>
                  )}
                </td>
                <td>
                  <button
                    className="btn-edit"
                    onClick={() => handleEdit(ip)}
                  >
                    Modifier
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(ip.id)}
                  >
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default IPs

