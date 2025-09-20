import React from 'react'
import { useLeagueFlow } from '../../context/LeagueFlowContext'
import { Clock, MapPin } from 'lucide-react'
import { format } from 'date-fns'

export default function UpcomingGames() {
  const { state } = useLeagueFlow()
  
  const upcomingGames = state.games
    .filter(g => g.leagueId === state.activeLeagueId && g.status === 'scheduled')
    .slice(0, 6)
    
  const getTeamName = (teamId) => {
    const team = state.teams.find(t => t.id === teamId)
    return team ? team.name : 'Unknown Team'
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-text-primary">Upcoming Games</h3>
        <Clock className="w-5 h-5 text-primary" />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {upcomingGames.map((game) => (
          <div key={game.id} className="p-4 border border-border rounded-lg hover:shadow-sm transition-shadow">
            <div className="text-center mb-3">
              <div className="font-medium text-text-primary mb-1">
                {getTeamName(game.homeTeamId)} vs {getTeamName(game.awayTeamId)}
              </div>
              <div className="text-sm text-text-secondary flex items-center justify-center">
                <Clock className="w-3 h-3 mr-1" />
                {format(new Date(game.gameTime), 'MMM dd, h:mm a')}
              </div>
            </div>
            <div className="text-center">
              <div className="text-sm text-text-secondary flex items-center justify-center">
                <MapPin className="w-3 h-3 mr-1" />
                {game.venue}
              </div>
            </div>
          </div>
        ))}
        
        {upcomingGames.length === 0 && (
          <div className="col-span-full text-center py-8 text-text-secondary">
            No upcoming games scheduled
          </div>
        )}
      </div>
    </div>
  )
}