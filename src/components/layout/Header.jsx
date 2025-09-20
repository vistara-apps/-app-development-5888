import React from 'react'
import { useLeagueFlow } from '../../context/LeagueFlowContext'
import { Bell, Search } from 'lucide-react'

export default function Header() {
  const { state } = useLeagueFlow()
  const activeLeague = state.leagues.find(l => l.id === state.activeLeagueId)

  return (
    <header className="bg-surface border-b border-border px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Left side */}
        <div className="flex items-center space-x-4">
          <div>
            <h1 className="text-2xl font-semibold text-text-primary">
              {getTabTitle(state.activeTab)}
            </h1>
            {activeLeague && (
              <p className="text-sm text-text-secondary">{activeLeague.name}</p>
            )}
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center space-x-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input
              type="text"
              placeholder="Search..."
              className="input pl-10 w-64"
            />
          </div>

          {/* Notifications */}
          <button className="relative p-2 text-text-secondary hover:text-text-primary">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full"></span>
          </button>

          {/* League Selector */}
          <select 
            value={state.activeLeagueId}
            onChange={(e) => dispatch({ type: 'SET_ACTIVE_LEAGUE', payload: parseInt(e.target.value) })}
            className="input w-48"
          >
            {state.leagues.map(league => (
              <option key={league.id} value={league.id}>
                {league.name}
              </option>
            ))}
          </select>
        </div>
      </div>
    </header>
  )
}

function getTabTitle(tab) {
  const titles = {
    dashboard: 'Dashboard',
    schedule: 'Schedule Management',
    teams: 'Teams & Players',
    live: 'Live Scoring',
    communication: 'Communication Hub',
    settings: 'Settings'
  }
  return titles[tab] || 'Dashboard'
}