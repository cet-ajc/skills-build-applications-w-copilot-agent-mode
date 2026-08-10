import mongoose, { InferSchemaType, Model } from 'mongoose';

const teamSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    members: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
  },
  {
    timestamps: true,
  },
);

export type TeamDocument = InferSchemaType<typeof teamSchema> & {
  _id: mongoose.Types.ObjectId;
};

const Team: Model<TeamDocument> =
  (mongoose.models.Team as Model<TeamDocument>) ||
  mongoose.model<TeamDocument>('Team', teamSchema);

export default Team;
