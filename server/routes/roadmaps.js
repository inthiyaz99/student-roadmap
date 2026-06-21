import express from "express";
import { chooseRoadmap, createOptions, deleteRoadmap, listRoadmaps, progressFor, updateTopic } from "../services/roadmaps.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const roadmaps = await listRoadmaps(req.user.id);
  res.json({ roadmaps, chosen: roadmaps.find((roadmap) => roadmap.chosen) || null });
});

router.post("/generate", async (req, res) => {
  const roadmaps = await createOptions(req.user.id, req.body);
  res.status(201).json({ roadmaps });
});

router.post("/:id/choose", async (req, res) => {
  const roadmap = await chooseRoadmap(req.user.id, req.params.id);
  if (!roadmap) return res.status(404).json({ message: "Roadmap not found" });
  res.json({ roadmap });
});

router.patch("/:id/topics/:topicId", async (req, res) => {
  const roadmap = await updateTopic(req.user.id, req.params.id, req.params.topicId, req.body.completed);
  if (!roadmap) return res.status(404).json({ message: "Roadmap not found" });
  res.json({ roadmap, progress: progressFor(roadmap) });
});

router.delete("/:id", async (req, res) => {
  const deleted = await deleteRoadmap(req.user.id, req.params.id);
  if (!deleted) return res.status(404).json({ message: "Roadmap not found" });
  res.json({ message: "Roadmap deleted" });
});

router.get("/:id/progress", async (req, res) => {
  const roadmaps = await listRoadmaps(req.user.id);
  const roadmap = roadmaps.find((item) => item.id === req.params.id);
  if (!roadmap) return res.status(404).json({ message: "Roadmap not found" });
  res.json({ roadmap, progress: progressFor(roadmap) });
});

export default router;
