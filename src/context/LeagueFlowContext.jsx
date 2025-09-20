import React, { createContext, useContext, useReducer } from 'react'
import { mockData } from '../data/mockData'

const LeagueFlowContext = createContext()

const initialState = {
  currentUser: mockData.users.find(u => u.role === 'admin'),
  leagues: mockData.leagues,
  teams: mockData.teams,
  players: mockData.players,
  games: mockData.games,
  activeLeagueId: mockData.leagues[0]?.id,
  activeTab: 'dashboard'
}

function leagueFlowReducer(state, action) {
  switch (action.type) {
    case 'SET_ACTIVE_TAB':
      return { ...state, activeTab: action.payload }
    case 'SET_ACTIVE_LEAGUE':
      return { ...state, activeLeagueId: action.payload }
    case 'UPDATE_GAME_SCORE':
      return {
        ...state,
        games: state.games.map(game =>
          game.id === action.payload.gameId
            ? { ...game, homeScore: action.payload.homeScore, awayScore: action.payload.awayScore, status: 'in_progress' }
            : game
        )
      }
    case 'ADD_PLAYER':
      return {
        ...state,
        players: [...state.players, { ...action.payload, id: Date.now(), isPaid: false }]
      }
    case 'UPDATE_PLAYER_PAYMENT':
      return {
        ...state,
        players: state.players.map(player =>
          player.id === action.payload.playerId
            ? { ...player, isPaid: action.payload.isPaid }
            : player
        )
      }
    case 'CREATE_LEAGUE':
      return {
        ...state,
        leagues: [...state.leagues, { ...action.payload, id: Date.now() }]
      }
    default:
      return state
  }
}

export function LeagueFlowProvider({ children }) {
  const [state, dispatch] = useReducer(leagueFlowReducer, initialState)

  return (
    <LeagueFlowContext.Provider value={{ state, dispatch }}>
      {children}
    </LeagueFlowContext.Provider>
  )
}

export function useLeagueFlow() {
  const context = useContext(LeagueFlowContext)
  if (!context) {
    throw new Error('useLeagueFlow must be used within a LeagueFlowProvider')
  }
  return context
}