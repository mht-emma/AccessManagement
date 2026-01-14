import React, { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'
import StatusBadge from './StatusBadge'

const ProtectedRoute = ({ children, requiredRole = null }) => {
  const { user, isAuthenticated, isAdmin } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [accessStatus, setAccessStatus] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkAccess = async () => {
      if (!isAuthenticated) {
        navigate('/login', { state: { from: location.pathname } })
        return
      }

      // Vérifier le rôle requis si spécifié (vérification côté frontend rapide)
      if (requiredRole && !isAdmin) {
        navigate('/forbidden', { state: { reason: 'Accès réservé aux administrateurs' } })
        setLoading(false)
        return
      }

      try {
        // Le backend utilise un middleware accessControl qui vérifie automatiquement
        // On peut utiliser l'endpoint de vérification explicite pour avoir le statut détaillé
        // Si l'endpoint n'existe pas, le middleware backend gérera l'accès lors des appels API
        const resource = location.pathname === '/' ? '/home' : location.pathname
        const pathToCheck = resource.replace(/^\//, '') // Enlever le / initial
        
        // Essayer d'appeler l'endpoint de vérification si disponible
        // Si l'endpoint n'existe pas (404), on continue quand même
        // Le middleware backend vérifiera lors des vrais appels API
        try {
          const response = await api.get(`/check-access/${pathToCheck}`)
          const decision = response.data || { status: 'AUTHORIZED' }
          const { status, reason } = decision
          
          setAccessStatus({ status, reason })

          if (status === 'REFUSED') {
            navigate('/forbidden', { state: { reason: reason || 'Accès refusé' } })
            setLoading(false)
            return
          }
        } catch (checkError) {
          // Si l'endpoint /check-access n'existe pas (404), ce n'est pas grave
          // Le middleware backend gérera l'accès lors des appels API réels
          if (checkError.response?.status !== 404) {
            // Autre erreur (403, 401, etc.) = accès refusé
            if (checkError.isForbidden || checkError.response?.status === 403 || checkError.response?.status === 401) {
              navigate('/forbidden', { 
                state: { reason: checkError.userMessage || 'Accès refusé' } 
              })
              setLoading(false)
              return
            }
            // Erreur réseau ou autre - on continue quand même, le middleware backend gérera
            console.warn('Erreur lors de la vérification d\'accès (non bloquante):', checkError)
          }
        }
      } catch (error) {
        console.error('Erreur lors de la vérification d\'accès:', error)
        // Erreur critique - on refuse par sécurité
        if (error.isForbidden || error.response?.status === 403 || error.response?.status === 401) {
          navigate('/forbidden', { 
            state: { reason: error.userMessage || 'Accès refusé' } 
          })
        } else {
          // Erreur réseau - on continue quand même, le middleware backend gérera
          console.warn('Erreur réseau lors de la vérification (non bloquante):', error)
        }
      } finally {
        setLoading(false)
      }
    }

    checkAccess()
  }, [location.pathname, isAuthenticated, user, isAdmin, requiredRole, navigate])

  if (loading) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <p>Vérification de l'accès...</p>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <>
      {accessStatus && accessStatus.status === 'SUSPICIOUS' && (
        <div style={{
          backgroundColor: '#fff3cd',
          border: '1px solid #ffc107',
          padding: '1rem',
          margin: '1rem',
          borderRadius: '4px',
          display: 'flex',
          alignItems: 'center',
          gap: '1rem'
        }}>
          <StatusBadge status="SUSPICIOUS" />
          <span>
            <strong>Accès suspect détecté:</strong> {accessStatus.reason || 'Tentative d\'accès inhabituelle'}
          </span>
        </div>
      )}
      {children}
    </>
  )
}

export default ProtectedRoute

