import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Search, 
  PenTool, 
  TrendingUp, 
  FileText, 
  FolderOpen,
  Menu,
  X,
  Settings,
  User
} from 'lucide-react'
import Button from './ui/Button'

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Projects', href: '/projects', icon: FolderOpen },
  { name: 'Lead Scraper', href: '/leads', icon: Search },
  { name: 'Ad Generator', href: '/ads', icon: PenTool },
  { name: 'Ranking Tool', href: '/ranking', icon: TrendingUp },
  { name: 'Reports', href: '/reports', icon: FileText },
]

export default function AppShell({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()

  return (
    <div className="min-h-screen bg-bg">
      {/* Mobile sidebar */}
      <div className={`fixed inset-0 z-50 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`}>
        <div 
          className="fixed inset-0 bg-gray-600 bg-opacity-75 transition-opacity duration-300" 
          onClick={() => setSidebarOpen(false)} 
        />
        <div className="fixed inset-y-0 left-0 flex w-[280px] flex-col bg-surface shadow-lg transform transition-transform duration-300 ease-in-out">
          <div className="flex h-16 items-center justify-between px-4 border-b border-border">
            <h1 className="text-xl font-bold text-primary">ScaleCraft AI</h1>
            <Button 
              variant="ghost" 
              onClick={() => setSidebarOpen(false)}
              className="touch-target"
              aria-label="Close menu"
            >
              <X className="h-6 w-6" />
            </Button>
          </div>
          <nav className="flex-1 space-y-2 px-3 py-6 overflow-y-auto">
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.href
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`group flex items-center px-3 py-3 text-base font-medium rounded-md transition-colors touch-target ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-gray-600 hover:bg-muted hover:text-gray-900'
                  }`}
                  onClick={() => setSidebarOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <Icon className="mr-3 h-5 w-5 flex-shrink-0" />
                  {item.name}
                </Link>
              )
            })}
          </nav>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col bg-surface shadow-lg">
        <div className="flex h-16 items-center px-4 border-b border-border">
          <h1 className="text-xl font-bold text-primary">ScaleCraft AI</h1>
        </div>
        <nav className="flex-1 space-y-2 px-3 py-6 overflow-y-auto" aria-label="Main Navigation">
          {navigation.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.href
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  isActive
                    ? 'bg-primary text-white'
                    : 'text-gray-600 hover:bg-muted hover:text-gray-900'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon className="mr-3 h-5 w-5 flex-shrink-0" aria-hidden="true" />
                {item.name}
              </Link>
            )
          })}
        </nav>
      </div>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <div className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b border-border bg-surface px-4 shadow-sm">
          <Button
            variant="ghost"
            className="lg:hidden touch-target"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </Button>
          
          <div className="flex flex-1 items-center justify-end">
            <div className="flex items-center gap-3">
              <Button 
                variant="ghost" 
                className="touch-target"
                aria-label="Settings"
              >
                <Settings className="h-5 w-5" />
              </Button>
              <Button 
                variant="ghost" 
                className="touch-target"
                aria-label="User profile"
              >
                <User className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
