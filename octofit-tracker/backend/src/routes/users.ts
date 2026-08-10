import { Router } from 'express';
import mongoose from 'mongoose';
import { isDatabaseConnected } from '../config/database';
import { fallbackUsers } from '../data/fallbackStore';
import User from '../models/User';

const router = Router();

router.get('/', async (_req, res) => {
  try {
    if (!isDatabaseConnected()) {
      return res.json([...fallbackUsers].sort((a, b) => a.username.localeCompare(b.username)));
    }

    const users = await User.find().sort({ username: 1 });
    return res.json(users);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch users', error });
  }
});

router.post('/', async (req, res) => {
  try {
    if (!isDatabaseConnected()) {
      const user = new User(req.body);
      await user.validate();
      const fallbackUser = {
        _id: new mongoose.Types.ObjectId(),
        username: user.username,
        email: user.email,
        password: user.password,
      };
      fallbackUsers.push(fallbackUser);
      return res.status(201).json(fallbackUser);
    }

    const user = await User.create(req.body);
    return res.status(201).json(user);
  } catch (error) {
    return res.status(400).json({ message: 'Failed to create user', error });
  }
});

router.get('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid user id' });
    }

    if (!isDatabaseConnected()) {
      const user = fallbackUsers.find((entry) => entry._id.equals(req.params.id));

      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      return res.json(user);
    }

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.json(user);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch user', error });
  }
});

export default router;
