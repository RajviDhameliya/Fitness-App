import { useEffect, useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useAuth } from "../state/AuthContext.jsx";
import { badgeClasses, cardClasses, formatWeek } from "../styles/ui.js";

const formatDate = (value) => new Date(value).toLocaleDateString();

function Dashboard() {
  const { api, user } = useAuth();
  const [logs, setLogs] = useState([]);
  const [progress, setProgress] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const [logsRes, progressRes] = await Promise.all([
        api.get("/api/logs"),
        api.get("/api/progress"),
      ]);
      setLogs(logsRes.data);
      setProgress(progressRes.data);
      setLoading(false);
    };
    load();
  }, [api]);

  const stats = useMemo(() => {
    const totalSessions = logs.length;
    const totalMinutes = logs.reduce((sum, log) => sum + log.durationMinutes, 0);
    const lastWorkout = logs[0]?.date ? formatDate(logs[0].date) : "No sessions yet";
    return { totalSessions, totalMinutes, lastWorkout };
  }, [logs]);

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <section className="space-y-8">
        <div className={cardClasses}>
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl text-slate-900">Today’s focus</h2>
              <p className="text-sm text-slate-500">
                Welcome back {user?.name || "athlete"}. Your coach is ready.
              </p>
            </div>
            <span className={badgeClasses}>
              {user?.goals?.type?.length ? user.goals.type.join(", ") : "General fitness"}
            </span>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-white/70 bg-white/80 px-4 py-4 text-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Total sessions
              </p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">{stats.totalSessions}</p>
            </div>
            <div className="rounded-2xl border border-white/70 bg-white/80 px-4 py-4 text-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Minutes trained
              </p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">{stats.totalMinutes}</p>
            </div>
            <div className="rounded-2xl border border-white/70 bg-white/80 px-4 py-4 text-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Last workout
              </p>
              <p className="mt-2 text-base font-semibold text-slate-900">{stats.lastWorkout}</p>
            </div>
          </div>
        </div>

        <div className={cardClasses}>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-2xl text-slate-900">Weekly progress</h2>
              <p className="text-sm text-slate-500">6-week rolling overview.</p>
            </div>
            <span className={badgeClasses}>Minutes + Calories</span>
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
                  <Bar dataKey="totalMinutes" fill="#0f172a" radius={[10, 10, 0, 0]} />
                  <Bar dataKey="calories" fill="#f97316" radius={[10, 10, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </section>

      <section className="space-y-8">
        <div className={cardClasses}>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-2xl text-slate-900">Recent workouts</h2>
              <p className="text-sm text-slate-500">Last 6 sessions.</p>
            </div>
            <span className={badgeClasses}>History</span>
          </div>
          <div className="mt-6 space-y-3">
            {logs.slice(0, 6).map((log) => (
              <div
                key={log._id}
                className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white/70 px-4 py-3 text-sm"
              >
                <div>
                  <p className="font-semibold text-slate-800">{log.type}</p>
                  <p className="text-xs text-slate-500">
                    {formatDate(log.date)} · {log.durationMinutes} min
                  </p>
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
      </section>
    </div>
  );
}

export default Dashboard;
