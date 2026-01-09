const express = require("express");
const { z } = require("zod");
const User = require("../models/User");
const auth = require("../middleware/auth");

const router = express.Router();

const profileSchema = z.object({
  name: z.string().min(1).optional(),
  profile: z
    .object({
      age: z.number().int().positive().optional(),
      gender: z.string().optional(),
      heightCm: z.number().positive().optional(),
      weightKg: z.number().positive().optional(),
      activityLevel: z.string().optional(),
      dietaryPreferences: z.string().optional(),
      allergies: z.string().optional(),
    })
    .optional(),
  goals: z
    .object({
      focus: z.string().optional(),
      type: z.array(z.string()).optional(),
      weeklyWorkouts: z.number().int().positive().optional(),
      targetWeightKg: z.number().positive().optional(),
    })
    .optional(),
  onboardingCompleted: z.boolean().optional(),
});

router.get("/", auth, async (req, res) => {
  const user = await User.findById(req.userId).select("-passwordHash");
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  return res.json(user);
});

router.put("/", auth, async (req, res) => {
  const parsed = profileSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: "Invalid payload" });
  }

  const update = parsed.data;
  const user = await User.findByIdAndUpdate(req.userId, update, {
    new: true,
  }).select("-passwordHash");
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  return res.json(user);
});

router.post("/reset", auth, async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.userId,
    { profile: {}, goals: {}, onboardingCompleted: false },
    { new: true }
  ).select("-passwordHash");
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  return res.json(user);
});

module.exports = router;
