import React, { useState } from 'react'
import { useLeagueFlow } from '../../context/LeagueFlowContext'
import { MessageSquare, Send, Bell, Users, Megaphone } from 'lucide-react'

export default function Communication() {
  const { state } = useLeagueFlow()
  const [selectedTab, setSelectedTab] = useState('announcements')
  const [newMessage, setNewMessage] = useState('')

  const tabs = [
    { id: 'announcements', label: 'Announcements', icon: Megaphone },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ]

  const mockAnnouncements = [
    {
      id: 1,
      title: 'Game Schedule Updated',
      content: 'The schedule for this weekend has been updated due to weather conditions.',
      timestamp: '2024-03-15T10:00:00',
      author: 'League Admin'
    },
    {
      id: 2,
      title: 'Registration Deadline Reminder',
      content: 'Reminder: Player registration closes in 3 days. Make sure all players are registered.',
      timestamp: '2024-03-14T15:30:00',
      author: 'League Admin'
    }
  ]

  const mockMessages = [
    {
      id: 1,
      sender: 'John Doe',
      content: 'Hey, what time is practice tomorrow?',
      timestamp: '2024-03-15T14:30:00',
      team: 'Thunder Wolves'
    },
    {
      id: 2,
      sender: 'Jane Smith',
      content: 'Can we reschedule the game due to rain?',
      timestamp: '2024-03-15T13:15:00',
      team: 'Lightning Bolts'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-text-primary">Communication Hub</h2>
          <p className="text-text-secondary">Stay connected with your league community</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-border">
        <nav className="flex space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id)}
                className={`flex items-center py-2 px-1 border-b-2 font-medium text-sm ${
                  selectedTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-text-secondary hover:text-text-primary'
                }`}
              >
                <Icon className="w-4 h-4 mr-2" />
                {tab.label}
              </button>
            )
          })}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {selectedTab === 'announcements' && (
            <div className="card">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-text-primary">League Announcements</h3>
                <button className="btn-primary">
                  <Megaphone className="w-4 h-4 mr-2" />
                  New Announcement
                </button>
              </div>
              
              <div className="space-y-4">
                {mockAnnouncements.map((announcement) => (
                  <div key={announcement.id} className="p-4 border border-border rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium text-text-primary">{announcement.title}</h4>
                      <span className="text-sm text-text-secondary">
                        {new Date(announcement.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-text-secondary mb-2">{announcement.content}</p>
                    <div className="text-sm text-text-secondary">
                      By {announcement.author}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedTab === 'messages' && (
            <div className="card">
              <h3 className="text-lg font-semibold text-text-primary mb-6">Team Messages</h3>
              
              <div className="space-y-4 mb-6">
                {mockMessages.map((message) => (
                  <div key={message.id} className="p-4 border border-border rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium text-text-primary">{message.sender}</span>
                        <span className="text-sm text-text-secondary">• {message.team}</span>
                      </div>
                      <span className="text-sm text-text-secondary">
                        {new Date(message.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-text-secondary">{message.content}</p>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type your message..."
                  className="input flex-1"
                />
                <button className="btn-primary">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {selectedTab === 'notifications' && (
            <div className="card">
              <h3 className="text-lg font-semibold text-text-primary mb-6">Notifications</h3>
              <div className="text-center py-12">
                <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-text-secondary">No new notifications</p>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Stats */}
          <div className="card">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Communication Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-text-secondary">Announcements</span>
                <span className="font-medium text-text-primary">12</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Team Messages</span>
                <span className="font-medium text-text-primary">45</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Active Threads</span>
                <span className="font-medium text-text-primary">8</span>
              </div>
            </div>
          </div>

          {/* Online Users */}
          <div className="card">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Online Now</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-text-primary">League Admin</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-text-primary">John Doe</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-text-primary">Jane Smith</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}