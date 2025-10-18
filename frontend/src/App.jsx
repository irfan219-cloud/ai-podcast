import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import CreateProject from './pages/CreateProject'
import ProjectDashboard from './pages/ProjectDashboard'
import ProjectView from './pages/ProjectView'
import ImpactDashboard from './pages/ImpactDashboard'
import './App.css'

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <Navbar />
        
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/create" element={<CreateProject />} />
          <Route path="/dashboard" element={<ProjectDashboard />} />
          <Route path="/project/:id" element={<ProjectView />} />
          <Route path="/impact" element={<ImpactDashboard />} />
        </Routes>
      </div>
    </ThemeProvider>
  )
}

export default App
