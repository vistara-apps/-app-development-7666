import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import Card, { CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/Tabs'
import { FileText, Download, Eye, BarChart3, TrendingUp, Users, Target } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'

const reportData = {
  leadsGenerated: [
    { month: 'Aug', leads: 18 },
    { month: 'Sep', leads: 25 },
    { month: 'Oct', leads: 32 },
    { month: 'Nov', leads: 28 }
  ],
  rankingImprovement: [
    { keyword: 'restaurant near me', before: 15, after: 8 },
    { keyword: 'italian food', before: 22, after: 12 },
    { keyword: 'pizza delivery', before: 18, after: 6 }
  ],
  trafficGrowth: [
    { week: 'Week 1', traffic: 1200 },
    { week: 'Week 2', traffic: 1450 },
    { week: 'Week 3', traffic: 1800 },
    { week: 'Week 4', traffic: 2200 }
  ],
  conversionData: [
    { name: 'Phone Calls', value: 45, color: '#3b82f6' },
    { name: 'Website Visits', value: 30, color: '#10b981' },
    { name: 'Directions', value: 25, color: '#f59e0b' }
  ]
}

export default function ReportBuilder() {
  const { currentProject, reports, addReport } = useApp()
  const [reportTitle, setReportTitle] = useState('')
  const [clientName, setClientName] = useState('')
  const [selectedTemplate, setSelectedTemplate] = useState('comprehensive')
  const [isGenerating, setIsGenerating] = useState(false)

  const projectReports = reports.filter(report => report.projectId === currentProject?.projectId)

  const handleGenerateReport = async () => {
    if (!currentProject || !reportTitle) return

    setIsGenerating(true)
    
    // Simulate report generation
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const newReport = {
      title: reportTitle,
      clientId: clientName || 'unnamed-client',
      data: {
        leadsGenerated: 28,
        rankingImprovement: '+12 positions',
        adPerformance: '3.4% CTR',
        trafficIncrease: '+42%',
        phoneCallsGenerated: 87,
        template: selectedTemplate
      }
    }

    addReport(newReport)
    setReportTitle('')
    setClientName('')
    setIsGenerating(false)
  }

  if (!currentProject) {
    return (
      <div className="text-center py-12">
        <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-gray-900 mb-2">No Project Selected</h2>
        <p className="text-gray-600">Please select a project to create reports.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-display text-gray-900">Report Builder</h1>
        <p className="text-gray-600 mt-2">
          Create professional client reports for {currentProject.projectName}.
        </p>
      </div>

      <Tabs defaultValue="builder">
        <TabsList>
          <TabsTrigger value="builder">Report Builder</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="reports">Generated Reports ({projectReports.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="builder">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Report Configuration</CardTitle>
                <CardDescription>
                  Set up your client performance report.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Report Title
                  </label>
                  <Input
                    value={reportTitle}
                    onChange={(e) => setReportTitle(e.target.value)}
                    placeholder="Monthly Performance Report - November 2024"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Client Name
                  </label>
                  <Input
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Mario's Italian Kitchen"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Report Template
                  </label>
                  <select
                    value={selectedTemplate}
                    onChange={(e) => setSelectedTemplate(e.target.value)}
                    className="flex h-10 w-full rounded-md border border-border bg-surface px-3 py-2 text-sm"
                  >
                    <option value="comprehensive">Comprehensive Report</option>
                    <option value="executive">Executive Summary</option>
                    <option value="technical">Technical Analysis</option>
                    <option value="roi-focused">ROI-Focused Report</option>
                  </select>
                </div>

                <div className="border border-border rounded-lg p-4 bg-blue-50">
                  <h4 className="font-medium text-blue-900 mb-2">Included Metrics</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm text-blue-800">
                    <div>✓ Leads Generated</div>
                    <div>✓ Ranking Improvements</div>
                    <div>✓ Traffic Growth</div>
                    <div>✓ Phone Call Conversions</div>
                    <div>✓ Ad Performance</div>
                    <div>✓ ROI Analysis</div>
                  </div>
                </div>

                <Button 
                  onClick={handleGenerateReport} 
                  disabled={isGenerating || !reportTitle}
                  className="w-full"
                >
                  {isGenerating ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Generating Report...
                    </>
                  ) : (
                    <>
                      <FileText className="h-4 w-4 mr-2" />
                      Generate Report
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Report Preview</CardTitle>
                <CardDescription>
                  Live preview of your report with current data.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border border-border rounded-lg p-4 bg-gray-50">
                    <h3 className="font-semibold text-gray-900 mb-3">
                      {reportTitle || 'Report Title'}
                    </h3>
                    
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="bg-white rounded p-3">
                        <div className="text-lg font-bold text-blue-600">28</div>
                        <div className="text-xs text-gray-600">Leads Generated</div>
                      </div>
                      <div className="bg-white rounded p-3">
                        <div className="text-lg font-bold text-green-600">+12</div>
                        <div className="text-xs text-gray-600">Avg Position Gain</div>
                      </div>
                    </div>

                    <div className="bg-white rounded p-3 mb-3">
                      <div className="text-sm font-medium text-gray-700 mb-2">Traffic Growth</div>
                      <ResponsiveContainer width="100%" height={100}>
                        <LineChart data={reportData.trafficGrowth}>
                          <Line 
                            type="monotone" 
                            dataKey="traffic" 
                            stroke="#3b82f6" 
                            strokeWidth={2}
                            dot={false}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="text-xs text-gray-500 text-center">
                      Full report will include detailed charts and analysis
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="templates">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: 'Comprehensive Report',
                description: 'Complete analysis with all metrics and detailed charts',
                features: ['All KPIs', 'Visual Charts', 'Recommendations', 'Executive Summary'],
                color: 'blue'
              },
              {
                name: 'Executive Summary',
                description: 'High-level overview focused on key outcomes',
                features: ['Key Metrics Only', 'ROI Focus', 'Action Items', 'Brief Format'],
                color: 'green'
              },
              {
                name: 'Technical Analysis',
                description: 'Detailed technical insights for marketing teams',
                features: ['Detailed Metrics', 'Technical Data', 'Platform Analytics', 'Optimization Tips'],
                color: 'purple'
              }
            ].map((template, idx) => (
              <Card key={idx} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full bg-${template.color}-500`}></div>
                    {template.name}
                  </CardTitle>
                  <CardDescription>{template.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {template.features.map((feature, featureIdx) => (
                      <div key={featureIdx} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
                        {feature}
                      </div>
                    ))}
                  </div>
                  <Button className="w-full mt-4" variant="outline">
                    Use Template
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="reports">
          <div className="space-y-4">
            {projectReports.length === 0 ? (
              <Card>
                <CardContent className="text-center py-12">
                  <FileText className="h-8 w-8 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No reports generated yet. Create your first report to see it here.</p>
                </CardContent>
              </Card>
            ) : (
              projectReports.map((report) => (
                <Card key={report.reportId} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">{report.title}</CardTitle>
                        <CardDescription>
                          Generated on {new Date(report.generatedAt).toLocaleDateString()}
                        </CardDescription>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4 mr-1" />
                          Preview
                        </Button>
                        <Button size="sm">
                          <Download className="h-4 w-4 mr-1" />
                          Download
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center">
                        <div className="text-xl font-bold text-blue-600">{report.data.leadsGenerated}</div>
                        <div className="text-sm text-gray-600">Leads Generated</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl font-bold text-green-600">{report.data.rankingImprovement}</div>
                        <div className="text-sm text-gray-600">Ranking Improvement</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl font-bold text-purple-600">{report.data.adPerformance}</div>
                        <div className="text-sm text-gray-600">Ad Performance</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl font-bold text-orange-600">{report.data.trafficIncrease}</div>
                        <div className="text-sm text-gray-600">Traffic Increase</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}