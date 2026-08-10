import { Router } from 'express';
import mongoose from 'mongoose';
import { isDatabaseConnected } from '../config/database';
import {
  fallbackActivities,
  fallbackUsers,
  populateFallbackActivity,
} from '../data/fallbackStore';
import Activity from '../models/Activity';

const router = Router();

router.get('/', async (_req, res) => {
  try {
    if (!isDatabaseConnected()) {
      return res.json(
        [...fallbackActivities]
          .sort((a, b) => b.date.getTime() - a.date.getTime())
          .map(populateFallbackActivity),
      );
    }

    const activities = await Activity.find()
      .populate('user')
      .sort({ date: -1 });
    return res.json(activities);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch activities', error });
  }
});

router.post('/', async (req, res) => {
  try {
    if (!isDatabaseConnected()) {
      const activity = new Activity(req.body);
      await activity.validate();
      const userExists = fallbackUsers.some((user) => user._id.equals(req.body.user));

      if (!userExists) {
        return res.status(400).json({ message: 'User does not exist' });
      }

      const fallbackActivity = {
        _id: new mongoose.Types.ObjectId(),
        user: new mongoose.Types.ObjectId(req.body.user),
        type: activity.type,
        duration: activity.duration,
        date: new Date(activity.date),
      };
      fallbackActivities.push(fallbackActivity);
      return res.status(201).json(populateFallbackActivity(fallbackActivity));
    }

    const activity = await Activity.create(req.body);
    const populatedActivity = await Activity.findById(activity._id).populate('user');
    return res.status(201).json(populatedActivity);
  } catch (error) {
    return res.status(400).json({ message: 'Failed to create activity', error });
  }
});

router.get('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid activity id' });
    }

    if (!isDatabaseConnected()) {
      const activity = fallbackActivities.find((entry) => entry._id.equals(req.params.id));

      if (!activity) {
        return res.status(404).json({ message: 'Activity not found' });
      }

      return res.json(populateFallbackActivity(activity));
    }

    const activity = await Activity.findById(req.params.id).populate('user');

    if (!activity) {
      return res.status(404).json({ message: 'Activity not found' });
    }

    return res.json(activity);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch activity', error });
  }
});

export default router;
