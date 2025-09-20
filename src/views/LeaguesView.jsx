import React, { useState } from 'react'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { Modal } from '../components/Modal'
import { Input } from '../components/Input'
import { Table } from '../components/Table'
import { useLeague } from '../contexts/LeagueContext'
import { Plus, Edit, Trash2, Calendar, Users } from 'lucide-react'

export function LeaguesView() {
  const { state, dispatch } = useLeague()
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    sportType: '',
    startDate: '',
    endDate: '',
    registrationDeadline: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch({
      type: 'ADD_LEAGUE',
      payload: { ...formData, status: 'active' }
    })
    setFormData({
      name: '',
      sportType: '',
      startDate: '',
      endDate: '',
      registrationDeadline: ''
    })
    setShowCreateModal(false)
  }

  const tableData = state.leagues.map(league => {
    const teamCount = state.teams.filter(t => t.leagueId === league.id).length
    const playerCount = state.players.filter(p => {
      const team = state.teams.find(t => t.id === p.teamId)
      return team && team.leagueId === league.id
    }).length

    return {
      id: league.id,
      name: league.name,
      sport: league.sportType,
      startDate: new Date(league.startDate).toLocaleDateString(),
      endDate: new Date(league.endDate).toLocaleDateString(),
      teams: teamCount,
      players: playerCount,
      status: league.status
    }
  })

  const tableHeaders = ['League Name', 'Sport', 'Start Date', 'End Date', 'Teams', 'Players', 'Status']

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-text-primary mb-2">Leagues</h1>
          <p className="text-text-secondary">Manage your sports leagues and tournaments</p>
        </div>
        <Button onClick={() => setShowCreateModal(true)}>
          <Plus className="w-4 h-4" />
          Create League
        </Button>
      </div>

      {/* League Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-blue-100">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-text-secondary text-sm font-medium">Active Leagues</p>
              <p className="text-2xl font-semibold text-text-primary">
                {state.leagues.filter(l => l.status === 'active').length}
              </p>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-green-100">
              <Users className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-text-secondary text-sm font-medium">Total Teams</p>
              <p className="text-2xl font-semibold text-text-primary">{state.teams.length}</p>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-purple-100">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-text-secondary text-sm font-medium">Total Players</p>
              <p className="text-2xl font-semibold text-text-primary">{state.players.length}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Leagues Table */}
      <Table
        headers={tableHeaders}
        data={tableData}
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

      {/* Create League Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Create New League"
        className="max-w-lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              League Name
            </label>
            <Input
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter league name"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Sport Type
            </label>
            <select
              value={formData.sportType}
              onChange={(e) => setFormData({ ...formData, sportType: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-border bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              required
            >
              <option value="">Select Sport</option>
              <option value="Soccer">Soccer</option>
              <option value="Basketball">Basketball</option>
              <option value="Baseball">Baseball</option>
              <option value="Tennis">Tennis</option>
              <option value="Volleyball">Volleyball</option>
            </select>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Start Date
              </label>
              <Input
                type="date"
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                End Date
              </label>
              <Input
                type="date"
                value={formData.endDate}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                required
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Registration Deadline
            </label>
            <Input
              type="date"
              value={formData.registrationDeadline}
              onChange={(e) => setFormData({ ...formData, registrationDeadline: e.target.value })}
              required
            />
          </div>
          
          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1">
              Create League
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