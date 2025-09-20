export const mockData = {
  users: [
    {
      id: 1,
      username: 'admin',
      email: 'admin@leagueflow.com',
      role: 'admin'
    },
    {
      id: 2,
      username: 'john_doe',
      email: 'john@example.com',
      role: 'player'
    },
    {
      id: 3,
      username: 'jane_smith',
      email: 'jane@example.com',
      role: 'player'
    }
  ],
  
  leagues: [
    {
      id: 1,
      name: 'Spring Soccer League 2024',
      sportType: 'Soccer',
      startDate: '2024-03-01',
      endDate: '2024-05-31',
      registrationDeadline: '2024-02-15'
    },
    {
      id: 2,
      name: 'Basketball Championship',
      sportType: 'Basketball',
      startDate: '2024-02-01',
      endDate: '2024-04-30',
      registrationDeadline: '2024-01-20'
    }
  ],
  
  teams: [
    {
      id: 1,
      leagueId: 1,
      name: 'Thunder Wolves',
      color: '#3B82F6',
      logoUrl: null
    },
    {
      id: 2,
      leagueId: 1,
      name: 'Lightning Bolts',
      color: '#EF4444',
      logoUrl: null
    },
    {
      id: 3,
      leagueId: 1,
      name: 'Storm Eagles',
      color: '#10B981',
      logoUrl: null
    },
    {
      id: 4,
      leagueId: 1,
      name: 'Fire Dragons',
      color: '#F59E0B',
      logoUrl: null
    }
  ],
  
  players: [
    {
      id: 1,
      userId: 2,
      teamId: 1,
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      phoneNumber: '555-0123',
      isPaid: true
    },
    {
      id: 2,
      userId: 3,
      teamId: 1,
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane@example.com',
      phoneNumber: '555-0124',
      isPaid: false
    },
    {
      id: 3,
      userId: null,
      teamId: 2,
      firstName: 'Mike',
      lastName: 'Johnson',
      email: 'mike@example.com',
      phoneNumber: '555-0125',
      isPaid: true
    },
    {
      id: 4,
      userId: null,
      teamId: 2,
      firstName: 'Sarah',
      lastName: 'Wilson',
      email: 'sarah@example.com',
      phoneNumber: '555-0126',
      isPaid: true
    }
  ],
  
  games: [
    {
      id: 1,
      leagueId: 1,
      homeTeamId: 1,
      awayTeamId: 2,
      venue: 'Central Park Field A',
      gameTime: '2024-03-15T14:00:00',
      homeScore: 2,
      awayScore: 1,
      status: 'completed'
    },
    {
      id: 2,
      leagueId: 1,
      homeTeamId: 3,
      awayTeamId: 4,
      venue: 'Central Park Field B',
      gameTime: '2024-03-15T16:00:00',
      homeScore: 0,
      awayScore: 0,
      status: 'scheduled'
    },
    {
      id: 3,
      leagueId: 1,
      homeTeamId: 1,
      awayTeamId: 3,
      venue: 'Sports Complex Main',
      gameTime: '2024-03-22T15:00:00',
      homeScore: 1,
      awayScore: 1,
      status: 'in_progress'
    },
    {
      id: 4,
      leagueId: 1,
      homeTeamId: 2,
      awayTeamId: 4,
      venue: 'Central Park Field A',
      gameTime: '2024-03-29T14:00:00',
      homeScore: 0,
      awayScore: 0,
      status: 'scheduled'
    }
  ]
}