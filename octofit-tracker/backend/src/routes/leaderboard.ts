import { Router } from 'express';
import mongoose from 'mongoose';
import { isDatabaseConnected } from '../config/database';
import {
  fallbackLeaderboard,
  fallbackUsers,
  populateFallbackLeaderboard,
} from '../data/fallbackStore';
import Leaderboard from '../models/Leaderboard';

const router = Router();

router.get('/', async (_req, res) => {
  try {
    if (!isDatabaseConnected()) {
      return res.json(
        [...fallbackLeaderboard]
          .sort((a, b) => a.rank - b.rank || b.score - a.score)
          .map(populateFallbackLeaderboard),
      );
    }

    const leaderboard = await Leaderboard.find()
      .populate('user')
      .sort({ rank: 1, score: -1 });
    return res.json(leaderboard);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch leaderboard', error });
  }
});

router.post('/', async (req, res) => {
  try {
    if (!isDatabaseConnected()) {
      const leaderboardEntry = new Leaderboard(req.body);
      await leaderboardEntry.validate();
      const userExists = fallbackUsers.some((user) => user._id.equals(req.body.user));

      if (!userExists) {
        return res.status(400).json({ message: 'User does not exist' });
      }

      const fallbackEntry = {
        _id: new mongoose.Types.ObjectId(),
        user: new mongoose.Types.ObjectId(req.body.user),
        score: leaderboardEntry.score,
        rank: leaderboardEntry.rank,
      };
      fallbackLeaderboard.push(fallbackEntry);
      return res.status(201).json(populateFallbackLeaderboard(fallbackEntry));
    }

    const leaderboardEntry = await Leaderboard.create(req.body);
    const populatedEntry = await Leaderboard.findById(leaderboardEntry._id).populate('user');
    return res.status(201).json(populatedEntry);
  } catch (error) {
    return res.status(400).json({ message: 'Failed to create leaderboard entry', error });
  }
});

export default router;
