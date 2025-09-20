import React, { useState } from 'react'
import { useLeagueFlow } from '../../context/LeagueFlowContext'
import { Settings as SettingsIcon, User, Bell, CreditCard, Shield } from 'lucide-react'

export default function Settings() {
  const { state } = useLeagueFlow()
  const [selectedTab, setSelectedTab] = useState('general')

  const tabs = [
    { id: 'general', label: 'General', icon: SettingsIcon },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'security', label: 'Security', icon: Shield },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-semibold text-text-primary">Settings</h2>
        <p className="text-text-secondary">Manage your account and application preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="card p-0">
            <nav className="space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedTab(tab.id)}
                    className={`w-full flex items-center px-4 py-3 text-sm font-medium text-left ${
                      selectedTab === tab.id
                        ? 'bg-primary text-white'
                        : 'text-text-secondary hover:text-text-primary hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-4 h-4 mr-3" />
                    {tab.label}
                  </button>
                )
              })}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {selectedTab === 'general' && (
            <div className="card">
              <h3 className="text-lg font-semibold text-text-primary mb-6">General Settings</h3>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    League Name
                  </label>
                  <input
                    type="text"
                    className="input"
                    defaultValue="Spring Soccer League 2024"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Sport Type
                  </label>
                  <select className="input">
                    <option>Soccer</option>
                    <option>Basketball</option>
                    <option>Baseball</option>
                    <option>Football</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Season Duration
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="date"
                      className="input"
                      defaultValue="2024-03-01"
                    />
                    <input
                      type="date"
                      className="input"
                      defaultValue="2024-05-31"
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <button className="btn-primary">Save Changes</button>
                </div>
              </div>
            </div>
          )}

          {selectedTab === 'profile' && (
            <div className="card">
              <h3 className="text-lg font-semibold text-text-primary mb-6">Profile Settings</h3>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                    <User className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <button className="btn-outline">Change Avatar</button>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      className="input"
                      defaultValue="Admin"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      className="input"
                      defaultValue="User"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    className="input"
                    defaultValue="admin@leagueflow.com"
                  />
                </div>

                <div className="pt-4">
                  <button className="btn-primary">Update Profile</button>
                </div>
              </div>
            </div>
          )}

          {selectedTab === 'notifications' && (
            <div className="card">
              <h3 className="text-lg font-semibold text-text-primary mb-6">Notification Preferences</h3>
              
              <div className="space-y-4">
                {[
                  { label: 'Game reminders', description: 'Get notified before games start' },
                  { label: 'Score updates', description: 'Live updates during games' },
                  { label: 'Payment notifications', description: 'Player payment confirmations' },
                  { label: 'Schedule changes', description: 'When games are rescheduled' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div>
                      <div className="font-medium text-text-primary">{item.label}</div>
                      <div className="text-sm text-text-secondary">{item.description}</div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedTab === 'billing' && (
            <div className="card">
              <h3 className="text-lg font-semibold text-text-primary mb-6">Billing & Subscription</h3>
              
              <div className="space-y-6">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-text-primary">Pro Plan</div>
                      <div className="text-sm text-text-secondary">$29/month • Unlimited leagues</div>
                    </div>
                    <div className="text-2xl font-bold text-primary">$29</div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium text-text-primary mb-4">Payment Method</h4>
                  <div className="flex items-center space-x-4 p-4 border border-border rounded-lg">
                    <CreditCard className="w-8 h-8 text-gray-400" />
                    <div>
                      <div className="font-medium text-text-primary">•••• •••• •••• 4242</div>
                      <div className="text-sm text-text-secondary">Expires 12/25</div>
                    </div>
                    <button className="btn-outline ml-auto">Update</button>
                  </div>
                </div>

                <div className="pt-4">
                  <button className="btn-outline mr-4">Download Invoices</button>
                  <button className="btn-primary">Upgrade Plan</button>
                </div>
              </div>
            </div>
          )}

          {selectedTab === 'security' && (
            <div className="card">
              <h3 className="text-lg font-semibold text-text-primary mb-6">Security Settings</h3>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Current Password
                  </label>
                  <input
                    type="password"
                    className="input"
                    placeholder="Enter current password"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    New Password
                  </label>
                  <input
                    type="password"
                    className="input"
                    placeholder="Enter new password"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    className="input"
                    placeholder="Confirm new password"
                  />
                </div>

                <div className="pt-4">
                  <button className="btn-primary">Update Password</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}