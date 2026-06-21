import mongoose from "mongoose";
import Roadmap from "../models/Roadmap.js";
import { localStore, makeId, save } from "../store/localStore.js";
import { generateRoadmaps } from "./generator.js";

const usingMongo = () => mongoose.connection.readyState === 1;

export async function createOptions(userId, inputs) {
  const options = generateRoadmaps(inputs).map((roadmap) => ({
    ...roadmap,
    userId,
    chosen: false,
    completedTopics: []
  }));

  if (usingMongo()) {
    await Roadmap.deleteMany({ userId });
    const docs = await Roadmap.insertMany(options);
    return docs.map(cleanRoadmap);
  }

  const store = localStore();
  store.roadmaps = store.roadmaps.filter((roadmap) => roadmap.userId !== userId);
  const saved = options.map((roadmap) => ({ ...roadmap, _id: makeId("roadmap") }));
  store.roadmaps.push(...saved);
  await save();
  return saved.map(cleanRoadmap);
}

export async function listRoadmaps(userId) {
  const roadmaps = usingMongo()
    ? await Roadmap.find({ userId }).sort({ createdAt: -1 })
    : localStore().roadmaps.filter((roadmap) => roadmap.userId === userId).reverse();

  return roadmaps.map(cleanRoadmap);
}

export async function chooseRoadmap(userId, roadmapId) {
  if (usingMongo()) {
    await Roadmap.updateMany({ userId }, { chosen: false });
    const roadmap = await Roadmap.findOneAndUpdate({ _id: roadmapId, userId }, { chosen: true }, { new: true });
    return roadmap ? cleanRoadmap(roadmap) : null;
  }

  const store = localStore();
  store.roadmaps.forEach((roadmap) => {
    if (roadmap.userId === userId) roadmap.chosen = false;
  });
  const roadmap = store.roadmaps.find((item) => item._id === roadmapId && item.userId === userId);
  if (roadmap) roadmap.chosen = true;
  await save();
  return roadmap ? cleanRoadmap(roadmap) : null;
}

export async function updateTopic(userId, roadmapId, topicId, completed) {
  const roadmap = usingMongo()
    ? await Roadmap.findOne({ _id: roadmapId, userId })
    : localStore().roadmaps.find((item) => item._id === roadmapId && item.userId === userId);

  if (!roadmap) return null;

  const completedTopics = new Set(roadmap.completedTopics || []);
  if (completed) completedTopics.add(topicId);
  else completedTopics.delete(topicId);
  roadmap.completedTopics = Array.from(completedTopics);

  if (usingMongo()) await roadmap.save();
  else await save();

  return cleanRoadmap(roadmap);
}

export async function deleteRoadmap(userId, roadmapId) {
  if (usingMongo()) {
    const result = await Roadmap.deleteOne({ _id: roadmapId, userId });
    return result.deletedCount > 0;
  }

  const store = localStore();
  const before = store.roadmaps.length;
  store.roadmaps = store.roadmaps.filter((roadmap) => !(roadmap._id === roadmapId && roadmap.userId === userId));
  await save();
  return store.roadmaps.length < before;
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
