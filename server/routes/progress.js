const express = require("express");
const WorkoutLog = require("../models/WorkoutLog");
const auth = require("../middleware/auth");

const router = express.Router();

const getWeekStart = (date) => {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  d.setDate(diff);
  d.setHours(0, 0, 0, 0);
  return d;
};

router.get("/", auth, async (req, res) => {
  const weeks = 6;
  const today = new Date();
  const currentWeekStart = getWeekStart(today);
  const startDate = new Date(currentWeekStart);
  startDate.setDate(startDate.getDate() - (weeks - 1) * 7);

  const logs = await WorkoutLog.find({
    user: req.userId,
    date: { $gte: startDate },
  }).sort({ date: 1 });

  const buckets = new Map();
  for (let i = 0; i < weeks; i += 1) {
    const bucketStart = new Date(startDate);
    bucketStart.setDate(startDate.getDate() + i * 7);
    const key = bucketStart.toISOString().slice(0, 10);
    buckets.set(key, {
      weekStart: key,
      sessions: 0,
      totalMinutes: 0,
      calories: 0,
    });
  }

  logs.forEach((log) => {
    const weekStart = getWeekStart(log.date).toISOString().slice(0, 10);
    const bucket = buckets.get(weekStart);
    if (bucket) {
      bucket.sessions += 1;
      bucket.totalMinutes += log.durationMinutes;
      bucket.calories += log.calories || 0;
    }
  });

  return res.json(Array.from(buckets.values()));
});

module.exports = router;
