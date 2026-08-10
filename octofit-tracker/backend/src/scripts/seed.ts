import mongoose from 'mongoose';
import Activity from '../models/Activity';
import Leaderboard from '../models/Leaderboard';
import Team from '../models/Team';
import User from '../models/User';
import Workout from '../models/Workout';

const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';

/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
  try {
    await mongoose.connect(connectionString);

    console.log('Connected to octofit_db');

    await Promise.all([
      Leaderboard.deleteMany({}),
      Activity.deleteMany({}),
      Team.deleteMany({}),
      Workout.deleteMany({}),
      User.deleteMany({}),
    ]);

    const users = await User.insertMany([
      {
        username: 'octoalice',
        email: 'alice@octofit.dev',
        password: 'password123',
      },
      {
        username: 'octobob',
        email: 'bob@octofit.dev',
        password: 'password123',
      },
      {
        username: 'octocarol',
        email: 'carol@octofit.dev',
        password: 'password123',
      },
    ]);

    await Team.insertMany([
      {
        name: 'Tentacle Trainers',
        members: [users[0]._id, users[1]._id],
      },
      {
        name: 'Coral Cardio Crew',
        members: [users[1]._id, users[2]._id],
      },
    ]);

    await Activity.insertMany([
      {
        user: users[0]._id,
        type: 'Running',
        duration: 45,
        date: new Date('2026-08-01T07:00:00.000Z'),
      },
      {
        user: users[1]._id,
        type: 'Cycling',
        duration: 60,
        date: new Date('2026-08-02T09:30:00.000Z'),
      },
      {
        user: users[2]._id,
        type: 'Yoga',
        duration: 30,
        date: new Date('2026-08-03T18:15:00.000Z'),
      },
    ]);

    await Leaderboard.insertMany([
      {
        user: users[1]._id,
        score: 980,
        rank: 1,
      },
      {
        user: users[0]._id,
        score: 920,
        rank: 2,
      },
      {
        user: users[2]._id,
        score: 870,
        rank: 3,
      },
    ]);

    await Workout.insertMany([
      {
        name: 'Full Body Blast',
        description: 'A balanced full-body strength circuit.',
        exercises: ['Push-ups', 'Squats', 'Plank', 'Lunges'],
      },
      {
        name: 'Cardio Burn',
        description: 'An interval workout to boost endurance.',
        exercises: ['Jumping Jacks', 'Burpees', 'Mountain Climbers', 'High Knees'],
      },
      {
        name: 'Core Crusher',
        description: 'A focused routine for core stability and strength.',
        exercises: ['Sit-ups', 'Russian Twists', 'Leg Raises', 'Bicycle Crunches'],
      },
    ]);

    console.log('Database seeding complete');
    await mongoose.disconnect();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
