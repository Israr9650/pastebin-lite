import mongoose, { Schema } from "mongoose";

const PasteSchema = new Schema(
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

export default mongoose.models.Paste ||
  mongoose.model("Paste", PasteSchema);
