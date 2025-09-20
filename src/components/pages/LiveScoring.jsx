import React, { useState } from 'react'
import { useLeagueFlow } from '../../context/LeagueFlowContext'
import { Trophy, Play, Pause, Plus, Minus } from 'lucide-react'

export default function LiveScoring() {
  const { state, dispatch } = useLeagueFlow()
  const [selectedGameId, setSelectedGameId] = useState(null)
  const [homeScore, setHomeScore] = useState(0)
  const [awayScore, setAwayScore] = useState(0)
  
  const activeGames = state.games.filter(g => 
    g.leagueId === state.activeLeagueId && 
    (g.status === 'scheduled' || g.status === 'in_progress')
  )
  
  const getTeamName = (teamId) => {
    const team = state.teams.find(t => t.id === teamId)
    return team ? team.name : 'Unknown Team'
  }

  const handleGameSelect = (game) => {
    setSelectedGameId(game.id)
    setHomeScore(game.homeScore)
    setAwayScore(game.awayScore)
  }

  const updateScore = (type, operation) => {
    if (type === 'home') {
      const newScore = operation === 'add' ? homeScore + 1 : Math.max(0, homeScore - 1)
      setHomeScore(newScore)
    } else {
      const newScore = operation === 'add' ? awayScore + 1 : Math.max(0, awayScore - 1)
      setAwayScore(newScore)
    }
  }

  const saveScore = () => {
    if (selectedGameId) {
      dispatch({
        type: 'UPDATE_GAME_SCORE',
        payload: {
          gameId: selectedGameId,
          homeScore,
          awayScore
        }
      })
    }
  }

  const selectedGame = state.games.find(g => g.id === selectedGameId)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-text-primary">Live Scoring</h2>
          <p className="text-text-secondary">Track scores and stats in real-time</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Game Selection */}
        <div className="card">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Active Games</h3>
          <div className="space-y-3">
            {activeGames.map((game) => (
              <button
                key={game.id}
                onClick={() => handleGameSelect(game)}
                className={`w-full text-left p-3 rounded-lg border transition-colors ${
                  selectedGameId === game.id
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:bg-gray-50'
                }`}
              >
                <div className="font-medium text-text-primary">
                  {getTeamName(game.homeTeamId)} vs {getTeamName(game.awayTeamId)}
                </div>
                <div className="text-sm text-text-secondary">
                  {game.status === 'in_progress' ? 'In Progress' : 'Scheduled'}
                </div>
                {game.status !== 'scheduled' && (
                  <div className="text-sm font-medium text-primary">
                    {game.homeScore} - {game.awayScore}
                  </div>
                )}
              </button>
            ))}
            
            {activeGames.length === 0 && (
              <div className="text-center py-6 text-text-secondary">
                No active games
              </div>
            )}
          </div>
        </div>

        {/* Score Control */}
        <div className="lg:col-span-2">
          {selectedGame ? (
            <div className="card">
              <div className="text-center mb-6">
                <h3 className="text-xl font-semibold text-text-primary mb-2">
                  {getTeamName(selectedGame.homeTeamId)} vs {getTeamName(selectedGame.awayTeamId)}
                </h3>
                <div className="flex items-center justify-center space-x-2">
                  <span className={`px-3 py-1 text-sm rounded-full ${
                    selectedGame.status === 'in_progress' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {selectedGame.status === 'in_progress' ? 'Live' : 'Scheduled'}
                  </span>
                </div>
              </div>

              {/* Score Display */}
              <div className="grid grid-cols-2 gap-8 mb-8">
                {/* Home Team */}
                <div className="text-center">
                  <h4 className="text-lg font-medium text-text-primary mb-4">
                    {getTeamName(selectedGame.homeTeamId)}
                  </h4>
                  <div className="text-6xl font-bold text-text-primary mb-4">
                    {homeScore}
                  </div>
                  <div className="flex justify-center space-x-2">
                    <button
                      onClick={() => updateScore('home', 'subtract')}
                      className="btn-outline p-2"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => updateScore('home', 'add')}
                      className="btn-primary p-2"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Away Team */}
                <div className="text-center">
                  <h4 className="text-lg font-medium text-text-primary mb-4">
                    {getTeamName(selectedGame.awayTeamId)}
                  </h4>
                  <div className="text-6xl font-bold text-text-primary mb-4">
                    {awayScore}
                  </div>
                  <div className="flex justify-center space-x-2">
                    <button
                      onClick={() => updateScore('away', 'subtract')}
                      className="btn-outline p-2"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => updateScore('away', 'add')}
                      className="btn-primary p-2"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-center space-x-4">
                <button onClick={saveScore} className="btn-primary">
                  <Trophy className="w-4 h-4 mr-2" />
                  Update Score
                </button>
                {selectedGame.status === 'scheduled' && (
                  <button className="btn-outline">
                    <Play className="w-4 h-4 mr-2" />
                    Start Game
                  </button>
                )}
                {selectedGame.status === 'in_progress' && (
                  <button className="btn-outline">
                    <Pause className="w-4 h-4 mr-2" />
                    End Game
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="card">
              <div className="text-center py-12">
                <Trophy className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-text-primary mb-2">
                  Select a Game
                </h3>
                <p className="text-text-secondary">
                  Choose an active game from the list to start scoring
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}