import React, { useState } from 'react'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { useLeague } from '../contexts/LeagueContext'
import { Calendar, Clock, MapPin, Users, Plus, Zap } from 'lucide-react'

export function ScheduleView() {
  const { state, dispatch } = useLeague()
  const [selectedLeague, setSelectedLeague] = useState(state.leagues[0]?.id || null)

  const generateAutomaticSchedule = () => {
    if (!selectedLeague) return

    const leagueTeams = state.teams.filter(t => t.leagueId === selectedLeague)
    if (leagueTeams.length < 2) return

    const newGames = []
    const venues = ['Central Park Field A', 'Central Park Field B', 'Sports Complex 1', 'Sports Complex 2']
    
    // Generate round-robin schedule
    for (let i = 0; i < leagueTeams.length; i++) {
      for (let j = i + 1; j < leagueTeams.length; j++) {
        const gameDate = new Date()
        gameDate.setDate(gameDate.getDate() + newGames.length * 7) // Weekly games
        gameDate.setHours(14 + (newGames.length % 3) * 2, 0, 0, 0) // 2PM, 4PM, or 6PM

        newGames.push({
          id: Date.now() + newGames.length,
          leagueId: selectedLeague,
          homeTeamId: leagueTeams[i].id,
          awayTeamId: leagueTeams[j].id,
          venue: venues[newGames.length % venues.length],
          gameTime: gameDate.toISOString(),
          homeScore: null,
          awayScore: null,
          status: 'scheduled'
        })
      }
    }

    dispatch({
      type: 'GENERATE_SCHEDULE',
      payload: newGames
    })
  }

  const leagueGames = state.games.filter(g => g.leagueId === selectedLeague)
  const upcomingGames = leagueGames.filter(g => g.status === 'scheduled')
  const completedGames = leagueGames.filter(g => g.status === 'completed')

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-text-primary mb-2">Schedule</h1>
          <p className="text-text-secondary">Automated scheduling and game management</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={generateAutomaticSchedule}>
            <Zap className="w-4 h-4" />
            Auto Generate
          </Button>
          <Button>
            <Plus className="w-4 h-4" />
            Add Game
          </Button>
        </div>
      </div>

      {/* League Selector */}
      <Card>
        <div className="flex items-center gap-4">
          <label className="text-sm font-medium text-text-primary">Select League:</label>
          <select
            value={selectedLeague || ''}
            onChange={(e) => setSelectedLeague(parseInt(e.target.value))}
            className="px-3 py-2 rounded-lg border border-border bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          >
            <option value="">Choose a league</option>
            {state.leagues.map(league => (
              <option key={league.id} value={league.id}>
                {league.name}
              </option>
            ))}
          </select>
          <div className="ml-auto text-sm text-text-secondary">
            {leagueGames.length} total games scheduled
          </div>
        </div>
      </Card>

      {/* Schedule Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-blue-100">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-text-secondary text-sm font-medium">Upcoming Games</p>
              <p className="text-2xl font-semibold text-text-primary">{upcomingGames.length}</p>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-green-100">
              <Users className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-text-secondary text-sm font-medium">Completed Games</p>
              <p className="text-2xl font-semibold text-text-primary">{completedGames.length}</p>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-purple-100">
              <Clock className="w-6 h-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-text-secondary text-sm font-medium">This Week</p>
              <p className="text-2xl font-semibold text-text-primary">
                {upcomingGames.filter(game => {
                  const gameDate = new Date(game.gameTime)
                  const today = new Date()
                  const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000)
                  return gameDate >= today && gameDate <= weekFromNow
                }).length}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {selectedLeague && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Upcoming Games */}
          <Card>
            <h2 className="text-xl font-semibold text-text-primary mb-4">Upcoming Games</h2>
            <div className="space-y-4">
              {upcomingGames.slice(0, 5).map(game => {
                const homeTeam = state.teams.find(t => t.id === game.homeTeamId)
                const awayTeam = state.teams.find(t => t.id === game.awayTeamId)
                const gameDate = new Date(game.gameTime)
                
                return (
                  <div key={game.id} className="border border-border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <div className="font-medium text-text-primary">
                        {homeTeam?.name} vs {awayTeam?.name}
                      </div>
                      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                        Scheduled
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-text-secondary">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {gameDate.toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {gameDate.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {game.venue}
                      </div>
                    </div>
                  </div>
                )
              })}
              {upcomingGames.length === 0 && (
                <div className="text-center py-8 text-text-secondary">
                  <Calendar className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No upcoming games scheduled</p>
                  <p className="text-sm mt-1">Use Auto Generate to create a schedule</p>
                </div>
              )}
            </div>
          </Card>

          {/* Recent Results */}
          <Card>
            <h2 className="text-xl font-semibold text-text-primary mb-4">Recent Results</h2>
            <div className="space-y-4">
              {completedGames.slice(-5).reverse().map(game => {
                const homeTeam = state.teams.find(t => t.id === game.homeTeamId)
                const awayTeam = state.teams.find(t => t.id === game.awayTeamId)
                const gameDate = new Date(game.gameTime)
                
                return (
                  <div key={game.id} className="border border-border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="font-medium text-text-primary">
                        {homeTeam?.name} vs {awayTeam?.name}
                      </div>
                      <div className="font-semibold text-text-primary">
                        {game.homeScore} - {game.awayScore}
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-text-secondary">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {gameDate.toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {game.venue}
                      </div>
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full ml-auto">
                        Completed
                      </span>
                    </div>
                  </div>
                )
              })}
              {completedGames.length === 0 && (
                <div className="text-center py-8 text-text-secondary">
                  <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No completed games yet</p>
                  <p className="text-sm mt-1">Results will appear here after games</p>
                </div>
              )}
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}