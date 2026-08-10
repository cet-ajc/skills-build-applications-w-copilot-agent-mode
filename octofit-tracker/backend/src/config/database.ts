import mongoose from 'mongoose';

const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
const db = mongoose.connection;
let databaseConnected = false;

export const databaseConnectionPromise = mongoose
  .connect(connectionString)
  .then(() => {
    databaseConnected = true;
    console.log('Connected to octofit_db');
  })
  .catch((error) => {
    databaseConnected = false;
    console.error('Error connecting to octofit_db:', error);
    console.warn('Continuing with in-memory fallback data because MongoDB is unavailable.');
  });

db.on('error', console.error.bind(console, 'connection error:'));
db.on('connected', () => {
  databaseConnected = true;
});
db.on('disconnected', () => {
  databaseConnected = false;
});

export const isDatabaseConnected = () => databaseConnected;

export default db;
