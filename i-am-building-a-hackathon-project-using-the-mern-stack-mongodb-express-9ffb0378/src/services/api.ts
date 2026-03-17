// Mock data for demo purposes (replace with real API calls when backend is running)
import { User, Skill, ExchangeRequest, Session, Review, Message, MatchedUser } from '@/types';

// Demo users
const mockUsers: User[] = [
  {
    _id: '1',
    name: 'Alex Rivera',
    email: 'alex@example.com',
    bio: 'Full-stack developer passionate about teaching web development and learning music production.',
    teachSkills: ['React', 'Node.js', 'JavaScript'],
    learnSkills: ['Piano', 'Music Production', 'Guitar'],
    availability: 'Weekday evenings, Weekends',
    location: 'Online',
    profileImage: '',
    createdAt: '2024-01-15',
  },
  {
    _id: '2',
    name: 'Sarah Chen',
    email: 'sarah@example.com',
    bio: 'Music teacher and pianist looking to learn programming.',
    teachSkills: ['Piano', 'Music Theory', 'Guitar'],
    learnSkills: ['React', 'Python', 'Web Design'],
    availability: 'Mornings, Weekends',
    location: 'Online',
    profileImage: '',
    createdAt: '2024-02-10',
  },
  {
    _id: '3',
    name: 'Mike Johnson',
    email: 'mike@example.com',
    bio: 'Graphic designer who wants to learn coding.',
    teachSkills: ['Photoshop', 'Illustrator', 'UI/UX Design'],
    learnSkills: ['JavaScript', 'React', 'Node.js'],
    availability: 'Flexible',
    location: 'Offline - NYC',
    profileImage: '',
    createdAt: '2024-03-01',
  },
  {
    _id: '4',
    name: 'Emma Wilson',
    email: 'emma@example.com',
    bio: 'Yoga instructor exploring the world of tech.',
    teachSkills: ['Yoga', 'Meditation', 'Fitness'],
    learnSkills: ['Web Design', 'Photoshop'],
    availability: 'Mornings',
    location: 'Online',
    profileImage: '',
    createdAt: '2024-03-15',
  },
];

const mockSkills: Skill[] = [
  { _id: 's1', user: '1', name: 'React', type: 'teach', level: 'advanced', description: 'Modern React with hooks, context, and best practices' },
  { _id: 's2', user: '1', name: 'Piano', type: 'learn', level: 'beginner', description: 'Want to learn piano from scratch' },
  { _id: 's3', user: '2', name: 'Piano', type: 'teach', level: 'advanced', description: '10 years of piano teaching experience' },
  { _id: 's4', user: '2', name: 'React', type: 'learn', level: 'beginner', description: 'Want to build web apps' },
  { _id: 's5', user: '3', name: 'UI/UX Design', type: 'teach', level: 'intermediate', description: 'User-centered design principles' },
  { _id: 's6', user: '3', name: 'JavaScript', type: 'learn', level: 'beginner', description: 'Starting my coding journey' },
];

const mockRequests: ExchangeRequest[] = [
  {
    _id: 'r1',
    fromUser: mockUsers[1],
    toUser: mockUsers[0],
    offeredSkill: 'Piano',
    requestedSkill: 'React',
    message: 'Hi Alex! I can teach you piano if you help me learn React!',
    status: 'accepted',
    createdAt: '2024-03-20',
  },
  {
    _id: 'r2',
    fromUser: mockUsers[2],
    toUser: mockUsers[0],
    offeredSkill: 'UI/UX Design',
    requestedSkill: 'JavaScript',
    message: 'Would love to exchange design skills for JS knowledge!',
    status: 'pending',
    createdAt: '2024-03-22',
  },
];

const mockSessions: Session[] = [
  {
    _id: 'ses1',
    requestId: 'r1',
    users: [mockUsers[0], mockUsers[1]],
    date: '2024-04-01',
    time: '18:00',
    topic: 'React Basics - Components & Props',
    notes: 'First session covering React fundamentals',
    mode: 'online',
    status: 'completed',
  },
  {
    _id: 'ses2',
    requestId: 'r1',
    users: [mockUsers[1], mockUsers[0]],
    date: '2024-04-05',
    time: '10:00',
    topic: 'Piano - Scales & Chords',
    notes: 'Introduction to major scales',
    mode: 'online',
    status: 'scheduled',
  },
];

const mockReviews: Review[] = [
  {
    _id: 'rev1',
    reviewer: mockUsers[1],
    reviewee: mockUsers[0],
    session: 'ses1',
    rating: 5,
    comment: 'Alex is an amazing React teacher! Very patient and explains concepts clearly.',
    createdAt: '2024-04-02',
  },
];

const mockMessages: Message[] = [
  { _id: 'm1', sender: '1', receiver: '2', requestId: 'r1', text: 'Hey Sarah! Looking forward to our exchange!', timestamp: '2024-03-21T10:00:00' },
  { _id: 'm2', sender: '2', receiver: '1', requestId: 'r1', text: 'Me too! When should we start?', timestamp: '2024-03-21T10:05:00' },
  { _id: 'm3', sender: '1', receiver: '2', requestId: 'r1', text: 'How about next Monday evening?', timestamp: '2024-03-21T10:10:00' },
  { _id: 'm4', sender: '2', receiver: '1', requestId: 'r1', text: 'Perfect! Let me schedule it.', timestamp: '2024-03-21T10:15:00' },
];

