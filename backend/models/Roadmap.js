import mongoose from "mongoose";

const roadmapSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, index: true },
    title: { type: String, required: true },
    style: { type: String, required: true },
    inputs: { type: Object, required: true },
    topics: { type: Array, default: [] },
    milestones: { type: Array, default: [] },
    weeklyStructure: { type: Array, default: [] },
    intensity: { type: String, default: "" },
    startDate: { type: String, required: true },
    endDate: { type: String, required: true },
    durationDays: { type: Number, required: true },
    chosen: { type: Boolean, default: false },
    completedTopics: { type: Array, default: [] }
  },
  { timestamps: true }
);

export default mongoose.models.Roadmap || mongoose.model("Roadmap", roadmapSchema);
