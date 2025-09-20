import React, { useState } from 'react'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { Modal } from '../components/Modal'
import { Input } from '../components/Input'
import { Table } from '../components/Table'
import { useLeague } from '../contexts/LeagueContext'
import { Plus, Edit, Trash2, Users, Shield } from 'lucide-react'

export function TeamsView() {
  const { state, dispatch } = useLeague()
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    leagueId: '',
    color: '#3B82F6'
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch({
      type: 'ADD_TEAM',
      payload: { ...formData, logoUrl: null, playerCount: 0 }
    })
    setFormData({ name: '', leagueId: '', color: '#3B82F6' })
    setShowCreateModal(false)
  }

  const tableData = state.teams.map(team => {
    const league = state.leagues.find(l => l.id === team.leagueId)
    const playerCount = state.players.filter(p => p.teamId === team.id).length
    
    return {
      id: team.id,
      name: team.name,
      league: league?.name || 'Unknown',
      players: playerCount,
      color: team.color,
      status: playerCount > 0 ? 'Active' : 'Inactive'
    }
  })

  const tableHeaders = ['Team Name', 'League', 'Players', 'Color', 'Status']

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-text-primary mb-2">Teams</h1>
          <p className="text-text-secondary">Manage teams across all your leagues</p>
        </div>
        <Button onClick={() => setShowCreateModal(true)}>
          <Plus className="w-4 h-4" />
          Add Team
        </Button>
      </div>

      {/* Team Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-blue-100">
              <Shield className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-text-secondary text-sm font-medium">Total Teams</p>
              <p className="text-2xl font-semibold text-text-primary">{state.teams.length}</p>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-green-100">
              <Users className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-text-secondary text-sm font-medium">Active Teams</p>
              <p className="text-2xl font-semibold text-text-primary">
                {state.teams.filter(team => 
                  state.players.some(player => player.teamId === team.id)
                ).length}
              </p>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-purple-100">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-text-secondary text-sm font-medium">Avg Players/Team</p>
              <p className="text-2xl font-semibold text-text-primary">
                {state.teams.length > 0 ? Math.round(state.players.length / state.teams.length) : 0}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Teams Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {state.teams.map(team => {
          const league = state.leagues.find(l => l.id === team.leagueId)
          const playerCount = state.players.filter(p => p.teamId === team.id).length
          
          return (
            <Card key={team.id} className="hover:shadow-lg transition-shadow duration-200">
              <div className="flex items-center gap-4 mb-4">
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-semibold"
                  style={{ backgroundColor: team.color }}
                >
                  {team.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-semibold text-text-primary">{team.name}</h3>
                  <p className="text-sm text-text-secondary">{league?.name}</p>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Players:</span>
                  <span className="font-medium text-text-primary">{playerCount}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Status:</span>
                  <span className={`font-medium ${playerCount > 0 ? 'text-green-600' : 'text-gray-500'}`}>
                    {playerCount > 0 ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
              
              <div className="flex gap-2 mt-4">
                <Button variant="outline" size="sm" className="flex-1">
                  <Edit className="w-3 h-3" />
                  Edit
                </Button>
                <Button variant="ghost" size="sm">
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Create Team Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Add New Team"
        className="max-w-lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Team Name
            </label>
            <Input
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter team name"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              League
            </label>
            <select
              value={formData.leagueId}
              onChange={(e) => setFormData({ ...formData, leagueId: parseInt(e.target.value) })}
              className="w-full px-3 py-2 rounded-lg border border-border bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              required
            >
              <option value="">Select League</option>
              {state.leagues.map(league => (
                <option key={league.id} value={league.id}>
                  {league.name}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Team Color
            </label>
            <div className="flex gap-3">
              <input
                type="color"
                value={formData.color}
                onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                className="w-12 h-10 rounded-lg border border-border"
              />
              <Input
                value={formData.color}
                onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                placeholder="#3B82F6"
                className="flex-1"
              />
            </div>
          </div>
          
          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1">
              Add Team
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowCreateModal(false)}
              className="flex-1"
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}