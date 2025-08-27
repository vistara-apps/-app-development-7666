import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import Card, { CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/Tabs'
import { PenTool, Copy, Wand2, Target, RefreshCw } from 'lucide-react'

export default function AdGenerator() {
  const { currentProject, adCreatives, addAdCreative } = useApp()
  const [isGenerating, setIsGenerating] = useState(false)
  const [generationParams, setGenerationParams] = useState({
    tone: 'professional',
    painPoint: 'low visibility',
    callToAction: 'Get Free Consultation',
    targetAudience: 'local business owners'
  })

  const projectCreatives = adCreatives.filter(creative => creative.projectId === currentProject?.projectId)

  const handleGenerateAds = async () => {
    if (!currentProject) return

    setIsGenerating(true)
    
    // Simulate AI generation delay
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    // Generate demo ad content
    const headlines = [
      `Transform Your ${currentProject.niche} Business Today`,
      `Get More Customers for Your ${currentProject.niche.slice(0, -1)} Business`,
      `Dominate Local Search in ${currentProject.niche}`,
      `Double Your ${currentProject.niche.slice(0, -1)} Revenue in 90 Days`
    ]

    const adCopies = [
      `Struggling with ${generationParams.painPoint}? Our proven ${currentProject.serviceType} strategies have helped 200+ ${currentProject.niche} businesses increase their customer base by 40% in just 90 days. Join successful business owners who chose growth over stagnation.`,
      `Stop losing customers to competitors! Our specialized ${currentProject.serviceType} approach targets exactly what ${currentProject.niche} businesses need to thrive. We've generated over 10,000 qualified leads for businesses just like yours.`,
      `Ready to become the go-to ${currentProject.niche.slice(0, -1)} business in your area? Our data-driven ${currentProject.serviceType} system has a 95% success rate in improving local rankings and customer acquisition.`
    ]

    // Add generated headlines
    headlines.forEach(headline => {
      addAdCreative({
        type: 'headline',
        content: headline,
        performanceData: { 
          ctr: (Math.random() * 2 + 2).toFixed(1), 
          impressions: Math.floor(Math.random() * 3000 + 2000) 
        }
      })
    })

    // Add generated ad copies
    adCopies.forEach(copy => {
      addAdCreative({
        type: 'ad_copy',
        content: copy,
        performanceData: { 
          ctr: (Math.random() * 2 + 2).toFixed(1), 
          impressions: Math.floor(Math.random() * 3000 + 2000) 
        }
      })
    })

    setIsGenerating(false)
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
  }

  if (!currentProject) {
    return (
      <div className="text-center py-12">
        <PenTool className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-gray-900 mb-2">No Project Selected</h2>
        <p className="text-gray-600">Please select a project to generate ad copy.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-display text-gray-900">AI Ad Generator</h1>
        <p className="text-gray-600 mt-2">
          Create compelling ad copy and creatives for {currentProject.projectName}.
        </p>
      </div>

      <Tabs defaultValue="generator">
        <TabsList>
          <TabsTrigger value="generator">Generate Ads</TabsTrigger>
          <TabsTrigger value="library">Ad Library ({projectCreatives.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="generator">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Ad Generation Parameters</CardTitle>
                <CardDescription>
                  Configure the AI to create ads tailored to your target market.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tone of Voice
                  </label>
                  <select
                    value={generationParams.tone}
                    onChange={(e) => setGenerationParams({ ...generationParams, tone: e.target.value })}
                    className="flex h-10 w-full rounded-md border border-border bg-surface px-3 py-2 text-sm"
                  >
                    <option value="professional">Professional</option>
                    <option value="friendly">Friendly</option>
                    <option value="urgent">Urgent</option>
                    <option value="authoritative">Authoritative</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Primary Pain Point
                  </label>
                  <select
                    value={generationParams.painPoint}
                    onChange={(e) => setGenerationParams({ ...generationParams, painPoint: e.target.value })}
                    className="flex h-10 w-full rounded-md border border-border bg-surface px-3 py-2 text-sm"
                  >
                    <option value="low visibility">Low Online Visibility</option>
                    <option value="few customers">Not Enough Customers</option>
                    <option value="competition">Losing to Competition</option>
                    <option value="poor rankings">Poor Search Rankings</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Call to Action
                  </label>
                  <Input
                    value={generationParams.callToAction}
                    onChange={(e) => setGenerationParams({ ...generationParams, callToAction: e.target.value })}
                    placeholder="Get Free Consultation"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Target Audience
                  </label>
                  <Input
                    value={generationParams.targetAudience}
                    onChange={(e) => setGenerationParams({ ...generationParams, targetAudience: e.target.value })}
                    placeholder="local business owners"
                  />
                </div>

                <div className="border border-border rounded-lg p-4 bg-green-50">
                  <h4 className="font-medium text-green-900 mb-2">Project Context</h4>
                  <div className="text-sm text-green-800 space-y-1">
                    <p><strong>Niche:</strong> {currentProject.niche}</p>
                    <p><strong>Service:</strong> {currentProject.serviceType}</p>
                    <p><strong>Keywords:</strong> {currentProject.targetKeywords.join(', ')}</p>
                  </div>
                </div>

                <Button 
                  onClick={handleGenerateAds} 
                  disabled={isGenerating}
                  className="w-full"
                >
                  {isGenerating ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Generating AI Content...
                    </>
                  ) : (
                    <>
                      <Wand2 className="h-4 w-4 mr-2" />
                      Generate Ad Variations
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Generation Tips</CardTitle>
                <CardDescription>
                  Best practices for high-converting ad copy.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Target className="h-5 w-5 text-blue-500 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-gray-900">Know Your Audience</h4>
                      <p className="text-sm text-gray-600">
                        Target specific pain points that {currentProject.niche} businesses face.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <PenTool className="h-5 w-5 text-green-500 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-gray-900">Clear Value Proposition</h4>
                      <p className="text-sm text-gray-600">
                        Highlight specific benefits and results your service delivers.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <RefreshCw className="h-5 w-5 text-purple-500 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-gray-900">Test Variations</h4>
                      <p className="text-sm text-gray-600">
                        Generate multiple versions to A/B test what resonates best.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="library">
          <div className="space-y-6">
            {projectCreatives.filter(c => c.type === 'headline').length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Headlines</CardTitle>
                  <CardDescription>
                    AI-generated headlines for your campaigns.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {projectCreatives
                      .filter(creative => creative.type === 'headline')
                      .map((creative) => (
                        <div key={creative.creativeId} className="border border-border rounded-lg p-4 hover:shadow-md transition-shadow">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <p className="font-medium text-gray-900 mb-2">{creative.content}</p>
                              <div className="flex items-center gap-4 text-sm text-gray-600">
                                <span>CTR: {creative.performanceData.ctr}%</span>
                                <span>Impressions: {creative.performanceData.impressions.toLocaleString()}</span>
                              </div>
                            </div>
                            <Button 
                              size="icon" 
                              variant="ghost"
                              onClick={() => copyToClipboard(creative.content)}
                            >
                              <Copy className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {projectCreatives.filter(c => c.type === 'ad_copy').length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Ad Copy</CardTitle>
                  <CardDescription>
                    Full ad copy variations for your campaigns.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {projectCreatives
                      .filter(creative => creative.type === 'ad_copy')
                      .map((creative) => (
                        <div key={creative.creativeId} className="border border-border rounded-lg p-4 hover:shadow-md transition-shadow">
                          <div className="flex justify-between items-start mb-3">
                            <div className="flex items-center gap-4 text-sm text-gray-600">
                              <span>CTR: {creative.performanceData.ctr}%</span>
                              <span>Impressions: {creative.performanceData.impressions.toLocaleString()}</span>
                            </div>
                            <Button 
                              size="sm" 
                              variant="ghost"
                              onClick={() => copyToClipboard(creative.content)}
                            >
                              <Copy className="h-4 w-4 mr-1" />
                              Copy
                            </Button>
                          </div>
                          <p className="text-gray-900 leading-relaxed">{creative.content}</p>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {projectCreatives.length === 0 && (
              <div className="text-center py-8">
                <PenTool className="h-8 w-8 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No ad creatives generated yet. Start generating to see your ad library.</p>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}