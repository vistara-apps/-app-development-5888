import React from 'react'
import { useLeagueFlow } from '../../context/LeagueFlowContext'
import Sidebar from './Sidebar'
import Header from './Header'
import MainContent from './MainContent'

export default function AppShell() {
  const { state } = useLeagueFlow()

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div className="hidden lg:flex lg:w-64 lg:flex-col">
        <Sidebar />
      </div>
      
      {/* Main Content Area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <MainContent />
      </div>
    </div>
  )
}