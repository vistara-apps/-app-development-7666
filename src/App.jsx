import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import AppShell from './components/AppShell'
import Dashboard from './pages/Dashboard'
import LeadScraper from './pages/LeadScraper'
import AdGenerator from './pages/AdGenerator'
import RankingTool from './pages/RankingTool'
import ReportBuilder from './pages/ReportBuilder'
import Projects from './pages/Projects'
import { AppProvider } from './context/AppContext'

function App() {
  return (
    <AppProvider>
      <AppShell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/leads" element={<LeadScraper />} />
          <Route path="/ads" element={<AdGenerator />} />
          <Route path="/ranking" element={<RankingTool />} />
          <Route path="/reports" element={<ReportBuilder />} />
        </Routes>
      </AppShell>
    </AppProvider>
  )
}

export default App