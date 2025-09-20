import React, { useState } from 'react'
import { AppShell } from './components/AppShell'
import { LeagueProvider } from './contexts/LeagueContext'
import { DashboardView } from './views/DashboardView'
import { LeaguesView } from './views/LeaguesView'
import { TeamsView } from './views/TeamsView'
import { PlayersView } from './views/PlayersView'
import { ScheduleView } from './views/ScheduleView'
import { LiveScoreView } from './views/LiveScoreView'
import { CommunicationView } from './views/CommunicationView'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardView />
      case 'leagues':
        return <LeaguesView />
      case 'teams':
        return <TeamsView />
      case 'players':
        return <PlayersView />
      case 'schedule':
        return <ScheduleView />
      case 'live-score':
        return <LiveScoreView />
      case 'communication':
        return <CommunicationView />
      default:
        return <DashboardView />
    }
  }

  return (
    <LeagueProvider>
      <AppShell currentView={currentView} onViewChange={setCurrentView}>
        {renderView()}
      </AppShell>
    </LeagueProvider>
  )
}

export default App