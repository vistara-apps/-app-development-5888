import React, { useState } from 'react'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { Modal } from '../components/Modal'
import { Input } from '../components/Input'
import { Table } from '../components/Table'
import { useLeague } from '../contexts/LeagueContext'
import { Plus, Edit, Trash2, User, UserCheck, DollarSign } from 'lucide-react'

export function PlayersView() {
  const { state, dispatch } = useLeague()
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    teamId: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch({
      type: 'ADD_PLAYER',
      payload: { 
        ...formData, 
        isPaid: false,
        registrationDate: new Date().toISOString()
      }
    })
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phoneNumber: '',
      teamId: ''
    })
    setShowCreateModal(false)
  }

  const tableData = state.players.map(player => {
    const team = state.teams.find(t => t.id === player.teamId)
    const league = team ? state.leagues.find(l => l.id === team.leagueId) : null
    
    return {
      id: player.id,
      name: `${player.firstName} ${player.lastName}`,
      email: player.email,
      phone: player.phoneNumber,
      team: team?.name || 'Unassigned',
      league: league?.name || 'N/A',
      isPaid: player.isPaid,
      registrationDate: new Date(player.registrationDate).toLocaleDateString()
    }
  })

  const tableHeaders = ['Name', 'Email', 'Phone', 'Team', 'League', 'Payment Status', 'Registration Date']

  const paidPlayers = state.players.filter(p => p.isPaid).length
  const unpaidPlayers = state.players.filter(p => !p.isPaid).length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-text-primary mb-2">Players</h1>
          <p className="text-text-secondary">Manage player registrations and payments</p>
        </div>
        <Button onClick={() => setShowCreateModal(true)}>
          <Plus className="w-4 h-4" />
          Register Player
        </Button>
      </div>

      {/* Player Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-blue-100">
              <User className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-text-secondary text-sm font-medium">Total Players</p>
              <p className="text-2xl font-semibold text-text-primary">{state.players.length}</p>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-green-100">
              <UserCheck className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-text-secondary text-sm font-medium">Paid Players</p>
              <p className="text-2xl font-semibold text-text-primary">{paidPlayers}</p>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-orange-100">
              <DollarSign className="w-6 h-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-text-secondary text-sm font-medium">Pending Payment</p>
              <p className="text-2xl font-semibold text-text-primary">{unpaidPlayers}</p>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-purple-100">
              <DollarSign className="w-6 h-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-text-secondary text-sm font-medium">Payment Rate</p>
              <p className="text-2xl font-semibold text-text-primary">
                {state.players.length > 0 ? Math.round((paidPlayers / state.players.length) * 100) : 0}%
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Players Table */}
      <Table
        headers={tableHeaders}
        data={tableData.map(player => ({
          ...player,
          isPaid: (
            <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
              player.isPaid 
                ? 'bg-green-100 text-green-800' 
                : 'bg-red-100 text-red-800'
            }`}>
              {player.isPaid ? 'Paid' : 'Pending'}
            </span>
          )
        }))}
        actions={(row) => (
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              <Edit className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        )}
      />

      {/* Register Player Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Register New Player"
        className="max-w-lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                First Name
              </label>
              <Input
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                placeholder="First name"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Last Name
              </label>
              <Input
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                placeholder="Last name"
                required
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Email Address
            </label>
            <Input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="player@example.com"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Phone Number
            </label>
            <Input
              value={formData.phoneNumber}
              onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
              placeholder="+1-555-0123"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Team (Optional)
            </label>
            <select
              value={formData.teamId}
              onChange={(e) => setFormData({ ...formData, teamId: parseInt(e.target.value) || '' })}
              className="w-full px-3 py-2 rounded-lg border border-border bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            >
              <option value="">No team assigned</option>
              {state.teams.map(team => {
                const league = state.leagues.find(l => l.id === team.leagueId)
                return (
                  <option key={team.id} value={team.id}>
                    {team.name} ({league?.name})
                  </option>
                )
              })}
            </select>
          </div>
          
          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1">
              Register Player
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