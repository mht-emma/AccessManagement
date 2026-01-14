import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Layout from './components/Layout'

// Pages
import Login from './pages/Login'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import Users from './pages/Users'
import Roles from './pages/Roles'
import Permissions from './pages/Permissions'
import Resources from './pages/Resources'
import IPs from './pages/IPs'
import AccessAttempts from './pages/AccessAttempts'
import Graph from './pages/Graph'
import Forbidden from './pages/Forbidden'

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Home />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="profile" element={<Profile />} />
            <Route
              path="users"
              element={
                <ProtectedRoute requiredRole="ADMIN">
                  <Users />
                </ProtectedRoute>
              }
            />
            <Route
              path="roles"
              element={
                <ProtectedRoute requiredRole="ADMIN">
                  <Roles />
                </ProtectedRoute>
              }
            />
            <Route
              path="permissions"
              element={
                <ProtectedRoute requiredRole="ADMIN">
                  <Permissions />
                </ProtectedRoute>
              }
            />
            <Route
              path="resources"
              element={
                <ProtectedRoute requiredRole="ADMIN">
                  <Resources />
                </ProtectedRoute>
              }
            />
            <Route
              path="ips"
              element={
                <ProtectedRoute requiredRole="ADMIN">
                  <IPs />
                </ProtectedRoute>
              }
            />
            <Route
              path="access-attempts"
              element={
                <ProtectedRoute requiredRole="ADMIN">
                  <AccessAttempts />
                </ProtectedRoute>
              }
            />
            <Route path="graph" element={<Graph />} />
            <Route path="forbidden" element={<Forbidden />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App

