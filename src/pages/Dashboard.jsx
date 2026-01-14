import React from 'react'
import './Dashboard.css'

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <h1>Dashboard</h1>
      <div className="dashboard-content">
        <div className="dashboard-card">
          <h2>Bienvenue sur votre tableau de bord</h2>
          <p>
            Cette page est une ressource protégée. Votre accès a été vérifié
            automatiquement lors de la navigation.
          </p>
        </div>

        <div className="dashboard-card">
          <h3>Informations</h3>
          <p>
            Cette page est accessible à tous les utilisateurs connectés ayant
            les permissions appropriées.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

