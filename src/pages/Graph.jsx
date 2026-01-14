import React from 'react'
import './Graph.css'

// Icons
const Icons = {
  Database: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <ellipse cx="12" cy="5" rx="9" ry="3"/>
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
    </svg>
  ),
  ExternalLink: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
      <polyline points="15,3 21,3 21,9"/>
      <line x1="10" y1="14" x2="21" y2="3"/>
    </svg>
  ),
  Refresh: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="23,4 23,10 17,10"/>
      <polyline points="1,20 1,14 7,14"/>
      <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
    </svg>
  ),
  Share: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="18" cy="5" r="3"/>
      <circle cx="6" cy="12" r="3"/>
      <circle cx="18" cy="19" r="3"/>
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
    </svg>
  )
}

const Graph = () => {
  const openInNewTab = () => {
    window.open('http://localhost:7474', '_blank')
  }

  return (
    <div className="graph-container">
      <h1>Visualisation du Graphe Neo4j</h1>
      
      <div className="graph-content">
        {/* Info Panel */}
        <div className="graph-info">
          <h2>
            <Icons.Database />
            Accès au graphe Neo4j
          </h2>
          <p>
            Explorez les relations entre utilisateurs, rôles, permissions et ressources
            dans votre base de données Neo4j.
          </p>
          <ul>
            <li>
              Ouvrir Neo4j Browser à l'adresse : <code>http://localhost:7474</code>
            </li>
            <li>
              Exécuter des requêtes Cypher pour explorer les relations
            </li>
            <li>
              Visualiser les tentatives d'accès et les patterns suspects
            </li>
          </ul>

          <div className="cypher-examples">
            <h3>Exemples de requêtes Cypher</h3>
            
            <div className="cypher-query">
              <code>
{`MATCH (u:User)-[:HAS_ROLE]->(r:Role)
      -[:GRANTS]->(p:Permission)
      -[:ACCESS_TO]->(res:Resource)
RETURN u, r, p, res`}
              </code>
            </div>
            
            <div className="cypher-query">
              <code>
{`MATCH (u:User)-[:TRIED_TO_ACCESS]->
      (a:AccessAttempt)-[:TARGET]->(res:Resource)
RETURN u, a, res`}
              </code>
            </div>
            
            <div className="cypher-query">
              <code>
{`MATCH (u:User)-[:CONNECTS_FROM]->(ip:IP)
WHERE ip.isSuspicious = true
RETURN u, ip`}
              </code>
            </div>
          </div>
        </div>

        {/* Iframe Container */}
        <div className="graph-iframe-container">
          <div className="iframe-header">
            <h3>
              <Icons.Share />
              Neo4j Browser
            </h3>
            <div className="iframe-actions">
              <span className="connection-status">
                Connecté
              </span>
              <button className="iframe-btn" onClick={openInNewTab}>
                <Icons.ExternalLink />
                Ouvrir
              </button>
              <button className="iframe-btn" onClick={() => window.location.reload()}>
                <Icons.Refresh />
                Rafraîchir
              </button>
            </div>
          </div>
          
          <iframe
            src="http://localhost:7474"
            title="Neo4j Browser"
            className="graph-iframe"
          />
          
          <p className="iframe-note">
            Si l'iframe ne s'affiche pas, {' '}
            <a href="http://localhost:7474" target="_blank" rel="noopener noreferrer">
              ouvrez Neo4j Browser dans un nouvel onglet
            </a>.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Graph
