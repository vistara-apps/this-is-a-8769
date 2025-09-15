export interface User {
  userId: string;
  username: string;
  farcasterId?: string;
  profilePicUrl: string;
  following: string[];
  followers: string[];
  teamAffiliations: string[];
  isPremium?: boolean;
}

export interface Match {
  matchId: string;
  teams: [string, string];
  startTime: string;
  endTime?: string;
  status: 'upcoming' | 'live' | 'finished';
  league: string;
  score?: [number, number];
}

export interface Post {
  postId: string;
  userId: string;
  matchId?: string;
  content: string;
  timestamp: string;
  type: 'insight' | 'banter' | 'analysis' | 'question';
  likes: number;
  replies: number;
  isPremium?: boolean;
}

export interface Comment {
  commentId: string;
  postId: string;
  userId: string;
  content: string;
  timestamp: string;
  likes: number;
}

export interface ChatMessage {
  id: string;
  userId: string;
  username: string;
  profilePicUrl: string;
  content: string;
  timestamp: string;
  type: 'message' | 'insight' | 'reaction';
  matchId?: string;
  isPremium?: boolean;
}