import Roadmap from "../models/Roadmap.js";
import { generateRoadmaps } from "./generator.js";

export async function createOptions(userId, inputs) {
  const options = generateRoadmaps(inputs).map((roadmap) => ({
    ...roadmap,
    userId,
    chosen: false,
    completedTopics: []
  }));

  await Roadmap.deleteMany({ userId });
  const docs = await Roadmap.insertMany(options);
  return docs.map(cleanRoadmap);
}

export async function listRoadmaps(userId) {
  const roadmaps = await Roadmap.find({ userId }).sort({ createdAt: -1 });
  return roadmaps.map(cleanRoadmap);
}

export async function chooseRoadmap(userId, roadmapId) {
  await Roadmap.updateMany({ userId }, { chosen: false });
  const roadmap = await Roadmap.findOneAndUpdate({ _id: roadmapId, userId }, { chosen: true }, { new: true });
  return roadmap ? cleanRoadmap(roadmap) : null;
}

export async function updateTopic(userId, roadmapId, topicId, completed) {
  const roadmap = await Roadmap.findOne({ _id: roadmapId, userId });
  if (!roadmap) return null;

  const completedTopics = new Set(roadmap.completedTopics || []);
  if (completed) completedTopics.add(topicId);
  else completedTopics.delete(topicId);
  roadmap.completedTopics = Array.from(completedTopics);

  await roadmap.save();
  return cleanRoadmap(roadmap);
}

export async function deleteRoadmap(userId, roadmapId) {
  const result = await Roadmap.deleteOne({ _id: roadmapId, userId });
  return result.deletedCount > 0;
}

export function progressFor(roadmap) {
  const totalTopics = roadmap.topics.length || 1;
  const completedTopics = roadmap.completedTopics.length;
  const percentage = Math.round((completedTopics / totalTopics) * 100);
  const currentTopic = roadmap.topics.find((topic) => !roadmap.completedTopics.includes(topic.id))?.name || "Roadmap complete";

  return {
    percentage,
    completedTopics,
    totalTopics,
    currentTopic,
    milestones: roadmap.milestones,
    completedMilestones: Math.min(roadmap.milestones.length, Math.floor(completedTopics / 2)),
    estimatedCompletion: roadmap.endDate,
    encouragement: percentage >= 100 ? "Roadmap completed" : completedTopics > 0 ? "Keep moving" : "Start steady"
  };
}

function cleanRoadmap(roadmap) {
  return {
    id: String(roadmap._id),
    title: roadmap.title,
    style: roadmap.style,
    inputs: roadmap.inputs,
    topics: roadmap.topics,
    milestones: roadmap.milestones,
    weeklyStructure: roadmap.weeklyStructure || [],
    intensity: roadmap.intensity,
    startDate: roadmap.startDate,
    endDate: roadmap.endDate,
    durationDays: roadmap.durationDays,
    completionEstimate: `${roadmap.durationDays} days`,
    chosen: roadmap.chosen,
    completedTopics: roadmap.completedTopics || []
  };
}
