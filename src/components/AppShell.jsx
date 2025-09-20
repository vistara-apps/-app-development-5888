import React from 'react'
import { Sidebar } from './Sidebar'
import { Header } from './Header'

export function AppShell({ children, currentView, onViewChange }) {
  return (
    <div className="flex h-screen bg-bg">
      <Sidebar currentView={currentView} onViewChange={onViewChange} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}