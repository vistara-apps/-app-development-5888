import React, { useState } from 'react'
import { useLeagueFlow } from '../../context/LeagueFlowContext'
import { Calendar, Plus, MapPin, Clock } from 'lucide-react'
import { format } from 'date-fns'

export default function Schedule() {
  const { state } = useLeagueFlow()
  const [selectedDate, setSelectedDate] = useState(new Date())
  
  const leagueGames = state.games.filter(g => g.leagueId === state.activeLeagueId)
  
  const getTeamName = (teamId) => {
    const team = state.teams.find(t => t.id === teamId)
    return team ? team.name : 'Unknown Team'
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'in_progress':
        return 'bg-yellow-100 text-yellow-800'
      case 'scheduled':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-text-primary">Schedule Management</h2>
          <p className="text-text-secondary">Manage and view all league games</p>
        </div>
        <button className="btn-primary">
          <Plus className="w-4 h-4 mr-2" />
          Add Game
        </button>
      </div>

      {/* Schedule Grid */}
      <div className="card">
        <div className="space-y-4">
          {leagueGames.map((game) => (
            <div key={game.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-gray-50 transition-colors">
              {/* Game Info */}
              <div className="flex items-center space-x-4">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg">
                  <Calendar className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="font-medium text-text-primary">
                      {getTeamName(game.homeTeamId)} vs {getTeamName(game.awayTeamId)}
                    </h3>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(game.status)}`}>
                      {game.status.replace('_', ' ').toUpperCase()}
                    </span>
                  </div>
                  <div className="flex items-center space-x-4 mt-1 text-sm text-text-secondary">
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {format(new Date(game.gameTime), 'MMM dd, yyyy - h:mm a')}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {game.venue}
                    </div>
                  </div>
                </div>
              </div>

              {/* Score */}
              <div className="text-right">
                {game.status !== 'scheduled' && (
                  <div className="text-lg font-semibold text-text-primary">
                    {game.homeScore} - {game.awayScore}
                  </div>
                )}
                {game.status === 'scheduled' && (
                  <div className="text-sm text-text-secondary">
                    Not started
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Auto Schedule Feature */}
      <div className="card">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Automated Scheduling</h3>
        <p className="text-text-secondary mb-4">
          Generate conflict-free schedules automatically based on team availability and venue constraints.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="btn-outline">Configure Rules</button>
          <button className="btn-primary">Generate Schedule</button>
        </div>
      </div>
    </div>
  )
}