import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import User from "../models/User.js";
import { localStore, makeId, save } from "../store/localStore.js";

const usingMongo = () => mongoose.connection.readyState === 1;

export async function createUser({ fullName, email, password }) {
  if (!fullName || !email || !password) throw new Error("All fields are required");

  const normalizedEmail = email.toLowerCase().trim();
  const passwordHash = await bcrypt.hash(password, 10);

  if (usingMongo()) {
    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) throw new Error("Account already exists");
    const user = await User.create({ fullName, email: normalizedEmail, passwordHash });
    return publicUser(user);
  }

  const store = localStore();
  if (store.users.some((user) => user.email === normalizedEmail)) throw new Error("Account already exists");

  const user = { _id: makeId("user"), fullName, email: normalizedEmail, passwordHash };
  store.users.push(user);
  await save();
  return publicUser(user);
}

export async function verifyUser({ email, password }) {
  if (!email || !password) throw new Error("Email and password are required");

  const normalizedEmail = email.toLowerCase().trim();
  const user = usingMongo()
    ? await User.findOne({ email: normalizedEmail })
    : localStore().users.find((item) => item.email === normalizedEmail);

  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    throw new Error("Invalid email or password");
  }

  return publicUser(user);
}

export async function updateUser(userId, updates) {
  const nextSettings = {
    notifications: Boolean(updates.notifications),
    lightTheme: updates.lightTheme !== false,
    progressPreference: updates.progressPreference || "weekly"
  };

  if (usingMongo()) {
    const user = await User.findById(userId);
    if (!user) throw new Error("User not found");

    if (updates.email && updates.email !== user.email) {
      const existing = await User.findOne({ email: updates.email.toLowerCase().trim() });
      if (existing) throw new Error("Email already in use");
      user.email = updates.email.toLowerCase().trim();
    }
    if (updates.fullName) user.fullName = updates.fullName;
    if (updates.password) user.passwordHash = await bcrypt.hash(updates.password, 10);
    user.settings = nextSettings;
    await user.save();
    return publicUser(user);
  }

  const store = localStore();
  const user = store.users.find((item) => item._id === userId);
  if (!user) throw new Error("User not found");

  if (updates.email && updates.email !== user.email) {
    const normalizedEmail = updates.email.toLowerCase().trim();
    if (store.users.some((item) => item.email === normalizedEmail && item._id !== userId)) {
      throw new Error("Email already in use");
    }
    user.email = normalizedEmail;
  }
  if (updates.fullName) user.fullName = updates.fullName;
  if (updates.password) user.passwordHash = await bcrypt.hash(updates.password, 10);
  user.settings = nextSettings;
  await save();
  return publicUser(user);
}

export async function deleteUser(userId) {
  if (usingMongo()) {
    await User.deleteOne({ _id: userId });
    return true;
  }

  const store = localStore();
  store.users = store.users.filter((user) => user._id !== userId);
  store.roadmaps = store.roadmaps.filter((roadmap) => roadmap.userId !== userId);
  await save();
  return true;
}

export function publicUser(user) {
  return {
    id: String(user._id),
    fullName: user.fullName,
    email: user.email,
    settings: user.settings || {
      notifications: true,
      lightTheme: true,
      progressPreference: "weekly"
    }
  };
}
