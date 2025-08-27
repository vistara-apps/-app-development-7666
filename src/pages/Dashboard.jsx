import React from 'react'
import { useApp } from '../context/AppContext'
import Card, { CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line } from 'recharts'
import { Search, PenTool, TrendingUp, FileText, Users, Target } from 'lucide-react'

const statsData = [
  { name: 'Jan', leads: 45, ads: 12, reports: 8 },
  { name: 'Feb', leads: 52, ads: 18, reports: 12 },
  { name: 'Mar', leads: 38, ads: 15, reports: 10 },
  { name: 'Apr', leads: 67, ads: 22, reports: 15 },
  { name: 'May', leads: 74, ads: 28, reports: 18 },
  { name: 'Jun', leads: 82, ads: 31, reports: 22 }
]

const performanceData = [
  { name: 'Week 1', ranking: 15, traffic: 1200 },
  { name: 'Week 2', ranking: 12, traffic: 1450 },
  { name: 'Week 3', ranking: 8, traffic: 1800 },
  { name: 'Week 4', ranking: 5, traffic: 2200 }
]

export default function Dashboard() {
  const { projects, leads, adCreatives, reports, currentProject } = useApp()

  const stats = [
    {
      title: 'Total Projects',
      value: projects.length,
      icon: Target,
      description: 'Active client projects'
    },
    {
      title: 'Qualified Leads',
      value: leads.filter(l => l.qualifierStatus === 'qualified').length,
      icon: Users,
      description: 'Ready for outreach'
    },
    {
      title: 'Ad Creatives',
      value: adCreatives.length,
      icon: PenTool,
      description: 'Generated this month'
    },
    {
      title: 'Client Reports',
      value: reports.length,
      icon: FileText,
      description: 'Delivered this month'
    }
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-display text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Welcome back! Here's what's happening with your agency automation.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title} className="hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {stat.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-gray-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <p className="text-xs text-gray-600 mt-1">{stat.description}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Monthly Activity</CardTitle>
            <CardDescription>
              Leads scraped, ads generated, and reports created
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={statsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Bar dataKey="leads" fill="hsl(222 47% 45%)" />
                <Bar dataKey="ads" fill="hsl(10 80% 55%)" />
                <Bar dataKey="reports" fill="hsl(210 40% 68%)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Ranking Performance</CardTitle>
            <CardDescription>
              Average ranking position and traffic trends
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Line 
                  yAxisId="left" 
                  type="monotone" 
                  dataKey="ranking" 
                  stroke="hsl(10 80% 55%)" 
                  strokeWidth={2} 
                />
                <Line 
                  yAxisId="right" 
                  type="monotone" 
                  dataKey="traffic" 
                  stroke="hsl(222 47% 45%)" 
                  strokeWidth={2} 
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>
            Latest updates across your projects
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Search className="h-5 w-5 text-blue-500" />
              <div>
                <p className="text-sm font-medium">25 new leads scraped for {currentProject.projectName}</p>
                <p className="text-xs text-gray-500">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <PenTool className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-sm font-medium">Ad copy generated for restaurant campaign</p>
                <p className="text-xs text-gray-500">4 hours ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <TrendingUp className="h-5 w-5 text-purple-500" />
              <div>
                <p className="text-sm font-medium">Ranking improved by 7 positions for Mario's Italian Kitchen</p>
                <p className="text-xs text-gray-500">1 day ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <FileText className="h-5 w-5 text-orange-500" />
              <div>
                <p className="text-sm font-medium">Monthly performance report sent to 3 clients</p>
                <p className="text-xs text-gray-500">2 days ago</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}