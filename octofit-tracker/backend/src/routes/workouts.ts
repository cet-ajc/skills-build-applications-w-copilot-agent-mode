import { Router } from 'express';
import mongoose from 'mongoose';
import { isDatabaseConnected } from '../config/database';
import { fallbackWorkouts } from '../data/fallbackStore';
import Workout from '../models/Workout';

const router = Router();

router.get('/', async (_req, res) => {
  try {
    if (!isDatabaseConnected()) {
      return res.json([...fallbackWorkouts].sort((a, b) => a.name.localeCompare(b.name)));
    }

    const workouts = await Workout.find().sort({ name: 1 });
    return res.json(workouts);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch workouts', error });
  }
});

router.post('/', async (req, res) => {
  try {
    if (!isDatabaseConnected()) {
      const workout = new Workout(req.body);
      await workout.validate();
      const fallbackWorkout = {
        _id: new mongoose.Types.ObjectId(),
        name: workout.name,
        description: workout.description,
        exercises: workout.exercises,
      };
      fallbackWorkouts.push(fallbackWorkout);
      return res.status(201).json(fallbackWorkout);
    }

    const workout = await Workout.create(req.body);
    return res.status(201).json(workout);
  } catch (error) {
    return res.status(400).json({ message: 'Failed to create workout', error });
  }
});

export default router;
