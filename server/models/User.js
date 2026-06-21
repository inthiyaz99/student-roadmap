import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    settings: {
      notifications: { type: Boolean, default: true },
      lightTheme: { type: Boolean, default: true },
      progressPreference: { type: String, default: "weekly" }
    }
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model("User", userSchema);
