import bcrypt from "bcryptjs";
import User from "../models/User.js";
import Roadmap from "../models/Roadmap.js";

export async function createUser({ fullName, email, password }) {
  if (!fullName || !email || !password) throw new Error("All fields are required");

  const normalizedEmail = email.toLowerCase().trim();
  const passwordHash = await bcrypt.hash(password, 10);

  const existing = await User.findOne({ email: normalizedEmail });
  if (existing) throw new Error("Account already exists");

  const user = await User.create({ fullName, email: normalizedEmail, passwordHash });
  return publicUser(user);
}

export async function verifyUser({ email, password }) {
  if (!email || !password) throw new Error("Email and password are required");

  const normalizedEmail = email.toLowerCase().trim();
  const user = await User.findOne({ email: normalizedEmail });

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

export async function deleteUser(userId) {
  await User.deleteOne({ _id: userId });
  await Roadmap.deleteMany({ userId });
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
