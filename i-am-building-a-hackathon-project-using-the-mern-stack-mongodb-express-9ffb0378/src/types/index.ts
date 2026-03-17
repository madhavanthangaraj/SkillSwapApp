// Types for the Skill Exchange Platform

export interface User {
  _id: string;
  name: string;
  email: string;
  bio: string;
  teachSkills: string[];
  learnSkills: string[];
  availability: string;
  location: string;
  profileImage: string;
  createdAt: string;
}

export interface Skill {
  _id: string;
  user: string;
  name: string;
  type: 'teach' | 'learn';
  level: 'beginner' | 'intermediate' | 'advanced';
  description: string;
}

export interface ExchangeRequest {
  _id: string;
  fromUser: User;
  toUser: User;
  offeredSkill: string;
  requestedSkill: string;
  message: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
}

export interface Session {
  _id: string;
  requestId: string;
  users: User[];
  date: string;
  time: string;
  topic: string;
  notes: string;
  mode: 'online' | 'offline';
  status: 'pending' | 'scheduled' | 'completed';
}

export interface Review {
  _id: string;
  reviewer: User;
  reviewee: User;
  session: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Message {
  _id: string;
  sender: string;
  receiver: string;
  requestId: string;
  text: string;
  timestamp: string;
}

export interface MatchedUser extends User {
  matchScore: number;
  matchingTeachSkills: string[];
  matchingLearnSkills: string[];
}
