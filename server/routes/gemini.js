const express = require("express");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const { z } = require("zod");
const auth = require("../middleware/auth");
const User = require("../models/User");
const SessionLog = require("../models/SessionLog");

const router = express.Router();

const chatSchema = z.object({
  message: z.string().min(1),
  mode: z.enum(["plan", "nutrition", "chat", "workout"]).default("chat"),
});

const buildContext = (user) => {
  const profile = user.profile || {};
  const goals = user.goals || {};

  return [
    "You are a friendly, practical fitness coach.",
    "Keep answers concise, actionable, and beginner friendly.",
    "Use bullet points when helpful.",
    `User profile: age ${profile.age || "n/a"}, gender ${profile.gender || "n/a"}, height ${profile.heightCm || "n/a"} cm, weight ${profile.weightKg || "n/a"} kg, activity ${profile.activityLevel || "n/a"}, dietary ${profile.dietaryPreferences || "n/a"}, allergies ${profile.allergies || "none"}.`,
    `Goals: focus ${goals.focus || "general fitness"}, types ${(goals.type || []).join(", ") || "n/a"}, weekly workouts ${goals.weeklyWorkouts || "n/a"}, target weight ${goals.targetWeightKg || "n/a"} kg.`,
  ].join(" ");
};

router.post("/chat", auth, async (req, res) => {
  const parsed = chatSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: "Invalid payload" });
  }

  try {
    const { message, mode } = parsed.data;
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ message: "Gemini API key missing" });
    }

    const prompt = `${buildContext(user)}\nMode: ${mode}.\nUser: ${message}`;
    const genAI = new GoogleGenerativeAI(apiKey);
    const modelName = process.env.GEMINI_MODEL || "models/gemini-2.5-flash";
    const model = genAI.getGenerativeModel({ model: modelName });
    const result = await model.generateContent(prompt);
    const reply = result.response.text();

    await SessionLog.create({
      user: user.id,
      topic: mode,
      messages: [
        { role: "user", content: message },
        { role: "assistant", content: reply },
      ],
    });

    return res.json({ reply });
  } catch (error) {
    const message = error?.message || "Gemini request failed";
    const status = message.includes("429") ? 429 : 502;
    console.error("Gemini error:", message);
    return res.status(status).json({ message });
  }
});

router.get("/history", auth, async (req, res) => {
  const logs = await SessionLog.find({ user: req.userId })
    .sort({ createdAt: -1 })
    .limit(20);

  const messages = logs
    .flatMap((log) => log.messages)
    .slice(-40)
    .map((msg) => ({ role: msg.role, content: msg.content }));

  return res.json({ messages });
});

module.exports = router;
