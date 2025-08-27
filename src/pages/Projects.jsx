import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import Card, { CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import { Plus, Settings, Target, MapPin } from 'lucide-react'

export default function Projects() {
  const { projects, currentProject, setCurrentProject, addProject } = useApp()
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [formData, setFormData] = useState({
    projectName: '',
    niche: '',
    targetKeywords: '',
    serviceType: 'local SEO'
  })

  const handleCreateProject = (e) => {
    e.preventDefault()
    const newProject = {
      ...formData,
      targetKeywords: formData.targetKeywords.split(',').map(k => k.trim())
    }
    addProject(newProject)
    setFormData({
      projectName: '',
      niche: '',
      targetKeywords: '',
      serviceType: 'local SEO'
    })
    setShowCreateForm(false)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-display text-gray-900">Projects</h1>
          <p className="text-gray-600 mt-2">
            Manage your client projects and automation workflows.
          </p>
        </div>
        <Button onClick={() => setShowCreateForm(true)}>
          <Plus className="h-4 w-4 mr-2" />
          New Project
        </Button>
      </div>

      {showCreateForm && (
        <Card className="animate-slide-up">
          <CardHeader>
            <CardTitle>Create New Project</CardTitle>
            <CardDescription>
              Set up a new client project for lead generation and automation.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreateProject} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Project Name
                </label>
                <Input
                  value={formData.projectName}
                  onChange={(e) => setFormData({ ...formData, projectName: e.target.value })}
                  placeholder="e.g., Restaurant Clients - NYC"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Business Niche
                </label>
                <Input
                  value={formData.niche}
                  onChange={(e) => setFormData({ ...formData, niche: e.target.value })}
                  placeholder="e.g., restaurants, dentistry, fitness"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Target Keywords
                </label>
                <Input
                  value={formData.targetKeywords}
                  onChange={(e) => setFormData({ ...formData, targetKeywords: e.target.value })}
                  placeholder="restaurant, dining, food delivery (comma-separated)"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Service Type
                </label>
                <select
                  value={formData.serviceType}
                  onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                  className="flex h-10 w-full rounded-md border border-border bg-surface px-3 py-2 text-sm"
                >
                  <option value="local SEO">Local SEO</option>
                  <option value="PPC Management">PPC Management</option>
                  <option value="Social Media">Social Media</option>
                  <option value="Web Design">Web Design</option>
                </select>
              </div>
              <div className="flex gap-2">
                <Button type="submit">Create Project</Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setShowCreateForm(false)}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <Card 
            key={project.projectId} 
            className={`cursor-pointer transition-all hover:shadow-lg ${
              currentProject?.projectId === project.projectId 
                ? 'ring-2 ring-primary' 
                : ''
            }`}
            onClick={() => setCurrentProject(project)}
          >
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{project.projectName}</CardTitle>
                <Button variant="ghost" size="icon">
                  <Settings className="h-4 w-4" />
                </Button>
              </div>
              <CardDescription>{project.serviceType}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center text-sm text-gray-600">
                  <Target className="h-4 w-4 mr-2" />
                  <span className="capitalize">{project.niche}</span>
                </div>
                <div className="flex items-start text-sm text-gray-600">
                  <MapPin className="h-4 w-4 mr-2 mt-0.5" />
                  <div>
                    <div className="font-medium">Keywords:</div>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {project.targetKeywords.map((keyword, idx) => (
                        <span 
                          key={idx}
                          className="px-2 py-1 bg-muted rounded text-xs"
                        >
                          {keyword}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {currentProject && (
        <Card>
          <CardHeader>
            <CardTitle>Active Project: {currentProject.projectName}</CardTitle>
            <CardDescription>
              All automation tools will operate on this project.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <h4 className="font-medium text-gray-900">Business Niche</h4>
                <p className="text-sm text-gray-600 capitalize">{currentProject.niche}</p>
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Service Type</h4>
                <p className="text-sm text-gray-600">{currentProject.serviceType}</p>
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Target Keywords</h4>
                <p className="text-sm text-gray-600">
                  {currentProject.targetKeywords.join(', ')}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}