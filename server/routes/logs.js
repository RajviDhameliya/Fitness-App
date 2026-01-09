const express = require("express");
const { z } = require("zod");
const WorkoutLog = require("../models/WorkoutLog");
const auth = require("../middleware/auth");

const router = express.Router();

const logSchema = z.object({
  date: z.string().min(1),
  type: z.string().min(1),
  durationMinutes: z.number().int().positive(),
  calories: z.number().int().positive().optional(),
  notes: z.string().optional(),
  weightKg: z.number().positive().optional(),
  exercises: z
    .array(
      z.object({
        name: z.string().min(1),
        sets: z.number().int().positive().optional(),
        reps: z.number().int().positive().optional(),
        weightKg: z.number().positive().optional(),
        durationMinutes: z.number().int().positive().optional(),
        notes: z.string().optional(),
      })
    )
    .optional(),
});

router.post("/", auth, async (req, res) => {
  const parsed = logSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: "Invalid payload" });
  }

  const log = await WorkoutLog.create({
    user: req.userId,
    ...parsed.data,
    date: new Date(parsed.data.date),
  });

  return res.status(201).json(log);
});

router.get("/", auth, async (req, res) => {
  const logs = await WorkoutLog.find({ user: req.userId }).sort({ date: -1 });
  return res.json(logs);
});

module.exports = router;
