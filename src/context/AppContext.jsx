import React, { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext()

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

export function AppProvider({ children }) {
  const [user, setUser] = useState({
    userId: '1',
    email: 'agency@example.com',
    subscriptionTier: 'pro',
    createdAt: new Date().toISOString()
  })

  const [organization, setOrganization] = useState({
    orgId: '1',
    userId: '1',
    name: 'ScaleCraft Agency',
    settings: {
      defaultNiche: 'restaurants',
      targetRegion: 'United States'
    }
  })

  const [projects, setProjects] = useState([
    {
      projectId: '1',
      orgId: '1',
      projectName: 'Restaurant Clients - NYC',
      niche: 'restaurants',
      targetKeywords: ['restaurant', 'dining', 'food delivery'],
      serviceType: 'local SEO'
    },
    {
      projectId: '2',
      orgId: '1',
      projectName: 'Dental Practices - LA',
      niche: 'dentistry',
      targetKeywords: ['dentist', 'dental care', 'teeth cleaning'],
      serviceType: 'local SEO'
    }
  ])

  const [leads, setLeads] = useState([
    {
      leadId: '1',
      projectId: '1',
      companyName: 'Mario\'s Italian Kitchen',
      contactInfo: 'mario@example.com',
      gmbUrl: 'https://goo.gl/maps/example1',
      rankingData: { position: 8, searches: 1200 },
      qualifierStatus: 'qualified'
    },
    {
      leadId: '2',
      projectId: '1',
      companyName: 'Sunset Bistro',
      contactInfo: 'info@sunsetbistro.com',
      gmbUrl: 'https://goo.gl/maps/example2',
      rankingData: { position: 15, searches: 800 },
      qualifierStatus: 'pending'
    }
  ])

  const [adCreatives, setAdCreatives] = useState([
    {
      creativeId: '1',
      projectId: '1',
      type: 'headline',
      content: 'Get More Customers Walking Through Your Door',
      performanceData: { ctr: 3.2, impressions: 5000 },
      generatedAt: new Date().toISOString()
    },
    {
      creativeId: '2',
      projectId: '1',
      type: 'ad_copy',
      content: 'Transform your restaurant into the neighborhood favorite. Our proven local SEO strategies have helped 200+ restaurants increase foot traffic by 40% in just 90 days.',
      performanceData: { ctr: 2.8, impressions: 3200 },
      generatedAt: new Date().toISOString()
    }
  ])

  const [reports, setReports] = useState([
    {
      reportId: '1',
      projectId: '1',
      clientId: 'client1',
      title: 'Monthly Performance Report - November 2024',
      data: {
        leadsGenerated: 25,
        rankingImprovement: '+7 positions',
        adPerformance: '3.2% CTR'
      },
      generatedAt: new Date().toISOString()
    }
  ])

  const [currentProject, setCurrentProject] = useState(projects[0])

  const addProject = (project) => {
    const newProject = {
      ...project,
      projectId: Date.now().toString(),
      orgId: organization.orgId
    }
    setProjects([...projects, newProject])
    return newProject
  }

  const addLead = (lead) => {
    const newLead = {
      ...lead,
      leadId: Date.now().toString(),
      projectId: currentProject.projectId
    }
    setLeads([...leads, newLead])
    return newLead
  }

  const addAdCreative = (creative) => {
    const newCreative = {
      ...creative,
      creativeId: Date.now().toString(),
      projectId: currentProject.projectId,
      generatedAt: new Date().toISOString()
    }
    setAdCreatives([...adCreatives, newCreative])
    return newCreative
  }

  const addReport = (report) => {
    const newReport = {
      ...report,
      reportId: Date.now().toString(),
      projectId: currentProject.projectId,
      generatedAt: new Date().toISOString()
    }
    setReports([...reports, newReport])
    return newReport
  }

  const value = {
    user,
    organization,
    projects,
    leads,
    adCreatives,
    reports,
    currentProject,
    setCurrentProject,
    addProject,
    addLead,
    addAdCreative,
    addReport
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}