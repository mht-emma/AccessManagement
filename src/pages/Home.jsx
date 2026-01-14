import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import './Home.css'

// Icons
const Icons = {
  Vulnerability: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
      <line x1="12" y1="9" x2="12" y2="13"/>
      <line x1="12" y1="17" x2="12.01" y2="17"/>
    </svg>
  ),
  Incident: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12,6 12,12 16,14"/>
    </svg>
  ),
  Compliance: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
      <polyline points="22,4 12,14.01 9,11.01"/>
    </svg>
  ),
  Time: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12,6 12,12 16,14"/>
    </svg>
  ),
  TrendUp: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="23,6 13.5,15.5 8.5,10.5 1,18"/>
      <polyline points="17,6 23,6 23,12"/>
    </svg>
  ),
  TrendDown: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="23,18 13.5,8.5 8.5,13.5 1,6"/>
      <polyline points="17,18 23,18 23,12"/>
    </svg>
  ),
  Shield: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
  ),
  Activity: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="22,12 18,12 15,21 9,3 6,12 2,12"/>
    </svg>
  ),
  Globe: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10"/>
      <line x1="2" y1="12" x2="22" y2="12"/>
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
    </svg>
  ),
  ArrowRight: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="5" y1="12" x2="19" y2="12"/>
      <polyline points="12,5 19,12 12,19"/>
    </svg>
  ),
  Check: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="20,6 9,17 4,12"/>
    </svg>
  ),
  AlertCircle: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10"/>
      <line x1="12" y1="8" x2="12" y2="12"/>
      <line x1="12" y1="16" x2="12.01" y2="16"/>
    </svg>
  ),
  FileText: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14,2 14,8 20,8"/>
      <line x1="16" y1="13" x2="8" y2="13"/>
      <line x1="16" y1="17" x2="8" y2="17"/>
      <polyline points="10,9 9,9 8,9"/>
    </svg>
  ),
  Download: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
      <polyline points="7,10 12,15 17,10"/>
      <line x1="12" y1="15" x2="12" y2="3"/>
    </svg>
  ),
  Settings: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="3"/>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
    </svg>
  )
}

// Mini sparkline component
const Sparkline = ({ data, color }) => {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  const width = 80
  const height = 30
  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * width
    const y = height - ((value - min) / range) * height
    return `${x},${y}`
  }).join(' ')

  return (
    <svg width={width} height={height} className="sparkline">
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2"
        points={points}
      />
    </svg>
  )
}

// Threat map locations
const threatLocations = [
  { city: 'Sydney, Australia', count: 72, x: 85, y: 75 },
  { city: 'New York, USA', count: 58, x: 25, y: 35 },
  { city: 'São Paulo, Brazil', count: 21, x: 32, y: 65 },
  { city: 'Singapore', count: 12, x: 75, y: 50 },
  { city: 'Los Angeles, USA', count: 4, x: 15, y: 38 },
  { city: 'Paris, France', count: 8, x: 48, y: 32 },
]

