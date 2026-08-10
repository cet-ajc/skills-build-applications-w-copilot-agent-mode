import { Router } from 'express';
import mongoose from 'mongoose';
import { isDatabaseConnected } from '../config/database';
import { fallbackTeams, fallbackUsers, populateFallbackTeam } from '../data/fallbackStore';
import Team from '../models/Team';

const router = Router();

router.get('/', async (_req, res) => {
  try {
    if (!isDatabaseConnected()) {
      return res.json(
        [...fallbackTeams]
          .sort((a, b) => a.name.localeCompare(b.name))
          .map(populateFallbackTeam),
      );
    }

    const teams = await Team.find().populate('members').sort({ name: 1 });
    return res.json(teams);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch teams', error });
  }
});

router.post('/', async (req, res) => {
  try {
    if (!isDatabaseConnected()) {
      const team = new Team(req.body);
      await team.validate();
      const memberIds = Array.isArray(req.body.members)
        ? req.body.members.map((memberId: string) => new mongoose.Types.ObjectId(memberId))
        : [];

      const allMembersExist = memberIds.every((memberId: mongoose.Types.ObjectId) =>
        fallbackUsers.some((user) => user._id.equals(memberId)),
      );

      if (!allMembersExist) {
        return res.status(400).json({ message: 'One or more members do not exist' });
      }

      const fallbackTeam = {
        _id: new mongoose.Types.ObjectId(),
        name: team.name,
        members: memberIds,
      };
      fallbackTeams.push(fallbackTeam);
      return res.status(201).json(populateFallbackTeam(fallbackTeam));
    }

    const team = await Team.create(req.body);
    const populatedTeam = await Team.findById(team._id).populate('members');
    return res.status(201).json(populatedTeam);
  } catch (error) {
    return res.status(400).json({ message: 'Failed to create team', error });
  }
});

router.get('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid team id' });
    }

    if (!isDatabaseConnected()) {
      const team = fallbackTeams.find((entry) => entry._id.equals(req.params.id));

      if (!team) {
        return res.status(404).json({ message: 'Team not found' });
      }

      return res.json(populateFallbackTeam(team));
    }

    const team = await Team.findById(req.params.id).populate('members');

    if (!team) {
      return res.status(404).json({ message: 'Team not found' });
    }

    return res.json(team);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch team', error });
  }
});

export default router;
