import axios from 'axios'
import mockApi from './mockApi'

// Activez le mode mock en définissant USE_MOCK_API=true
// Ou modifiez cette ligne pour basculer entre mock et vrai backend
const USE_MOCK_API = import.meta.env.VITE_USE_MOCK_API === 'true' || false

// URL du backend depuis les variables d'environnement ou par défaut
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api'

let api

if (USE_MOCK_API) {
  // Mode MOCK - pour tester sans backend
  console.log('🔧 Mode MOCK API activé - Le backend n\'est pas utilisé')
  api = mockApi
} else {
  // Mode RÉEL - utilise le vrai backend
  api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
      'Content-Type': 'application/json'
    },
    // IMPORTANT : Axios envoie automatiquement les cookies de session
    // Le backend utilise Express sessions (cookies), pas de headers X-User-Id
    withCredentials: true,
    timeout: 10000 // Timeout de 10 secondes
  })

  // Intercepteur de requête (pour logging en développement)
  api.interceptors.request.use(
    (config) => {
      // Log des requêtes en mode développement
      if (import.meta.env.DEV) {
        console.log(`[API] ${config.method?.toUpperCase()} ${config.url}`)
      }
      return config
    },
    (error) => {
      console.error('[API] Erreur de requête:', error)
      return Promise.reject(error)
    }
  )

  // Intercepteur de réponse pour gérer les erreurs globalement
  api.interceptors.response.use(
    (response) => {
      // Succès - retourner la réponse telle quelle
      return response
    },
    (error) => {
      // Gestion centralisée des erreurs
      const { response } = error

      // Erreur réseau (pas de réponse du serveur)
      if (!response) {
        console.error('[API] Erreur réseau - Le serveur est inaccessible')
        error.userMessage = 'Impossible de contacter le serveur. Vérifiez votre connexion.'
        return Promise.reject(error)
      }

      const { status, data } = response

      // 401 Unauthorized - Session expirée ou non authentifié
      if (status === 401) {
        console.warn('[API] Session expirée ou non authentifié')
        // Nettoyer la session locale
        const user = localStorage.getItem('user')
        if (user) {
          localStorage.removeItem('user')
          // Rediriger vers login seulement si on n'est pas déjà sur la page de login
          if (window.location.pathname !== '/login') {
            window.location.href = '/login?expired=true'
          }
        }
        error.userMessage = data?.message || 'Votre session a expiré. Veuillez vous reconnecter.'
        return Promise.reject(error)
      }

      // 403 Forbidden - Accès refusé
      if (status === 403) {
        console.warn('[API] Accès refusé')
        error.userMessage = data?.message || data?.reason || 'Accès refusé. Vous n\'avez pas les permissions nécessaires.'
        error.isForbidden = true
        return Promise.reject(error)
      }

      // 404 Not Found
      if (status === 404) {
        error.userMessage = data?.message || 'Ressource non trouvée.'
        return Promise.reject(error)
      }

      // 500+ Erreur serveur
      if (status >= 500) {
        console.error('[API] Erreur serveur:', status, data)
        error.userMessage = data?.message || 'Erreur serveur. Veuillez réessayer plus tard.'
        return Promise.reject(error)
      }

      // Autres erreurs (400, 422, etc.)
      error.userMessage = data?.message || data?.error || 'Une erreur est survenue.'
      return Promise.reject(error)
    }
  )

  // Pas besoin d'intercepteur pour X-User-Id
  // Le backend lit automatiquement req.session.userId depuis les cookies
}

export default api

