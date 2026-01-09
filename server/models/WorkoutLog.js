const mongoose = require("mongoose");

const workoutLogSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    date: { type: Date, required: true },
    type: { type: String, required: true },
    durationMinutes: { type: Number, required: true },
    calories: Number,
    notes: String,
    weightKg: Number,
    exercises: [
      {
        name: String,
        sets: Number,
        reps: Number,
        weightKg: Number,
        durationMinutes: Number,
        notes: String,
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("WorkoutLog", workoutLogSchema);
