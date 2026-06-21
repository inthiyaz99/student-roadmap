import express from "express";
import jwt from "jsonwebtoken";
import { authRequired } from "../middleware/auth.js";
import { createUser, deleteUser, updateUser, verifyUser } from "../services/users.js";

const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const user = await createUser(req.body);
    res.status(201).json({ user });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const user = await verifyUser(req.body);
    const token = jwt.sign(user, process.env.JWT_SECRET || "dev-secret", { expiresIn: "7d" });
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
      maxAge: 7 * 24 * 60 * 60 * 1000
    });
    res.json({ user });
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
});

router.get("/me", authRequired, (req, res) => {
  res.json({ user: req.user });
});

router.post("/logout", (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logged out" });
});

router.patch("/settings", authRequired, async (req, res) => {
  try {
    const user = await updateUser(req.user.id, req.body);
    const token = jwt.sign(user, process.env.JWT_SECRET || "dev-secret", { expiresIn: "7d" });
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
      maxAge: 7 * 24 * 60 * 60 * 1000
    });
    res.json({ user });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete("/account", authRequired, async (req, res) => {
  await deleteUser(req.user.id);
  res.clearCookie("token");
  res.json({ message: "Account deleted" });
});

export default router;
