import { User, Match, Post, ChatMessage } from '../types';

export const mockUsers: User[] = [
  {
    userId: '1',
    username: 'FootballFanatic',
    farcasterId: 'ff123',
    profilePicUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=FootballFanatic',
    following: ['2', '3'],
    followers: ['2', '4', '5'],
    teamAffiliations: ['Manchester United', 'England'],
    isPremium: true
  },
  {
    userId: '2',
    username: 'TacticalTim',
    farcasterId: 'tt456',
    profilePicUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=TacticalTim',
    following: ['1', '3', '4'],
    followers: ['1', '3'],
    teamAffiliations: ['Liverpool', 'Spain']
  },
  {
    userId: '3',
    username: 'GoalGetter',
    farcasterId: 'gg789',
    profilePicUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=GoalGetter',
    following: ['1', '2'],
    followers: ['1', '2', '4'],
    teamAffiliations: ['Barcelona', 'Argentina']
  }
];

export const mockMatches: Match[] = [
  {
    matchId: '1',
    teams: ['Manchester United', 'Liverpool'],
    startTime: new Date().toISOString(),
    status: 'live',
    league: 'Premier League',
    score: [1, 2]
  },
  {
    matchId: '2',
    teams: ['Barcelona', 'Real Madrid'],
    startTime: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
    status: 'upcoming',
    league: 'La Liga'
  },
  {
    matchId: '3',
    teams: ['Bayern Munich', 'Borussia Dortmund'],
    startTime: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    endTime: new Date().toISOString(),
    status: 'finished',
    league: 'Bundesliga',
    score: [3, 1]
  }
];

export const mockPosts: Post[] = [
  {
    postId: '1',
    userId: '1',
    matchId: '1',
    content: 'That was an absolute screamer from Salah! Liverpool looking dangerous on the counter.',
    timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    type: 'insight',
    likes: 12,
    replies: 3,
    isPremium: true
  },
  {
    postId: '2',
    userId: '2',
    matchId: '1',
    content: 'United needs to press higher up the pitch. Too much space between midfield and defense.',
    timestamp: new Date(Date.now() - 3 * 60 * 1000).toISOString(),
    type: 'analysis',
    likes: 8,
    replies: 5
  },
  {
    postId: '3',
    userId: '3',
    content: 'Who else thinks this season is going to be the most competitive Premier League ever?',
    timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    type: 'question',
    likes: 15,
    replies: 12
  }
];

export const mockChatMessages: ChatMessage[] = [
  {
    id: '1',
    userId: '1',
    username: 'FootballFanatic',
    profilePicUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=FootballFanatic',
    content: 'GOAL! What a strike from outside the box! 🚀',
    timestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
    type: 'reaction',
    matchId: '1',
    isPremium: true
  },
  {
    id: '2',
    userId: '2',
    username: 'TacticalTim',
    profilePicUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=TacticalTim',
    content: 'The goalkeeper had no chance there. Perfect placement.',
    timestamp: new Date(Date.now() - 90 * 1000).toISOString(),
    type: 'insight',
    matchId: '1'
  },
  {
    id: '3',
    userId: '3',
    username: 'GoalGetter',
    profilePicUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=GoalGetter',
    content: 'Anyone else notice how the midfield is being completely bypassed?',
    timestamp: new Date(Date.now() - 60 * 1000).toISOString(),
    type: 'insight',
    matchId: '1'
  }
];