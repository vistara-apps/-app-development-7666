import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import Card, { CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/Tabs'
import { TrendingUp, MapPin, Star, ExternalLink, AlertCircle, CheckCircle } from 'lucide-react'

const rankingData = [
  {
    keyword: 'restaurant near me',
    currentPosition: 8,
    targetPosition: 3,
    difficulty: 'Medium',
    monthlySearches: 12000,
    opportunities: [
      'Add more local keywords to GMB description',
      'Encourage customers to mention location in reviews',
      'Optimize business hours for peak search times'
    ]
  },
  {
    keyword: 'italian food delivery',
    currentPosition: 15,
    targetPosition: 5,
    difficulty: 'High',
    monthlySearches: 8500,
    opportunities: [
      'Add delivery-specific photos to GMB',
      'Update service area details',
      'Get reviews mentioning delivery service'
    ]
  },
  {
    keyword: 'best pizza nyc',
    currentPosition: 22,
    targetPosition: 10,
    difficulty: 'Very High',
    monthlySearches: 25000,
    opportunities: [
      'Focus on neighborhood-specific keywords',
      'Build local citation consistency',
      'Increase review velocity and quality'
    ]
  }
]

const improvementSuggestions = [
  {
    category: 'Google Business Profile',
    priority: 'High',
    suggestions: [
      'Complete all GMB sections (100% profile completion)',
      'Add 10+ high-quality photos showing food, interior, and staff',
      'Update business hours for holidays and special events',
      'Enable Google messaging for customer inquiries',
      'Post weekly updates with special offers or menu items'
    ]
  },
  {
    category: 'Reviews & Reputation',
    priority: 'High', 
    suggestions: [
      'Implement a review request system after service',
      'Respond to all reviews within 24 hours',
      'Address negative reviews professionally',
      'Encourage photo reviews from customers',
      'Maintain a 4.3+ star average rating'
    ]
  },
  {
    category: 'Local Citations',
    priority: 'Medium',
    suggestions: [
      'Ensure NAP consistency across all directories',
      'Claim listings on Yelp, TripAdvisor, and industry directories',
      'Update outdated information on existing citations',
      'Add business to local chamber of commerce',
      'Create listings on food delivery platforms'
    ]
  }
]

export default function RankingTool() {
  const { currentProject, leads } = useApp()
  const [selectedBusiness, setSelectedBusiness] = useState(null)
  const [analysisType, setAnalysisType] = useState('overview')

  const projectLeads = leads.filter(lead => lead.projectId === currentProject?.projectId)

  if (!currentProject) {
    return (
      <div className="text-center py-12">
        <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-gray-900 mb-2">No Project Selected</h2>
        <p className="text-gray-600">Please select a project to analyze rankings.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-display text-gray-900">Google Maps Ranking Tool</h1>
        <p className="text-gray-600 mt-2">
          Analyze and improve local search rankings for {currentProject.projectName}.
        </p>
      </div>

      <Tabs defaultValue="analysis">
        <TabsList>
          <TabsTrigger value="analysis">Ranking Analysis</TabsTrigger>
          <TabsTrigger value="opportunities">Optimization</TabsTrigger>
          <TabsTrigger value="monitor">Monitor Progress</TabsTrigger>
        </TabsList>

        <TabsContent value="analysis">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Select Business</CardTitle>
                <CardDescription>
                  Choose a lead to analyze ranking opportunities.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {projectLeads.length === 0 ? (
                  <p className="text-sm text-gray-600">No leads available. Scrape leads first.</p>
                ) : (
                  <div className="space-y-2">
                    {projectLeads.map((lead) => (
                      <div
                        key={lead.leadId}
                        className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                          selectedBusiness?.leadId === lead.leadId
                            ? 'border-primary bg-blue-50'
                            : 'border-border hover:bg-muted'
                        }`}
                        onClick={() => setSelectedBusiness(lead)}
                      >
                        <div className="font-medium text-sm">{lead.companyName}</div>
                        <div className="text-xs text-gray-600">
                          Position #{lead.rankingData.position}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="lg:col-span-2">
              {selectedBusiness ? (
                <Card>
                  <CardHeader>
                    <CardTitle>{selectedBusiness.companyName}</CardTitle>
                    <CardDescription>
                      Current ranking analysis and improvement opportunities.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                      <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">
                          #{selectedBusiness.rankingData.position}
                        </div>
                        <div className="text-sm text-blue-800">Current Position</div>
                      </div>
                      <div className="text-center p-4 bg-green-50 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">
                          {selectedBusiness.rankingData.searches.toLocaleString()}
                        </div>
                        <div className="text-sm text-green-800">Monthly Searches</div>
                      </div>
                      <div className="text-center p-4 bg-purple-50 rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">
                          75%
                        </div>
                        <div className="text-sm text-purple-800">Optimization Score</div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-medium text-gray-900">Keyword Performance</h4>
                      {rankingData.map((keyword, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 border border-border rounded-lg">
                          <div>
                            <div className="font-medium text-sm">{keyword.keyword}</div>
                            <div className="text-xs text-gray-600">
                              {keyword.monthlySearches.toLocaleString()} searches/month
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-medium">#{keyword.currentPosition}</div>
                            <div className={`text-xs px-2 py-1 rounded ${
                              keyword.difficulty === 'Low' ? 'bg-green-100 text-green-800' :
                              keyword.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-red-100 text-red-800'
                            }`}>
                              {keyword.difficulty}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <CardContent className="text-center py-12">
                    <TrendingUp className="h-8 w-8 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">Select a business to view ranking analysis.</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="opportunities">
          <div className="space-y-6">
            {improvementSuggestions.map((section, idx) => (
              <Card key={idx}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>{section.category}</CardTitle>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      section.priority === 'High' ? 'bg-red-100 text-red-800' :
                      section.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {section.priority} Priority
                    </span>
                  </div>
                  <CardDescription>
                    Actionable steps to improve your Google Maps ranking.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {section.suggestions.map((suggestion, suggestionIdx) => (
                      <div key={suggestionIdx} className="flex items-start gap-3">
                        <AlertCircle className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <div className="text-sm text-gray-700">{suggestion}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="monitor">
          <Card>
            <CardHeader>
              <CardTitle>Progress Monitoring</CardTitle>
              <CardDescription>
                Track ranking improvements over time.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm font-medium text-green-800">Completed</span>
                    </div>
                    <div className="text-lg font-bold text-green-900">8</div>
                    <div className="text-xs text-green-700">Optimization tasks</div>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="h-4 w-4 text-blue-600" />
                      <span className="text-sm font-medium text-blue-800">Improved</span>
                    </div>
                    <div className="text-lg font-bold text-blue-900">+7</div>
                    <div className="text-xs text-blue-700">Average positions</div>
                  </div>
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Star className="h-4 w-4 text-purple-600" />
                      <span className="text-sm font-medium text-purple-800">Reviews</span>
                    </div>
                    <div className="text-lg font-bold text-purple-900">4.6</div>
                    <div className="text-xs text-purple-700">Average rating</div>
                  </div>
                  <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="h-4 w-4 text-orange-600" />
                      <span className="text-sm font-medium text-orange-800">Visibility</span>
                    </div>
                    <div className="text-lg font-bold text-orange-900">+42%</div>
                    <div className="text-xs text-orange-700">Search visibility</div>
                  </div>
                </div>

                <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                  <h4 className="font-medium text-gray-900 mb-4">Recent Improvements</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-gray-700">
                        Mario's Italian Kitchen moved from #15 to #8 for "italian restaurant"
                      </span>
                      <span className="text-xs text-gray-500">2 days ago</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-sm text-gray-700">
                        Added 12 new photos to Sunset Bistro GMB profile
                      </span>
                      <span className="text-xs text-gray-500">5 days ago</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-sm text-gray-700">
                        Received 8 new 5-star reviews across all clients
                      </span>
                      <span className="text-xs text-gray-500">1 week ago</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}