import React from 'react'
import { useLeagueFlow } from '../../context/LeagueFlowContext'
import { Trophy, Calendar } from 'lucide-react'
import { format } from 'date-fns'

export default function RecentGames() {
  const { state } = useLeagueFlow()
  
  const recentGames = state.games
    .filter(g => g.leagueId === state.activeLeagueId && g.status === 'completed')
    .slice(0, 5)
    
  const getTeamName = (teamId) => {
    const team = state.teams.find(t => t.id === teamId)
    return team ? team.name : 'Unknown Team'
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-text-primary">Recent Games</h3>
        <Trophy className="w-5 h-5 text-accent" />
      </div>
      
      <div className="space-y-4">
        {recentGames.map((game) => (
          <div key={game.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-4">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <div>
                <div className="font-medium text-text-primary">
                  {getTeamName(game.homeTeamId)} vs {getTeamName(game.awayTeamId)}
                </div>
                <div className="text-sm text-text-secondary flex items-center">
                  <Calendar className="w-3 h-3 mr-1" />
                  {format(new Date(game.gameTime), 'MMM dd, yyyy')}
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-semibold text-text-primary">
                {game.homeScore} - {game.awayScore}
              </div>
              <div className="text-sm text-green-600">Final</div>
            </div>
          </div>
        ))}
        
        {recentGames.length === 0 && (
          <div className="text-center py-8 text-text-secondary">
            No completed games yet
          </div>
        )}
      </div>
    </div>
  )
}