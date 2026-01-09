import { useEffect } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../state/AuthContext.jsx";
import { badgeClasses, secondaryButtonClasses } from "../styles/ui.js";
import ChatWidget from "../components/ChatWidget.jsx";

const navItems = [
  { to: "/app", label: "Dashboard" },
  { to: "/app/logs", label: "Workout Log" },
  { to: "/app/progress", label: "Progress Tracking" },
  { to: "/app/profile", label: "Profile Settings" },
];

const linkBase =
  "rounded-full px-4 py-2 text-sm font-semibold transition";

function Layout() {
  const { logout, user, status, setStatus } = useAuth();
  const location = useLocation();

  useEffect(() => {
    setStatus("");
  }, [location.pathname, setStatus]);

  return (
    <div className="min-h-screen px-4 pb-12 pt-6 md:px-8">
      <div className="mx-auto mb-6 flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 rounded-3xl border border-white/60 bg-white/70 px-6 py-4 shadow-xl shadow-slate-900/10 backdrop-blur">
        <div className="flex-1 text-center md:text-left">
          <h1 className="font-display text-3xl text-slate-900">Reaidy Fitness Coach</h1>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className={badgeClasses}>{user?.name || "Coach"}</span>
          <button
            className={secondaryButtonClasses}
            type="button"
            onClick={() => {
              setStatus("");
              logout();
            }}
          >
            Sign out
          </button>
        </div>
      </div>

      <div className="mx-auto grid w-full max-w-7xl gap-6 lg:grid-cols-[260px_1fr]">
        <aside className="rounded-3xl border border-white/60 bg-white/70 p-6 shadow-xl shadow-slate-900/10 backdrop-blur">
          <nav className="space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/app"}
                className={({ isActive }) =>
                  `${linkBase} flex items-center justify-between ${
                    isActive ? "bg-slate-900 text-white" : "text-slate-600 hover:text-slate-900"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </aside>

        <section>
          <header className="rounded-3xl border border-white/60 bg-white/70 p-6 shadow-xl shadow-slate-900/10 backdrop-blur">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="font-display text-3xl text-slate-900">Your coaching space</h2>
                <p className="text-sm text-slate-600">
                  Ask, log, and track everything in one calm workspace.
                </p>
              </div>
              <span className={badgeClasses}>Weekly momentum</span>
            </div>
          </header>

          {status ? (
            <div className="mt-6 rounded-2xl border border-white/70 bg-white/70 px-4 py-3 text-sm text-slate-700 shadow">
              {status}
            </div>
          ) : null}

          <main className="mt-6">
            <Outlet />
          </main>
        </section>
      </div>
      <ChatWidget />
    </div>
  );
}

export default Layout;
