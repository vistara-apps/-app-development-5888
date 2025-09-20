import React from 'react'
import { useLeagueFlow } from '../../context/LeagueFlowContext'
import StatsCard from '../ui/StatsCard'
import RecentGames from '../features/RecentGames'
import UpcomingGames from '../features/UpcomingGames'
import Standings from '../features/Standings'
import { Users, Calendar, Trophy, DollarSign } from 'lucide-react'

export default function Dashboard() {
  const { state } = useLeagueFlow()
  
  // Calculate stats for active league
  const activeLeague = state.leagues.find(l => l.id === state.activeLeagueId)
  const leagueTeams = state.teams.filter(t => t.leagueId === state.activeLeagueId)
  const leaguePlayers = state.players.filter(p => 
    leagueTeams.some(t => t.id === p.teamId)
  )
  const leagueGames = state.games.filter(g => g.leagueId === state.activeLeagueId)
  const completedGames = leagueGames.filter(g => g.status === 'completed')
  const paidPlayers = leaguePlayers.filter(p => p.isPaid)

  const stats = [
    {
      title: 'Total Teams',
      value: leagueTeams.length,
      icon: Users,
      color: 'bg-blue-500'
    },
    {
      title: 'Total Players',
      value: leaguePlayers.length,
      icon: Users,
      color: 'bg-green-500'
    },
    {
      title: 'Games Played',
      value: completedGames.length,
      icon: Trophy,
      color: 'bg-purple-500'
    },
    {
      title: 'Payment Rate',
      value: `${Math.round((paidPlayers.length / leaguePlayers.length) * 100)}%`,
      icon: DollarSign,
      color: 'bg-yellow-500'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Games */}
        <div className="lg:col-span-2">
          <RecentGames />
        </div>
        
        {/* Standings */}
        <div>
          <Standings />
        </div>
      </div>

      {/* Upcoming Games */}
      <div>
        <UpcomingGames />
      </div>
    </div>
  )
}