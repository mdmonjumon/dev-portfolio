import mongoose, { Schema, Document, model, models } from 'mongoose';

export interface IProject extends Document {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  live?: string;
  image?: string;
  category: string;
  gradient: string;
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema = new Schema<IProject>(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
    },
    tech: {
      type: [String],
      required: true,
    },
    github: {
      type: String,
      trim: true,
    },
    live: {
      type: String,
      trim: true,
    },
    image: {
      type: String,
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
    },
    gradient: {
      type: String,
      required: [true, 'Gradient is required'],
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

export const Project = models.Project || model<IProject>('Project', ProjectSchema);
