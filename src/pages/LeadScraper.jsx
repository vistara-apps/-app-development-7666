import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import Card, { CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Table, { TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/Table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/Tabs'
import { Search, MapPin, Phone, Mail, ExternalLink, CheckCircle, Clock, X } from 'lucide-react'

export default function LeadScraper() {
  const { leads, currentProject, addLead } = useApp()
  const [isScrapingDemo, setIsScrapingDemo] = useState(false)
  const [searchParams, setSearchParams] = useState({
    location: 'New York, NY',
    radius: '25',
    keywords: currentProject?.targetKeywords.join(', ') || ''
  })

  const projectLeads = leads.filter(lead => lead.projectId === currentProject?.projectId)

  const handleDemoScrape = async () => {
    setIsScrapingDemo(true)
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Add demo leads
    const demoLeads = [
      {
        companyName: 'Fresh Garden Bistro',
        contactInfo: 'contact@freshgarden.com',
        gmbUrl: 'https://goo.gl/maps/demo1',
        rankingData: { position: 12, searches: 950 },
        qualifierStatus: 'qualified'
      },
      {
        companyName: 'Downtown Pizzeria',
        contactInfo: 'info@downtownpizza.com',
        gmbUrl: 'https://goo.gl/maps/demo2',
        rankingData: { position: 18, searches: 760 },
        qualifierStatus: 'pending'
      },
      {
        companyName: 'Coastal Seafood House',
        contactInfo: 'hello@coastalseafood.com',
        gmbUrl: 'https://goo.gl/maps/demo3',
        rankingData: { position: 6, searches: 1340 },
        qualifierStatus: 'qualified'
      }
    ]

    demoLeads.forEach(lead => addLead(lead))
    setIsScrapingDemo(false)
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'qualified':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-500" />
      case 'rejected':
        return <X className="h-4 w-4 text-red-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-400" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'qualified':
        return 'text-green-700 bg-green-50'
      case 'pending':
        return 'text-yellow-700 bg-yellow-50'
      case 'rejected':
        return 'text-red-700 bg-red-50'
      default:
        return 'text-gray-700 bg-gray-50'
    }
  }

  if (!currentProject) {
    return (
      <div className="text-center py-12">
        <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-gray-900 mb-2">No Project Selected</h2>
        <p className="text-gray-600">Please select a project to start scraping leads.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-display text-gray-900">Lead Scraper</h1>
        <p className="text-gray-600 mt-2">
          Find and qualify potential clients for {currentProject.projectName}.
        </p>
      </div>

      <Tabs defaultValue="scraper">
        <TabsList>
          <TabsTrigger value="scraper">Scrape Leads</TabsTrigger>
          <TabsTrigger value="results">Results ({projectLeads.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="scraper">
          <Card>
            <CardHeader>
              <CardTitle>Google Maps Lead Scraper</CardTitle>
              <CardDescription>
                Configure search parameters to find businesses in your target niche.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="location">
                    Location
                  </label>
                  <Input
                    id="location"
                    value={searchParams.location}
                    onChange={(e) => setSearchParams({ ...searchParams, location: e.target.value })}
                    placeholder="e.g., New York, NY"
                    className="touch-target"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="radius">
                    Search Radius (miles)
                  </label>
                  <Input
                    id="radius"
                    type="number"
                    value={searchParams.radius}
                    onChange={(e) => setSearchParams({ ...searchParams, radius: e.target.value })}
                    placeholder="25"
                    className="touch-target"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="keywords">
                  Search Keywords
                </label>
                <Input
                  id="keywords"
                  value={searchParams.keywords}
                  onChange={(e) => setSearchParams({ ...searchParams, keywords: e.target.value })}
                  placeholder="restaurant, pizza, italian food"
                  className="touch-target"
                />
              </div>

              <div className="border border-border rounded-lg p-4 bg-blue-50">
                <h4 className="font-medium text-blue-900 mb-2">Qualification Criteria</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Google Business Profile exists</li>
                  <li>• Ranking position 5-20 (optimization opportunity)</li>
                  <li>• Active business hours</li>
                  <li>• Less than 100 reviews (growth potential)</li>
                </ul>
              </div>

              <Button 
                onClick={handleDemoScrape} 
                disabled={isScrapingDemo}
                className="w-full"
              >
                {isScrapingDemo ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Scraping Google Maps...
                  </>
                ) : (
                  <>
                    <Search className="h-4 w-4 mr-2" />
                    Start Scraping
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="results">
          <Card>
            <CardHeader>
              <CardTitle>Scraped Leads</CardTitle>
              <CardDescription>
                Review and manage potential clients found for {currentProject.projectName}.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {projectLeads.length === 0 ? (
                <div className="text-center py-8">
                  <Search className="h-8 w-8 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No leads found yet. Start scraping to see results.</p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Business Name</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead>Ranking</TableHead>
                      <TableHead>Monthly Searches</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {projectLeads.map((lead) => (
                      <TableRow key={lead.leadId}>
                        <TableCell>
                          <div className="font-medium">{lead.companyName}</div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center text-sm text-gray-600">
                            <Mail className="h-3 w-3 mr-1" />
                            {lead.contactInfo}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            Position #{lead.rankingData.position}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            {lead.rankingData.searches.toLocaleString()}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(lead.qualifierStatus)}`}>
                            {getStatusIcon(lead.qualifierStatus)}
                            <span className="ml-1 capitalize">{lead.qualifierStatus}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button size="sm" variant="ghost">
                              <ExternalLink className="h-3 w-3" />
                            </Button>
                            <Button size="sm" variant="ghost">
                              <Phone className="h-3 w-3" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
