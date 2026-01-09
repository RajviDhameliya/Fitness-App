import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../state/AuthContext.jsx";
import { badgeClasses, buttonClasses, cardClasses, secondaryButtonClasses } from "../styles/ui.js";

const initialAuth = {
  email: "",
  password: "",
};

function Login() {
  const { token, loading, login, status } = useAuth();
  const [form, setForm] = useState(initialAuth);
  const navigate = useNavigate();

  if (token) {
    return <Navigate to="/app" replace />;
  }

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const ok = await login({ email: form.email, password: form.password });
    if (ok) {
      navigate("/app");
    }
  };

  return (
    <div className="min-h-screen px-6 pb-16 pt-12 md:px-12">
      <div className="mx-auto w-full max-w-4xl">
        <header className="space-y-2">
          <span className={badgeClasses}>Reaidy Fitness Coach</span>
          <h1 className="font-display text-4xl font-semibold text-slate-900">
            Welcome back to your training HQ.
          </h1>
          <p className="text-sm text-slate-600">
            Log in to chat with your coach, update goals, and track progress over time.
          </p>
        </header>

        {status ? (
          <div className="mt-6 rounded-2xl border border-white/70 bg-white/70 px-4 py-3 text-sm text-slate-700 shadow">
            {status}
          </div>
        ) : null}

        <div className={`mt-8 ${cardClasses}`}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl text-slate-900">Login</h2>
              <p className="text-sm text-slate-500">Access your training dashboard.</p>
            </div>
            <Link className={secondaryButtonClasses} to="/signup">
              Create account
            </Link>
          </div>

          <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Email
              </label>
              <input
                className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@email.com"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Password
              </label>
              <input
                className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Minimum 6 characters"
              />
            </div>
            <div className="flex flex-wrap gap-3">
              <button className={buttonClasses} type="submit" disabled={loading}>
                Log in
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
