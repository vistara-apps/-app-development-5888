import React from 'react'
import { useLeagueFlow } from '../../context/LeagueFlowContext'
import Dashboard from '../pages/Dashboard'
import Schedule from '../pages/Schedule'
import Teams from '../pages/Teams'
import LiveScoring from '../pages/LiveScoring'
import Communication from '../pages/Communication'
import Settings from '../pages/Settings'

export default function MainContent() {
  const { state } = useLeagueFlow()

  const renderContent = () => {
    switch (state.activeTab) {
      case 'dashboard':
        return <Dashboard />
      case 'schedule':
        return <Schedule />
      case 'teams':
        return <Teams />
      case 'live':
        return <LiveScoring />
      case 'communication':
        return <Communication />
      case 'settings':
        return <Settings />
      default:
        return <Dashboard />
    }
  }

  return (
    <main className="flex-1 overflow-auto p-6">
      <div className="max-w-7xl mx-auto animate-fade-in">
        {renderContent()}
      </div>
    </main>
  )
}