import mongoose from 'mongoose';

type UserRecord = {
  _id: mongoose.Types.ObjectId;
  username: string;
  email: string;
  password: string;
};

type TeamRecord = {
  _id: mongoose.Types.ObjectId;
  name: string;
  members: mongoose.Types.ObjectId[];
};

type ActivityRecord = {
  _id: mongoose.Types.ObjectId;
  user: mongoose.Types.ObjectId;
  type: string;
  duration: number;
  date: Date;
};

type LeaderboardRecord = {
  _id: mongoose.Types.ObjectId;
  user: mongoose.Types.ObjectId;
  score: number;
  rank: number;
};

type WorkoutRecord = {
  _id: mongoose.Types.ObjectId;
  name: string;
  description: string;
  exercises: string[];
};

const userIds = [
  new mongoose.Types.ObjectId(),
  new mongoose.Types.ObjectId(),
  new mongoose.Types.ObjectId(),
];

export const fallbackUsers: UserRecord[] = [
  {
    _id: userIds[0],
    username: 'octoalice',
    email: 'alice@octofit.dev',
    password: 'password123',
  },
  {
    _id: userIds[1],
    username: 'octobob',
    email: 'bob@octofit.dev',
    password: 'password123',
  },
  {
    _id: userIds[2],
    username: 'octocarol',
    email: 'carol@octofit.dev',
    password: 'password123',
  },
];

export const fallbackTeams: TeamRecord[] = [
  {
    _id: new mongoose.Types.ObjectId(),
    name: 'Tentacle Trainers',
    members: [userIds[0], userIds[1]],
  },
  {
    _id: new mongoose.Types.ObjectId(),
    name: 'Coral Cardio Crew',
    members: [userIds[1], userIds[2]],
  },
];

export const fallbackActivities: ActivityRecord[] = [
  {
    _id: new mongoose.Types.ObjectId(),
    user: userIds[0],
    type: 'Running',
    duration: 45,
    date: new Date('2026-08-01T07:00:00.000Z'),
  },
  {
    _id: new mongoose.Types.ObjectId(),
    user: userIds[1],
    type: 'Cycling',
    duration: 60,
    date: new Date('2026-08-02T09:30:00.000Z'),
  },
  {
    _id: new mongoose.Types.ObjectId(),
    user: userIds[2],
    type: 'Yoga',
    duration: 30,
    date: new Date('2026-08-03T18:15:00.000Z'),
  },
];

export const fallbackLeaderboard: LeaderboardRecord[] = [
  {
    _id: new mongoose.Types.ObjectId(),
    user: userIds[1],
    score: 980,
    rank: 1,
  },
  {
    _id: new mongoose.Types.ObjectId(),
    user: userIds[0],
    score: 920,
    rank: 2,
  },
  {
    _id: new mongoose.Types.ObjectId(),
    user: userIds[2],
    score: 870,
    rank: 3,
  },
];

export const fallbackWorkouts: WorkoutRecord[] = [
  {
    _id: new mongoose.Types.ObjectId(),
    name: 'Cardio Burn',
    description: 'An interval workout to boost endurance.',
    exercises: ['Jumping Jacks', 'Burpees', 'Mountain Climbers', 'High Knees'],
  },
  {
    _id: new mongoose.Types.ObjectId(),
    name: 'Core Crusher',
    description: 'A focused routine for core stability and strength.',
    exercises: ['Sit-ups', 'Russian Twists', 'Leg Raises', 'Bicycle Crunches'],
  },
  {
    _id: new mongoose.Types.ObjectId(),
    name: 'Full Body Blast',
    description: 'A balanced full-body strength circuit.',
    exercises: ['Push-ups', 'Squats', 'Plank', 'Lunges'],
  },
];

export const populateFallbackTeam = (team: TeamRecord) => ({
  ...team,
  members: team.members
    .map((memberId) => fallbackUsers.find((user) => user._id.equals(memberId)))
    .filter((member): member is UserRecord => Boolean(member)),
});

export const populateFallbackActivity = (activity: ActivityRecord) => ({
  ...activity,
  user: fallbackUsers.find((user) => user._id.equals(activity.user)) ?? activity.user,
});

export const populateFallbackLeaderboard = (entry: LeaderboardRecord) => ({
  ...entry,
  user: fallbackUsers.find((user) => user._id.equals(entry.user)) ?? entry.user,
});
