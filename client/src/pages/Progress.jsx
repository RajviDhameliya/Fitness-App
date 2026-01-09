import { useEffect, useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useAuth } from "../state/AuthContext.jsx";
import { badgeClasses, cardClasses, formatWeek } from "../styles/ui.js";

function Progress() {
  const { api, user } = useAuth();
  const [progress, setProgress] = useState([]);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const [progressRes, logsRes] = await Promise.all([
        api.get("/api/progress"),
        api.get("/api/logs"),
      ]);
      setProgress(progressRes.data);
      setLogs(logsRes.data);
      setLoading(false);
    };
    load();
  }, [api]);

  const weightTrend = useMemo(() => {
    return logs
      .filter((log) => log.weightKg)
      .slice()
      .reverse()
      .map((log) => ({
        date: log.date,
        weightKg: log.weightKg,
      }));
  }, [logs]);

  const goalProgress = useMemo(() => {
    const target = user?.goals?.targetWeightKg;
    const current = weightTrend.length ? weightTrend[weightTrend.length - 1].weightKg : null;
    const start = user?.profile?.weightKg || current;
    if (!target || !current || !start || start === target) return null;
    const totalChange = Math.abs(start - target);
    const currentChange = Math.abs(start - current);
    const percent = Math.min(100, Math.round((currentChange / totalChange) * 100));
    return { percent, target, current };
  }, [user, weightTrend]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className={cardClasses}>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl text-slate-900">Workout frequency</h2>
            <p className="text-sm text-slate-500">6-week rolling overview.</p>
          </div>
          <span className={badgeClasses}>Sessions + Calories</span>
        </div>
        <div className="mt-6 h-72">
          {loading ? (
            <div className="flex h-full items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white/70 text-sm text-slate-500">
              Loading chart...
            </div>
          ) : progress.length === 0 ? (
            <div className="flex h-full items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white/70 text-sm text-slate-500">
              Log workouts to unlock charts.
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={progress} margin={{ left: 10, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="weekStart" tickFormatter={formatWeek} stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip
                  labelFormatter={(value) => `Week of ${formatWeek(value)}`}
                  contentStyle={{ borderRadius: "12px", borderColor: "#e2e8f0" }}
                />
                <Legend />
                <Bar dataKey="sessions" fill="#0f172a" radius={[10, 10, 0, 0]} />
                <Bar dataKey="calories" fill="#f97316" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      <div className={cardClasses}>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl text-slate-900">Weight trend</h2>
            <p className="text-sm text-slate-500">Based on logged weigh-ins.</p>
          </div>
          <span className={badgeClasses}>Weight kg</span>
        </div>
        <div className="mt-6 h-72">
          {loading ? (
            <div className="flex h-full items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white/70 text-sm text-slate-500">
              Loading chart...
            </div>
          ) : weightTrend.length === 0 ? (
            <div className="flex h-full items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white/70 text-sm text-slate-500">
              Add weight in workout logs to track trends.
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weightTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="date" tickFormatter={formatWeek} stroke="#64748b" />
                <YAxis stroke="#64748b" domain={["auto", "auto"]} />
                <Tooltip
                  labelFormatter={(value) => `Logged ${formatWeek(value)}`}
                  contentStyle={{ borderRadius: "12px", borderColor: "#e2e8f0" }}
                />
                <Line type="monotone" dataKey="weightKg" stroke="#1d4ed8" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      <div className={cardClasses}>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl text-slate-900">Goal progress</h2>
            <p className="text-sm text-slate-500">Based on target weight.</p>
          </div>
          <span className={badgeClasses}>
            {user?.goals?.type?.length ? user.goals.type.join(", ") : "Goal"}
          </span>
        </div>
        <div className="mt-6">
          {goalProgress ? (
            <div>
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span>Current: {goalProgress.current} kg</span>
                <span>Target: {goalProgress.target} kg</span>
              </div>
              <div className="mt-3 h-3 rounded-full bg-slate-200">
                <div
                  className="h-3 rounded-full bg-emerald-500"
                  style={{ width: `${goalProgress.percent}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-slate-500">{goalProgress.percent}% toward goal.</p>
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-white/70 px-4 py-6 text-center text-sm text-slate-500">
              Add weight logs and a target weight to see goal progress.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Progress;
