import React from 'react'
import { Card } from '../components/Card'
import { useLeague } from '../contexts/LeagueContext'
import { Trophy, Users, Calendar, Activity, TrendingUp, Clock } from 'lucide-react'

export function DashboardView() {
  const { state } = useLeague()
  
  const stats = [
    {
      title: 'Active Leagues',
      value: state.leagues.filter(l => l.status === 'active').length,
      icon: Trophy,
      color: 'text-blue-600',
      bg: 'bg-blue-100'
    },
    {
      title: 'Total Teams',
      value: state.teams.length,
      icon: Users,
      color: 'text-green-600',
      bg: 'bg-green-100'
    },
    {
      title: 'Registered Players',
      value: state.players.filter(p => p.isPaid).length,
      icon: Activity,
      color: 'text-purple-600',
      bg: 'bg-purple-100'
    },
    {
      title: 'Upcoming Games',
      value: state.games.filter(g => g.status === 'scheduled').length,
      icon: Calendar,
      color: 'text-orange-600',
      bg: 'bg-orange-100'
    }
  ]

  const recentGames = state.games
    .filter(g => g.status === 'completed')
    .slice(0, 3)
    .map(game => {
      const homeTeam = state.teams.find(t => t.id === game.homeTeamId)
      const awayTeam = state.teams.find(t => t.id === game.awayTeamId)
      return { ...game, homeTeam, awayTeam }
    })

  const upcomingGames = state.games
    .filter(g => g.status === 'scheduled')
    .slice(0, 3)
    .map(game => {
      const homeTeam = state.teams.find(t => t.id === game.homeTeamId)
      const awayTeam = state.teams.find(t => t.id === game.awayTeamId)
      return { ...game, homeTeam, awayTeam }
    })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-text-primary mb-2">Dashboard</h1>
        <p className="text-text-secondary">Welcome back! Here's what's happening in your leagues.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="flex items-center">
                <div className={`p-3 rounded-lg ${stat.bg}`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div className="ml-4">
                  <p className="text-text-secondary text-sm font-medium">{stat.title}</p>
                  <p className="text-2xl font-semibold text-text-primary">{stat.value}</p>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Games */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-text-primary">Recent Games</h2>
            <TrendingUp className="w-5 h-5 text-text-secondary" />
          </div>
          <div className="space-y-3">
            {recentGames.map(game => (
              <div key={game.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="text-sm">
                    <div className="font-medium text-text-primary">
                      {game.homeTeam?.name} vs {game.awayTeam?.name}
                    </div>
                    <div className="text-text-secondary">
                      {new Date(game.gameTime).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-text-primary">
                    {game.homeScore} - {game.awayScore}
                  </div>
                  <div className="text-xs text-green-600">Completed</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Upcoming Games */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-text-primary">Upcoming Games</h2>
            <Clock className="w-5 h-5 text-text-secondary" />
          </div>
          <div className="space-y-3">
            {upcomingGames.map(game => (
              <div key={game.id} className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="text-sm">
                    <div className="font-medium text-text-primary">
                      {game.homeTeam?.name} vs {game.awayTeam?.name}
                    </div>
                    <div className="text-text-secondary">
                      {new Date(game.gameTime).toLocaleDateString()} at {new Date(game.gameTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-medium text-text-primary">{game.venue}</div>
                  <div className="text-xs text-blue-600">Scheduled</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Activity Chart Placeholder */}
      <Card>
        <h2 className="text-xl font-semibold text-text-primary mb-4">League Activity</h2>
        <div className="h-64 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <TrendingUp className="w-12 h-12 text-blue-400 mx-auto mb-3" />
            <p className="text-text-secondary">Activity chart would be integrated here</p>
            <p className="text-sm text-text-secondary mt-1">Connect with analytics service for detailed insights</p>
          </div>
        </div>
      </Card>
    </div>
  )
}