import React from 'react'
import { 
  LayoutDashboard, 
  Trophy, 
  Users, 
  UserCheck, 
  Calendar, 
  Activity, 
  MessageSquare,
  ChevronRight
} from 'lucide-react'

const navigationItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'leagues', label: 'Leagues', icon: Trophy },
  { id: 'teams', label: 'Teams', icon: Users },
  { id: 'players', label: 'Players', icon: UserCheck },
  { id: 'schedule', label: 'Schedule', icon: Calendar },
  { id: 'live-score', label: 'Live Score', icon: Activity },
  { id: 'communication', label: 'Communication', icon: MessageSquare },
]

export function Sidebar({ currentView, onViewChange }) {
  return (
    <aside className="w-64 bg-surface border-r border-border flex flex-col">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Trophy className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-text-primary">LeagueFlow</h1>
            <p className="text-sm text-text-secondary">Sports Management</p>
          </div>
        </div>
      </div>
      
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navigationItems.map(item => {
            const Icon = item.icon
            const isActive = currentView === item.id
            
            return (
              <li key={item.id}>
                <button
                  onClick={() => onViewChange(item.id)}
                  className={`
                    w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-all duration-150
                    ${isActive 
                      ? 'bg-primary text-white shadow-sm' 
                      : 'text-text-secondary hover:text-text-primary hover:bg-gray-50'
                    }
                  `}
                >
                  <Icon className="w-4 h-4" />
                  <span className="font-medium">{item.label}</span>
                  {isActive && <ChevronRight className="w-3 h-3 ml-auto" />}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>
      
      <div className="p-4 border-t border-border">
        <div className="bg-blue-50 rounded-lg p-4">
          <h3 className="font-semibold text-sm text-blue-900 mb-1">Upgrade to Pro</h3>
          <p className="text-xs text-blue-700 mb-3">Unlock advanced scheduling and analytics</p>
          <button className="w-full bg-blue-600 text-white text-xs py-2 px-3 rounded-md hover:bg-blue-700 transition-colors">
            Upgrade Now
          </button>
        </div>
      </div>
    </aside>
  )
}