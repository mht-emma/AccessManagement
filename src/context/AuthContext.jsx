import React, { createContext, useContext, useState, useEffect } from 'react'
import api from '../services/api'

const AuthContext = createContext(null)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Récupérer la session depuis localStorage au chargement
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (e) {
        console.error('Erreur lors de la récupération de la session:', e)
        localStorage.removeItem('user')
      }
    }
    setLoading(false)
  }, [])

  const login = async (username, password = null) => {
    try {
      // Appeler l'endpoint de login du backend
      // Actuellement: username uniquement (projet pédagogique)
      // Demain: ajout du password
      const loginData = password 
        ? { username, password }
        : { username }
      
      const response = await api.post('/auth/login', loginData)
      
      // Le backend retourne les données utilisateur dans response.data
      const userData = response.data
      
      // Stocker localement pour l'affichage (mais la vraie session est dans les cookies)
      setUser(userData)
      localStorage.setItem('user', JSON.stringify(userData))
      return { success: true }
    } catch (error) {
      console.error('Erreur lors de la connexion:', error)
      // Utiliser le message d'erreur de l'intercepteur Axios si disponible
      const errorMessage = error.userMessage || 
                          error.response?.data?.message || 
                          error.response?.data?.error || 
                          'Erreur lors de la connexion'
      return { success: false, error: errorMessage }
    }
  }

  const logout = async () => {
    try {
      // Appeler l'endpoint de logout du backend pour détruire la session
      await api.post('/auth/logout')
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error)
    } finally {
      // Nettoyer côté frontend
      setUser(null)
      localStorage.removeItem('user')
    }
  }

  const value = {
    user,
    login,
    logout,
    loading,
    isAuthenticated: !!user,
    isAdmin: user?.role?.name === 'ADMIN'
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

