import mongoose, { InferSchemaType, Model } from 'mongoose';

const leaderboardSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    score: {
      type: Number,
      required: true,
      min: 0,
    },
    rank: {
      type: Number,
      required: true,
      min: 1,
    },
  },
  {
    timestamps: true,
  },
);

export type LeaderboardDocument = InferSchemaType<typeof leaderboardSchema> & {
  _id: mongoose.Types.ObjectId;
};

const Leaderboard: Model<LeaderboardDocument> =
  (mongoose.models.Leaderboard as Model<LeaderboardDocument>) ||
  mongoose.model<LeaderboardDocument>('Leaderboard', leaderboardSchema);

export default Leaderboard;