const Home = () => {
  const { user, isAdmin } = useAuth()
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  // Mock data for stats
  const stats = [
    {
      title: 'Vulnérabilités ouvertes',
      value: '235',
      change: '+12%',
      trend: 'up',
      icon: 'Vulnerability',
      sparkline: [20, 25, 30, 28, 35, 40, 38, 45],
      color: 'var(--accent-primary)'
    },
    {
      title: 'Incidents actifs',
      value: '7',
      change: '-8%',
      trend: 'down',
      icon: 'Incident',
      sparkline: [15, 12, 18, 14, 10, 8, 9, 7],
      color: 'var(--color-warning)'
    },
    {
      title: 'Score de conformité',
      value: '51%',
      change: '+6%',
      trend: 'up',
      icon: 'Compliance',
      sparkline: [35, 38, 42, 45, 44, 48, 50, 51],
      color: 'var(--color-success)'
    },
    {
      title: 'Temps de remédiation',
      value: '2d:6h',
      change: '-11%',
      trend: 'down',
      icon: 'Time',
      sparkline: [72, 68, 65, 60, 58, 55, 52, 54],
      color: 'var(--color-info)'
    }
  ]

  // Recent activity
  const recentActivity = [
    { type: 'policy', title: 'Policy "CIS Benchmark" applied', subtitle: 'Applied to 3 assets • 8 mins ago', icon: 'Shield' },
    { type: 'critical', title: 'Critical vulnerability detected', subtitle: 'Found in nginx server • (CVE-2025-1234)', icon: 'AlertCircle' },
    { type: 'incident', title: 'SLA breach on Incident #4453', subtitle: 'Response time exceeded by • 2 hours', icon: 'Incident' },
    { type: 'scan', title: 'Compliance scan started', subtitle: 'Manual trigger • by John.D', icon: 'Settings' },
    { type: 'report', title: 'Report scheduled: "Monthly Summary"', subtitle: 'Set to run on May 2, • 10:00 UTC', icon: 'FileText' },
    { type: 'export', title: 'Export completed: Findings (CSV)', subtitle: '45 records downloaded', icon: 'Download' },
  ]

  return (
    <div className="dashboard-page">
      {/* Stats Grid */}
      <div className="stats-grid">
        {stats.map((stat, index) => {
          const IconComponent = Icons[stat.icon]
          const TrendIcon = stat.trend === 'up' ? Icons.TrendUp : Icons.TrendDown
          return (
            <div 
              key={index} 
              className={`stat-card animate-fade-in-up stagger-${index + 1}`}
            >
              <div className="stat-header">
                <span className="stat-title">{stat.title}</span>
                <span className={`stat-change ${stat.trend}`}>
                  <TrendIcon />
                  {stat.change}
                </span>
              </div>
              <div className="stat-body">
                <span className="stat-value">{stat.value}</span>
                <Sparkline data={stat.sparkline} color={stat.color} />
              </div>
            </div>
          )
        })}
      </div>

      {/* Main Content Grid */}
      <div className="dashboard-grid">
        {/* Threat Map */}
        <div className="dashboard-card threat-map-card animate-fade-in-up">
          <div className="card-header">
            <h2>Threat map</h2>
            <select className="time-filter">
              <option>Last Week</option>
              <option>Last Month</option>
              <option>Last Year</option>
            </select>
          </div>
          <div className="threat-map">
            <div className="map-container">
              {/* World map SVG simplified */}
              <svg viewBox="0 0 100 60" className="world-map">
                <path 
                  d="M15,25 Q20,20 30,22 T45,25 T55,20 T70,22 T85,25 M10,35 Q25,30 40,35 T60,32 T80,35 M20,45 Q35,42 50,45 T70,42 T85,45"
                  fill="none"
                  stroke="var(--border-secondary)"
                  strokeWidth="0.3"
                />
              </svg>
              {/* Threat points */}
              {threatLocations.map((loc, index) => (
                <div 
                  key={index}
                  className="threat-point"
                  style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                >
                  <div className="threat-pulse"></div>
                  <div className="threat-dot"></div>
                </div>
              ))}
            </div>
            {/* Location bars */}
            <div className="location-bars">
              {threatLocations.slice(0, 6).map((loc, index) => (
                <div key={index} className="location-bar">
                  <span className="location-count">{loc.count}</span>
                  <div className="bar-track">
                    <div 
                      className="bar-fill"
                      style={{ width: `${(loc.count / 72) * 100}%` }}
                    ></div>
                  </div>
                  <span className="location-name">{loc.city}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="card-footer">
            <button className="btn-secondary">
              Full Report
              <Icons.ArrowRight />
            </button>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="dashboard-card activity-card animate-fade-in-up stagger-2">
          <div className="card-header">
            <h2>Recent activity</h2>
            <select className="sort-filter">
              <option>Sort by</option>
              <option>Time</option>
              <option>Type</option>
            </select>
          </div>
          <div className="activity-list">
            {recentActivity.map((activity, index) => {
              const IconComponent = Icons[activity.icon]
              return (
                <div key={index} className="activity-item">
                  <div className={`activity-icon ${activity.type}`}>
                    <IconComponent />
                  </div>
                  <div className="activity-content">
                    <span className="activity-title">{activity.title}</span>
                    <span className="activity-subtitle">{activity.subtitle}</span>
                  </div>
                  <button className="activity-action">
                    <Icons.ArrowRight />
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Quick Actions for Admin */}
      {isAdmin && (
        <div className="quick-actions animate-fade-in-up stagger-3">
          <h3>Actions rapides</h3>
          <div className="actions-grid">
            <button className="action-btn">
              <Icons.Shield />
              <span>Scan de sécurité</span>
            </button>
            <button className="action-btn">
              <Icons.FileText />
              <span>Générer rapport</span>
            </button>
            <button className="action-btn">
              <Icons.Settings />
              <span>Configuration</span>
            </button>
            <button className="action-btn">
              <Icons.Globe />
              <span>Gérer les IPs</span>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Home
