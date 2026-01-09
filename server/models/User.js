const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema(
  {
    age: Number,
    gender: String,
    heightCm: Number,
    weightKg: Number,
    activityLevel: String,
    dietaryPreferences: String,
    allergies: String,
  },
  { _id: false }
);

const goalsSchema = new mongoose.Schema(
  {
    focus: String,
    type: [String],
    weeklyWorkouts: Number,
    targetWeightKg: Number,
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    profile: profileSchema,
    goals: goalsSchema,
    onboardingCompleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
