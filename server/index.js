import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import authRoutes from "./routes/auth.js";
import roadmapRoutes from "./routes/roadmaps.js";
import { authRequired } from "./middleware/auth.js";
import { initStore } from "./store/localStore.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;
const clientUrl = process.env.CLIENT_URL || "http://127.0.0.1:5173";

app.use(cors({ origin: clientUrl, credentials: true }));
app.use(express.json());
app.use(cookieParser());

await initStore();

try {
  await mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/student-roadmap", {
    serverSelectionTimeoutMS: 2000
  });
  console.log("MongoDB connected");
} catch {
  console.log("MongoDB unavailable. Using local persistent store for this run.");
}

app.get("/api/health", (req, res) => {
  res.json({ ok: true, database: mongoose.connection.readyState === 1 ? "mongodb" : "local" });
});

app.use("/api/auth", authRoutes);
app.use("/api/roadmaps", authRequired, roadmapRoutes);

app.listen(port, () => {
  console.log(`API running on http://127.0.0.1:${port}`);
});
