import { useEffect, useState } from "react";
import { useAuth } from "../state/AuthContext.jsx";
import { badgeClasses, buttonClasses, cardClasses } from "../styles/ui.js";

const initialLog = {
  date: "",
  type: "",
  durationMinutes: "",
  calories: "",
  notes: "",
  weightKg: "",
};

function Logs() {
  const { api, setStatus } = useAuth();
  const [logForm, setLogForm] = useState(initialLog);
  const [logs, setLogs] = useState([]);
  const [exercise, setExercise] = useState({
    name: "",
    sets: "",
    reps: "",
    weightKg: "",
    durationMinutes: "",
    notes: "",
  });
  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadLogs = async () => {
    const res = await api.get("/api/logs");
    setLogs(res.data);
  };

  useEffect(() => {
    loadLogs();
  }, [api]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus("");
    try {
      const payload = {
        date: logForm.date,
        type: logForm.type,
        durationMinutes: Number(logForm.durationMinutes),
        calories: logForm.calories ? Number(logForm.calories) : undefined,
        notes: logForm.notes || undefined,
        weightKg: logForm.weightKg ? Number(logForm.weightKg) : undefined,
        exercises: exercises.length ? exercises : undefined,
      };
      const res = await api.post("/api/logs", payload);
      setLogs((prev) => [res.data, ...prev]);
      setLogForm(initialLog);
      setExercises([]);
      setExercise({ name: "", sets: "", reps: "", weightKg: "", durationMinutes: "", notes: "" });
      setStatus("Workout logged. Keep the momentum!");
    } catch (error) {
      setStatus("Could not log workout.");
    } finally {
      setLoading(false);
    }
  };

  const handleAddExercise = () => {
    if (!exercise.name.trim()) return;
    setExercises((prev) => [
      ...prev,
      {
        name: exercise.name.trim(),
        sets: exercise.sets ? Number(exercise.sets) : undefined,
        reps: exercise.reps ? Number(exercise.reps) : undefined,
        weightKg: exercise.weightKg ? Number(exercise.weightKg) : undefined,
        durationMinutes: exercise.durationMinutes ? Number(exercise.durationMinutes) : undefined,
        notes: exercise.notes || undefined,
      },
    ]);
    setExercise({ name: "", sets: "", reps: "", weightKg: "", durationMinutes: "", notes: "" });
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
      <div className={cardClasses}>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl text-slate-900">Log a workout</h2>
            <p className="text-sm text-slate-500">Simple entries keep progress visible.</p>
          </div>
          <span className={badgeClasses}>{logs.length} logs</span>
        </div>
        <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Date
              </label>
              <input
                className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
                type="date"
                value={logForm.date}
                onChange={(event) => setLogForm((prev) => ({ ...prev, date: event.target.value }))}
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Workout type
              </label>
              <input
                className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
                value={logForm.type}
                onChange={(event) => setLogForm((prev) => ({ ...prev, type: event.target.value }))}
                placeholder="Strength, Yoga, Run"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Duration (min)
              </label>
              <input
                className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
                type="number"
                value={logForm.durationMinutes}
                onChange={(event) =>
                  setLogForm((prev) => ({ ...prev, durationMinutes: event.target.value }))
                }
                placeholder="45"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Calories
              </label>
              <input
                className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
                type="number"
                value={logForm.calories}
                onChange={(event) => setLogForm((prev) => ({ ...prev, calories: event.target.value }))}
                placeholder="220"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Body weight (kg)
              </label>
              <input
                className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
                type="number"
                value={logForm.weightKg}
                onChange={(event) => setLogForm((prev) => ({ ...prev, weightKg: event.target.value }))}
                placeholder="60"
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Notes
            </label>
            <textarea
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
              rows="3"
              value={logForm.notes}
              onChange={(event) => setLogForm((prev) => ({ ...prev, notes: event.target.value }))}
              placeholder="How did it feel?"
            />
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white/70 p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Exercises
              </p>
              <span className="text-xs text-slate-500">{exercises.length} added</span>
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              <input
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                value={exercise.name}
                onChange={(event) => setExercise((prev) => ({ ...prev, name: event.target.value }))}
                placeholder="Exercise name"
              />
              <input
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                type="number"
                value={exercise.sets}
                onChange={(event) => setExercise((prev) => ({ ...prev, sets: event.target.value }))}
                placeholder="Sets"
              />
              <input
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                type="number"
                value={exercise.reps}
                onChange={(event) => setExercise((prev) => ({ ...prev, reps: event.target.value }))}
                placeholder="Reps"
              />
            </div>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              <input
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                type="number"
                value={exercise.weightKg}
                onChange={(event) => setExercise((prev) => ({ ...prev, weightKg: event.target.value }))}
                placeholder="Weight (kg)"
              />
              <input
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                type="number"
                value={exercise.durationMinutes}
                onChange={(event) =>
                  setExercise((prev) => ({ ...prev, durationMinutes: event.target.value }))
                }
                placeholder="Duration (min)"
              />
            </div>
            <div className="mt-3">
              <input
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                value={exercise.notes}
                onChange={(event) => setExercise((prev) => ({ ...prev, notes: event.target.value }))}
                placeholder="Notes"
              />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600"
                type="button"
                onClick={handleAddExercise}
              >
                Add exercise
              </button>
              {exercises.map((item, index) => (
                <span
                  key={`${item.name}-${index}`}
                  className="rounded-full bg-slate-900 px-3 py-1 text-xs text-white"
                >
                  {item.name}
                </span>
              ))}
            </div>
          </div>
          <button className={buttonClasses} type="submit" disabled={loading}>
            Save workout
          </button>
        </form>
      </div>

      <div className={cardClasses}>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl text-slate-900">Recent workouts</h2>
            <p className="text-sm text-slate-500">Last 10 sessions.</p>
          </div>
          <span className={badgeClasses}>History</span>
        </div>
        <div className="mt-6 space-y-3">
          {logs.slice(0, 10).map((log) => (
            <div
              key={log._id}
              className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white/70 px-4 py-3 text-sm"
            >
              <div>
                <p className="font-semibold text-slate-800">{log.type}</p>
                <p className="text-xs text-slate-500">
                  {new Date(log.date).toLocaleDateString()} · {log.durationMinutes} min
                </p>
                {log.notes ? <p className="text-xs text-slate-400">{log.notes}</p> : null}
                {log.exercises?.length ? (
                  <div className="mt-1 flex flex-wrap gap-2 text-xs text-slate-400">
                    {log.exercises.map((item, index) => (
                      <span key={`${item.name}-${index}`} className="rounded-full bg-slate-100 px-2 py-1">
                        {item.name}
                        {item.sets ? ` · ${item.sets}x${item.reps || ""}` : ""}
                        {item.weightKg ? ` · ${item.weightKg}kg` : ""}
                        {item.durationMinutes ? ` · ${item.durationMinutes}min` : ""}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
              <span className="text-sm font-semibold text-slate-700">
                {log.calories ? `${log.calories} cal` : "Logged"}
              </span>
            </div>
          ))}
          {logs.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-white/70 px-4 py-6 text-center text-sm text-slate-500">
              No workouts logged yet.
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default Logs;
