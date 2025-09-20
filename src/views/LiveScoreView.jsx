import React, { useState } from 'react'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { Input } from '../components/Input'
import { useLeague } from '../contexts/LeagueContext'
import { Activity, Play, Pause, RotateCcw, Plus, Minus } from 'lucide-react'

export function LiveScoreView() {
  const { state, dispatch } = useLeague()
  const [selectedGame, setSelectedGame] = useState(null)
  const [homeScore, setHomeScore] = useState(0)
  const [awayScore, setAwayScore] = useState(0)
  const [isLive, setIsLive] = useState(false)

  const activeGames = state.games.filter(g => g.status === 'scheduled' || g.status === 'in_progress')

  const selectGame = (game) => {
    setSelectedGame(game)
    setHomeScore(game.homeScore || 0)
    setAwayScore(game.awayScore || 0)
    setIsLive(game.status === 'in_progress')
  }

  const updateScore = () => {
    if (!selectedGame) return
    
    dispatch({
      type: 'UPDATE_GAME_SCORE',
      payload: {
        gameId: selectedGame.id,
        scores: {
          homeScore,
          awayScore
        }
      }
    })
    
    // Update local state to reflect the change
    setSelectedGame(prev => ({
      ...prev,
      homeScore,
      awayScore,
      status: 'in_progress'
    }))
  }

  const toggleLive = () => {
    setIsLive(!isLive)
    if (!isLive) {
      updateScore()
    }
  }

  const adjustScore = (team, delta) => {
    if (team === 'home') {
      const newScore = Math.max(0, homeScore + delta)
      setHomeScore(newScore)
    } else {
      const newScore = Math.max(0, awayScore + delta)
      setAwayScore(newScore)
    }
    
    if (isLive) {
      updateScore()
    }
  }

  const resetScores = () => {
    setHomeScore(0)
    setAwayScore(0)
    if (isLive) {
      updateScore()
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-text-primary mb-2">Live Score Tracking</h1>
          <p className="text-text-secondary">Real-time score updates for active games</p>
        </div>
        <div className="flex items-center gap-2">
          <Activity className={`w-5 h-5 ${isLive ? 'text-red-500 animate-pulse' : 'text-gray-400'}`} />
          <span className={`text-sm font-medium ${isLive ? 'text-red-500' : 'text-gray-500'}`}>
            {isLive ? 'LIVE' : 'OFFLINE'}
          </span>
        </div>
      </div>

      {/* Game Selection */}
      <Card>
        <h2 className="text-lg font-semibold text-text-primary mb-4">Select Game to Track</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {activeGames.map(game => {
            const homeTeam = state.teams.find(t => t.id === game.homeTeamId)
            const awayTeam = state.teams.find(t => t.id === game.awayTeamId)
            const gameDate = new Date(game.gameTime)
            const isSelected = selectedGame?.id === game.id
            
            return (
              <button
                key={game.id}
                onClick={() => selectGame(game)}
                className={`p-4 rounded-lg border text-left transition-all duration-150 ${
                  isSelected 
                    ? 'border-primary bg-blue-50' 
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <div className="font-medium text-text-primary mb-1">
                  {homeTeam?.name} vs {awayTeam?.name}
                </div>
                <div className="text-sm text-text-secondary mb-2">
                  {gameDate.toLocaleDateString()} at {gameDate.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-text-secondary">{game.venue}</span>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    game.status === 'in_progress' 
                      ? 'bg-red-100 text-red-800' 
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {game.status === 'in_progress' ? 'Live' : 'Scheduled'}
                  </span>
                </div>
              </button>
            )
          })}
        </div>
        
        {activeGames.length === 0 && (
          <div className="text-center py-8 text-text-secondary">
            <Activity className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No active games to track</p>
            <p className="text-sm mt-1">Check the schedule for upcoming games</p>
          </div>
        )}
      </Card>

      {/* Score Tracking Interface */}
      {selectedGame && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Score Controls */}
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-text-primary">Score Control</h2>
              <Button
                onClick={toggleLive}
                variant={isLive ? 'destructive' : 'accent'}
                className="flex items-center gap-2"
              >
                {isLive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {isLive ? 'Stop Live' : 'Go Live'}
              </Button>
            </div>

            <div className="space-y-6">
              {/* Teams and Scores */}
              <div className="grid grid-cols-2 gap-6">
                {/* Home Team */}
                <div className="text-center">
                  <div className="mb-4">
                    <h3 className="font-semibold text-text-primary mb-1">
                      {state.teams.find(t => t.id === selectedGame.homeTeamId)?.name}
                    </h3>
                    <span className="text-sm text-text-secondary">Home</span>
                  </div>
                  
                  <div className="mb-4">
                    <div className="text-4xl font-bold text-text-primary mb-2">{homeScore}</div>
                    <div className="flex justify-center gap-2">
                      <Button 
                        size="sm" 
                        variant="outline" 
                        onClick={() => adjustScore('home', -1)}
                        disabled={homeScore === 0}
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <Button 
                        size="sm" 
                        onClick={() => adjustScore('home', 1)}
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Away Team */}
                <div className="text-center">
                  <div className="mb-4">
                    <h3 className="font-semibold text-text-primary mb-1">
                      {state.teams.find(t => t.id === selectedGame.awayTeamId)?.name}
                    </h3>
                    <span className="text-sm text-text-secondary">Away</span>
                  </div>
                  
                  <div className="mb-4">
                    <div className="text-4xl font-bold text-text-primary mb-2">{awayScore}</div>
                    <div className="flex justify-center gap-2">
                      <Button 
                        size="sm" 
                        variant="outline" 
                        onClick={() => adjustScore('away', -1)}
                        disabled={awayScore === 0}
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <Button 
                        size="sm" 
                        onClick={() => adjustScore('away', 1)}
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Manual Score Input */}
              <div className="border-t border-border pt-6">
                <h4 className="font-medium text-text-primary mb-3">Manual Score Entry</h4>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-1">Home Score</label>
                    <Input
                      type="number"
                      min="0"
                      value={homeScore}
                      onChange={(e) => setHomeScore(parseInt(e.target.value) || 0)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-1">Away Score</label>
                    <Input
                      type="number"
                      min="0"
                      value={awayScore}
                      onChange={(e) => setAwayScore(parseInt(e.target.value) || 0)}
                    />
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <Button onClick={updateScore} className="flex-1">
                    Update Score
                  </Button>
                  <Button variant="outline" onClick={resetScores}>
                    <RotateCcw className="w-4 h-4" />
                    Reset
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Game Info */}
          <Card>
            <h2 className="text-xl font-semibold text-text-primary mb-4">Game Information</h2>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-text-secondary">Venue</label>
                <p className="text-text-primary">{selectedGame.venue}</p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-text-secondary">Date & Time</label>
                <p className="text-text-primary">
                  {new Date(selectedGame.gameTime).toLocaleDateString()} at{' '}
                  {new Date(selectedGame.gameTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                </p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-text-secondary">Status</label>
                <p className={`font-medium ${
                  selectedGame.status === 'in_progress' ? 'text-red-600' : 'text-blue-600'
                }`}>
                  {selectedGame.status === 'in_progress' ? 'In Progress' : 'Scheduled'}
                </p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-text-secondary">League</label>
                <p className="text-text-primary">
                  {state.leagues.find(l => l.id === selectedGame.leagueId)?.name}
                </p>
              </div>
            </div>

            {/* Live Updates */}
            {isLive && (
              <div className="mt-6 p-4 bg-red-50 rounded-lg border border-red-200">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                  <span className="font-medium text-red-800">Live Updates Active</span>
                </div>
                <p className="text-sm text-red-700">
                  Score changes are automatically saved and broadcast to all viewers.
                </p>
              </div>
            )}
          </Card>
        </div>
      )}
    </div>
  )
}