import React, { createContext, useContext, useReducer } from 'react'

const LeagueContext = createContext()

const initialState = {
  leagues: [
    {
      id: 1,
      name: "Spring Soccer League",
      sportType: "Soccer",
      startDate: "2024-03-01",
      endDate: "2024-06-30",
      registrationDeadline: "2024-02-15",
      status: "active"
    }
  ],
  teams: [
    {
      id: 1,
      leagueId: 1,
      name: "Thunder Bolts",
      color: "#3B82F6",
      logoUrl: null,
      playerCount: 12
    },
    {
      id: 2,
      leagueId: 1,
      name: "Lightning Strikes",
      color: "#EF4444",
      logoUrl: null,
      playerCount: 11
    }
  ],
  players: [
    {
      id: 1,
      teamId: 1,
      firstName: "Alex",
      lastName: "Johnson",
      email: "alex@example.com",
      phoneNumber: "+1-555-0123",
      isPaid: true,
      registrationDate: "2024-01-15"
    },
    {
      id: 2,
      teamId: 1,
      firstName: "Sarah",
      lastName: "Williams",
      email: "sarah@example.com",
      phoneNumber: "+1-555-0124",
      isPaid: true,
      registrationDate: "2024-01-16"
    }
  ],
  games: [
    {
      id: 1,
      leagueId: 1,
      homeTeamId: 1,
      awayTeamId: 2,
      venue: "Central Park Field A",
      gameTime: "2024-03-15T14:00:00",
      homeScore: 2,
      awayScore: 1,
      status: "completed"
    },
    {
      id: 2,
      leagueId: 1,
      homeTeamId: 2,
      awayTeamId: 1,
      venue: "Central Park Field B",
      gameTime: "2024-03-22T16:00:00",
      homeScore: null,
      awayScore: null,
      status: "scheduled"
    }
  ],
  communications: [
    {
      id: 1,
      type: "announcement",
      title: "League Registration Open",
      message: "Registration for Spring Soccer League is now open!",
      timestamp: "2024-01-10T10:00:00",
      author: "League Admin"
    }
  ]
}

function leagueReducer(state, action) {
  switch (action.type) {
    case 'ADD_LEAGUE':
      return {
        ...state,
        leagues: [...state.leagues, { ...action.payload, id: Date.now() }]
      }
    case 'ADD_TEAM':
      return {
        ...state,
        teams: [...state.teams, { ...action.payload, id: Date.now() }]
      }
    case 'ADD_PLAYER':
      return {
        ...state,
        players: [...state.players, { ...action.payload, id: Date.now() }]
      }
    case 'UPDATE_GAME_SCORE':
      return {
        ...state,
        games: state.games.map(game =>
          game.id === action.payload.gameId
            ? { ...game, ...action.payload.scores, status: 'in_progress' }
            : game
        )
      }
    case 'ADD_COMMUNICATION':
      return {
        ...state,
        communications: [...state.communications, { ...action.payload, id: Date.now() }]
      }
    case 'GENERATE_SCHEDULE':
      return {
        ...state,
        games: [...state.games, ...action.payload]
      }
    default:
      return state
  }
}

export function LeagueProvider({ children }) {
  const [state, dispatch] = useReducer(leagueReducer, initialState)

  return (
    <LeagueContext.Provider value={{ state, dispatch }}>
      {children}
    </LeagueContext.Provider>
  )
}

export function useLeague() {
  const context = useContext(LeagueContext)
  if (!context) {
    throw new Error('useLeague must be used within a LeagueProvider')
  }
  return context
}