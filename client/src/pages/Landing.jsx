import { Link } from "react-router-dom";
import { badgeClasses, buttonClasses, cardClasses, secondaryButtonClasses } from "../styles/ui.js";

function Landing() {
  return (
    <div className="min-h-screen px-6 pb-16 pt-12 md:px-12">
      <div className="mx-auto w-full max-w-6xl space-y-12">
        <header className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            <span className={badgeClasses}>Chat-Based Personal Fitness Trainer</span>
            <h1 className="font-display text-5xl font-semibold text-slate-900">
              Your AI-powered personal fitness coach.
            </h1>
            <p className="text-base text-slate-600">
              Build plans, log sessions, and get nutrition guidance with Gemini-powered coaching.
              Everything stays personalized to your goals.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/signup" className={buttonClasses}>
                Get started
              </Link>
              <Link to="/login" className={secondaryButtonClasses}>
                Login
              </Link>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-3xl border border-white/70 bg-gradient-to-br from-slate-900 via-slate-800 to-orange-500 p-6 text-white shadow-2xl shadow-slate-900/30">
            <div className="absolute -right-8 -top-10 h-40 w-40 rounded-full bg-orange-300/40 blur-2xl" />
            <div className="absolute -left-10 bottom-0 h-32 w-32 rounded-full bg-blue-400/40 blur-2xl" />
            <div className="relative space-y-4">
              <h2 className="font-display text-2xl">Coach + Chat</h2>
              <p className="text-sm text-white/80">
                Ask questions, receive custom workouts, and track results in one calm dashboard.
              </p>
              <div className="grid gap-3 text-xs">
                <div className="rounded-2xl bg-white/10 px-4 py-3">Plan generator</div>
                <div className="rounded-2xl bg-white/10 px-4 py-3">Smart logging</div>
                <div className="rounded-2xl bg-white/10 px-4 py-3">Progress charts</div>
              </div>
            </div>
          </div>
        </header>

        <section className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Chat Trainer",
              copy: "Ask questions and get instant plans built for your goals.",
            },
            {
              title: "Workout Log",
              copy: "Track exercises, sets, reps, and cardio minutes in one place.",
            },
            {
              title: "Progress Tracking",
              copy: "See weight trends, workout frequency, and goal momentum.",
            },
          ].map((item) => (
            <div key={item.title} className={cardClasses}>
              <h3 className="font-display text-xl text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{item.copy}</p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}

export default Landing;
