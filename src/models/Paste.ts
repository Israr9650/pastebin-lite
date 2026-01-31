import mongoose, { Schema, Document, Model } from "mongoose";

export interface IPaste {
  content: string;
  expiresAt: Date | null;
  maxViews: number | null;
  views: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface IPasteDocument extends IPaste, Document { }

const PasteSchema = new Schema<IPasteDocument>(
  {
    content: {
      type: String,
      required: true,
      trim: true,
    },
    expiresAt: {
      type: Date,
      default: null,
    },
    maxViews: {
      type: Number,
      default: null,
      min: 1,
    },
    views: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  { timestamps: true }
);

PasteSchema.index({ expiresAt: 1 });
PasteSchema.index({ views: 1, maxViews: 1 });

export default (mongoose.models.Paste as Model<IPasteDocument>) ||
  mongoose.model<IPasteDocument>("Paste", PasteSchema);
