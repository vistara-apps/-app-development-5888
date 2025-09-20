import React, { useState } from 'react'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { Input } from '../components/Input'
import { Modal } from '../components/Modal'
import { useLeague } from '../contexts/LeagueContext'
import { MessageSquare, Plus, Send, Bell, Users, Megaphone } from 'lucide-react'

export function CommunicationView() {
  const { state, dispatch } = useLeague()
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [formData, setFormData] = useState({
    type: 'announcement',
    title: '',
    message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch({
      type: 'ADD_COMMUNICATION',
      payload: {
        ...formData,
        timestamp: new Date().toISOString(),
        author: 'League Admin'
      }
    })
    setFormData({ type: 'announcement', title: '', message: '' })
    setShowCreateModal(false)
  }

  const communicationTypes = {
    announcement: { icon: Megaphone, color: 'blue', label: 'Announcement' },
    result: { icon: Bell, color: 'green', label: 'Game Result' },
    update: { icon: MessageSquare, color: 'purple', label: 'League Update' }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-text-primary mb-2">Communication Hub</h1>
          <p className="text-text-secondary">Keep everyone informed with announcements and updates</p>
        </div>
        <Button onClick={() => setShowCreateModal(true)}>
          <Plus className="w-4 h-4" />
          New Message
        </Button>
      </div>

      {/* Communication Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-blue-100">
              <MessageSquare className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-text-secondary text-sm font-medium">Total Messages</p>
              <p className="text-2xl font-semibold text-text-primary">{state.communications.length}</p>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-green-100">
              <Users className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-text-secondary text-sm font-medium">Recipients</p>
              <p className="text-2xl font-semibold text-text-primary">{state.players.length}</p>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-purple-100">
              <Bell className="w-6 h-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-text-secondary text-sm font-medium">This Week</p>
              <p className="text-2xl font-semibold text-text-primary">
                {state.communications.filter(comm => {
                  const commDate = new Date(comm.timestamp)
                  const weekAgo = new Date()
                  weekAgo.setDate(weekAgo.getDate() - 7)
                  return commDate >= weekAgo
                }).length}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Message Feed */}
      <Card>
        <h2 className="text-xl font-semibold text-text-primary mb-6">Recent Communications</h2>
        <div className="space-y-4">
          {state.communications
            .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
            .map(comm => {
              const typeInfo = communicationTypes[comm.type] || communicationTypes.announcement
              const Icon = typeInfo.icon
              const timestamp = new Date(comm.timestamp)
              
              return (
                <div key={comm.id} className="border border-border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className={`p-2 rounded-lg bg-${typeInfo.color}-100`}>
                      <Icon className={`w-5 h-5 text-${typeInfo.color}-600`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-text-primary">{comm.title}</h3>
                        <div className="flex items-center gap-2 text-sm text-text-secondary">
                          <span>{typeInfo.label}</span>
                          <span>•</span>
                          <span>{timestamp.toLocaleDateString()}</span>
                          <span>{timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                        </div>
                      </div>
                      <p className="text-text-secondary mb-2">{comm.message}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-text-secondary">By {comm.author}</span>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm">
                            <Send className="w-3 h-3" />
                            Resend
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
        </div>
        
        {state.communications.length === 0 && (
          <div className="text-center py-12 text-text-secondary">
            <MessageSquare className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-medium mb-2">No messages yet</h3>
            <p className="mb-4">Start communicating with your league members</p>
            <Button onClick={() => setShowCreateModal(true)}>
              <Plus className="w-4 h-4" />
              Send First Message
            </Button>
          </div>
        )}
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3 mb-3">
            <Megaphone className="w-5 h-5 text-blue-600" />
            <h3 className="font-medium text-text-primary">League Announcement</h3>
          </div>
          <p className="text-sm text-text-secondary mb-3">
            Send important updates to all league members
          </p>
          <Button size="sm" className="w-full" onClick={() => {
            setFormData({ ...formData, type: 'announcement' })
            setShowCreateModal(true)
          }}>
            Create Announcement
          </Button>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center gap-3 mb-3">
            <Bell className="w-5 h-5 text-green-600" />
            <h3 className="font-medium text-text-primary">Game Results</h3>
          </div>
          <p className="text-sm text-text-secondary mb-3">
            Notify players about recent game outcomes
          </p>
          <Button size="sm" variant="outline" className="w-full" onClick={() => {
            setFormData({ ...formData, type: 'result' })
            setShowCreateModal(true)
          }}>
            Share Results
          </Button>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center gap-3 mb-3">
            <Users className="w-5 h-5 text-purple-600" />
            <h3 className="font-medium text-text-primary">Team Updates</h3>
          </div>
          <p className="text-sm text-text-secondary mb-3">
            Communicate changes and updates to teams
          </p>
          <Button size="sm" variant="outline" className="w-full" onClick={() => {
            setFormData({ ...formData, type: 'update' })
            setShowCreateModal(true)
          }}>
            Send Update
          </Button>
        </Card>
      </div>

      {/* Create Communication Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="New Communication"
        className="max-w-lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Message Type
            </label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-border bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            >
              <option value="announcement">League Announcement</option>
              <option value="result">Game Result</option>
              <option value="update">League Update</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Title
            </label>
            <Input
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Enter message title"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Message
            </label>
            <textarea
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Enter your message here..."
              rows={4}
              className="w-full px-3 py-2 rounded-lg border border-border bg-surface text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-vertical"
              required
            />
          </div>
          
          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1">
              <Send className="w-4 h-4" />
              Send Message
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