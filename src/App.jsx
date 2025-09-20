import React from 'react'
import { LeagueFlowProvider } from './context/LeagueFlowContext'
import AppShell from './components/layout/AppShell'

function App() {
  return (
    <LeagueFlowProvider>
      <AppShell />
    </LeagueFlowProvider>
  )
}

export default App