import React, { useState } from 'react'
import { useLeagueFlow } from '../../context/LeagueFlowContext'
import { Users, Plus, CreditCard, User } from 'lucide-react'
import PlayerRegistrationModal from '../features/PlayerRegistrationModal'

export default function Teams() {
  const { state, dispatch } = useLeagueFlow()
  const [showRegistrationModal, setShowRegistrationModal] = useState(false)
  
  const leagueTeams = state.teams.filter(t => t.leagueId === state.activeLeagueId)
  
  const getTeamPlayers = (teamId) => {
    return state.players.filter(p => p.teamId === teamId)
  }

  const handlePaymentUpdate = (playerId, isPaid) => {
    dispatch({
      type: 'UPDATE_PLAYER_PAYMENT',
      payload: { playerId, isPaid }
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-text-primary">Teams & Players</h2>
          <p className="text-text-secondary">Manage team rosters and player registrations</p>
        </div>
        <button 
          onClick={() => setShowRegistrationModal(true)}
          className="btn-primary"
        >
          <Plus className="w-4 h-4 mr-2" />
          Register Player
        </button>
      </div>

      {/* Teams Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {leagueTeams.map((team) => {
          const players = getTeamPlayers(team.id)
          const paidPlayers = players.filter(p => p.isPaid)
          
          return (
            <div key={team.id} className="card">
              {/* Team Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-12 h-12 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: team.color }}
                  >
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-primary">{team.name}</h3>
                    <p className="text-sm text-text-secondary">
                      {players.length} players • {paidPlayers.length} paid
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-text-secondary">Payment Rate</div>
                  <div className="text-lg font-semibold text-text-primary">
                    {players.length > 0 ? Math.round((paidPlayers.length / players.length) * 100) : 0}%
                  </div>
                </div>
              </div>

              {/* Players List */}
              <div className="space-y-3">
                {players.map((player) => (
                  <div key={player.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-gray-600" />
                      </div>
                      <div>
                        <div className="font-medium text-text-primary">
                          {player.firstName} {player.lastName}
                        </div>
                        <div className="text-sm text-text-secondary">{player.email}</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handlePaymentUpdate(player.id, !player.isPaid)}
                        className={`flex items-center px-3 py-1 text-xs rounded-full ${
                          player.isPaid
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        <CreditCard className="w-3 h-3 mr-1" />
                        {player.isPaid ? 'Paid' : 'Unpaid'}
                      </button>
                    </div>
                  </div>
                ))}
                
                {players.length === 0 && (
                  <div className="text-center py-6 text-text-secondary">
                    No players registered yet
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Registration Modal */}
      {showRegistrationModal && (
        <PlayerRegistrationModal
          teams={leagueTeams}
          onClose={() => setShowRegistrationModal(false)}
        />
      )}
    </div>
  )
}