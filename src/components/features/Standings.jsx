import React from 'react'
import { useLeagueFlow } from '../../context/LeagueFlowContext'

export default function Standings() {
  const { state } = useLeagueFlow()
  
  const leagueTeams = state.teams.filter(t => t.leagueId === state.activeLeagueId)
  const leagueGames = state.games.filter(g => g.leagueId === state.activeLeagueId && g.status === 'completed')
  
  // Calculate standings
  const standings = leagueTeams.map(team => {
    const teamGames = leagueGames.filter(g => 
      g.homeTeamId === team.id || g.awayTeamId === team.id
    )
    
    let wins = 0
    let losses = 0
    let draws = 0
    let goalsFor = 0
    let goalsAgainst = 0
    
    teamGames.forEach(game => {
      const isHome = game.homeTeamId === team.id
      const teamScore = isHome ? game.homeScore : game.awayScore
      const opponentScore = isHome ? game.awayScore : game.homeScore
      
      goalsFor += teamScore
      goalsAgainst += opponentScore
      
      if (teamScore > opponentScore) wins++
      else if (teamScore < opponentScore) losses++
      else draws++
    })
    
    const points = wins * 3 + draws * 1
    const played = wins + losses + draws
    
    return {
      team,
      played,
      wins,
      draws,
      losses,
      goalsFor,
      goalsAgainst,
      goalDifference: goalsFor - goalsAgainst,
      points
    }
  }).sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points
    if (b.goalDifference !== a.goalDifference) return b.goalDifference - a.goalDifference
    return b.goalsFor - a.goalsFor
  })

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-text-primary mb-6">League Standings</h3>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-2 px-1">#</th>
              <th className="text-left py-2 px-1">Team</th>
              <th className="text-center py-2 px-1">P</th>
              <th className="text-center py-2 px-1">W</th>
              <th className="text-center py-2 px-1">D</th>
              <th className="text-center py-2 px-1">L</th>
              <th className="text-center py-2 px-1">Pts</th>
            </tr>
          </thead>
          <tbody>
            {standings.map((standing, index) => (
              <tr key={standing.team.id} className="border-b border-gray-100">
                <td className="py-2 px-1 font-medium text-text-primary">{index + 1}</td>
                <td className="py-2 px-1">
                  <div className="flex items-center space-x-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: standing.team.color }}
                    ></div>
                    <span className="font-medium text-text-primary truncate">
                      {standing.team.name}
                    </span>
                  </div>
                </td>
                <td className="text-center py-2 px-1 text-text-secondary">{standing.played}</td>
                <td className="text-center py-2 px-1 text-text-secondary">{standing.wins}</td>
                <td className="text-center py-2 px-1 text-text-secondary">{standing.draws}</td>
                <td className="text-center py-2 px-1 text-text-secondary">{standing.losses}</td>
                <td className="text-center py-2 px-1 font-semibold text-text-primary">{standing.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {standings.length === 0 && (
          <div className="text-center py-8 text-text-secondary">
            No games played yet
          </div>
        )}
      </div>
    </div>
  )
}