// Simulated API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock API service - replace these with real Axios calls when backend is ready
export const api = {
  // Auth
  login: async (email: string, _password: string) => {
    await delay(500);
    const user = mockUsers.find(u => u.email === email);
    if (user) return { token: 'mock-jwt-token-' + user._id, user };
    throw new Error('Invalid credentials');
  },

  signup: async (data: { name: string; email: string; password: string }) => {
    await delay(500);
    const newUser: User = {
      _id: String(mockUsers.length + 1),
      name: data.name,
      email: data.email,
      bio: '',
      teachSkills: [],
      learnSkills: [],
      availability: '',
      location: '',
      profileImage: '',
      createdAt: new Date().toISOString(),
    };
    mockUsers.push(newUser);
    return { token: 'mock-jwt-token-' + newUser._id, user: newUser };
  },

  // Profile
  getProfile: async (userId: string) => {
    await delay(300);
    return mockUsers.find(u => u._id === userId);
  },

  updateProfile: async (userId: string, data: Partial<User>) => {
    await delay(300);
    const idx = mockUsers.findIndex(u => u._id === userId);
    if (idx >= 0) {
      mockUsers[idx] = { ...mockUsers[idx], ...data };
      return mockUsers[idx];
    }
    throw new Error('User not found');
  },

  // Skills
  getSkills: async (userId?: string) => {
    await delay(300);
    if (userId) return mockSkills.filter(s => s.user === userId);
    return mockSkills;
  },

  addSkill: async (skill: Omit<Skill, '_id'>) => {
    await delay(300);
    const newSkill = { ...skill, _id: 's' + (mockSkills.length + 1) };
    mockSkills.push(newSkill);
    return newSkill;
  },

  deleteSkill: async (skillId: string) => {
    await delay(300);
    const idx = mockSkills.findIndex(s => s._id === skillId);
    if (idx >= 0) mockSkills.splice(idx, 1);
  },

  // Matching
  getMatches: async (userId: string) => {
    await delay(500);
    const user = mockUsers.find(u => u._id === userId);
    if (!user) return [];

    const matches: MatchedUser[] = mockUsers
      .filter(u => u._id !== userId)
      .map(otherUser => {
        const matchingTeachSkills = otherUser.teachSkills.filter(s => user.learnSkills.includes(s));
        const matchingLearnSkills = otherUser.learnSkills.filter(s => user.teachSkills.includes(s));
        const matchScore = matchingTeachSkills.length + matchingLearnSkills.length;
        return { ...otherUser, matchScore, matchingTeachSkills, matchingLearnSkills };
      })
      .filter(u => u.matchScore > 0)
      .sort((a, b) => b.matchScore - a.matchScore);

    return matches;
  },

  // Requests
  getRequests: async (userId: string) => {
    await delay(300);
    return {
      sent: mockRequests.filter(r => r.fromUser._id === userId),
      received: mockRequests.filter(r => r.toUser._id === userId),
    };
  },

  sendRequest: async (data: { toUserId: string; offeredSkill: string; requestedSkill: string; message: string }, fromUser: User) => {
    await delay(300);
    const toUser = mockUsers.find(u => u._id === data.toUserId);
    if (!toUser) throw new Error('User not found');
    const newReq: ExchangeRequest = {
      _id: 'r' + (mockRequests.length + 1),
      fromUser,
      toUser,
      offeredSkill: data.offeredSkill,
      requestedSkill: data.requestedSkill,
      message: data.message,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    mockRequests.push(newReq);
    return newReq;
  },

  updateRequestStatus: async (requestId: string, status: 'accepted' | 'rejected') => {
    await delay(300);
    const req = mockRequests.find(r => r._id === requestId);
    if (req) req.status = status;
    return req;
  },

  // Sessions
  getSessions: async (userId: string) => {
    await delay(300);
    return mockSessions.filter(s => s.users.some(u => u._id === userId));
  },

  createSession: async (data: Omit<Session, '_id' | 'status'>) => {
    await delay(300);
    const newSession: Session = { ...data, _id: 'ses' + (mockSessions.length + 1), status: 'scheduled' };
    mockSessions.push(newSession);
    return newSession;
  },

  // Reviews
  getReviews: async (userId: string) => {
    await delay(300);
    return mockReviews.filter(r => r.reviewee._id === userId);
  },

  addReview: async (data: { revieweeId: string; sessionId: string; rating: number; comment: string }, reviewer: User) => {
    await delay(300);
    const reviewee = mockUsers.find(u => u._id === data.revieweeId);
    if (!reviewee) throw new Error('User not found');
    const newReview: Review = {
      _id: 'rev' + (mockReviews.length + 1),
      reviewer,
      reviewee,
      session: data.sessionId,
      rating: data.rating,
      comment: data.comment,
      createdAt: new Date().toISOString(),
    };
    mockReviews.push(newReview);
    return newReview;
  },

  // Messages
  getMessages: async (requestId: string) => {
    await delay(300);
    return mockMessages.filter(m => m.requestId === requestId);
  },

  sendMessage: async (data: Omit<Message, '_id'>) => {
    await delay(100);
    const newMsg: Message = { ...data, _id: 'm' + (mockMessages.length + 1) };
    mockMessages.push(newMsg);
    return newMsg;
  },

  // Dashboard stats
  getDashboardStats: async (userId: string) => {
    await delay(300);
    const userSkills = mockSkills.filter(s => s.user === userId);
    const userRequests = mockRequests.filter(r => r.fromUser._id === userId || r.toUser._id === userId);
    const userSessions = mockSessions.filter(s => s.users.some(u => u._id === userId));
    return {
      totalSkills: userSkills.length,
      pendingRequests: userRequests.filter(r => r.status === 'pending').length,
      acceptedExchanges: userRequests.filter(r => r.status === 'accepted').length,
      upcomingSessions: userSessions.filter(s => s.status === 'scheduled').length,
    };
  },
};
