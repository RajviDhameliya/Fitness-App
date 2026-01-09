import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../state/AuthContext.jsx";
import { badgeClasses, buttonClasses, cardClasses } from "../styles/ui.js";

const initialForm = {
  profile: {
    age: "",
    gender: "",
    heightCm: "",
    weightKg: "",
  },
  goals: {
    type: [],
    targetWeightKg: "",
  },
  activity: {
    level: "",
  },
  diet: {
    preference: "",
    allergies: "",
  },
};

function Onboarding() {
  const { api, setUser, setStatus, loadProfile, status } = useAuth();
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);
  const navigate = useNavigate();

  const handleChange = (event, section) => {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [section]: { ...prev[section], [name]: value },
    }));
  };

  const toggleGoal = (value) => {
    setForm((prev) => {
      const exists = prev.goals.type.includes(value);
      const next = exists
        ? prev.goals.type.filter((item) => item !== value)
        : [...prev.goals.type, value];
      return { ...prev, goals: { ...prev.goals, type: next } };
    });
  };

  const steps = [
    { title: "Personal info", subtitle: "Start with the basics." },
    { title: "Fitness goals", subtitle: "Pick what you are targeting." },
    { title: "Activity level", subtitle: "Let us tune your volume." },
    { title: "Dietary preference", subtitle: "Keep nutrition aligned." },
  ];

  const canProceed = () => {
    if (step === 0) {
      return (
        form.profile.age &&
        form.profile.gender &&
        form.profile.heightCm &&
        form.profile.weightKg
      );
    }
    if (step === 1) {
      return form.goals.type.length > 0;
    }
    if (step === 2) {
      return form.activity.level;
    }
    if (step === 3) {
      return form.diet.preference;
    }
    return false;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus("");
    try {
      const payload = {
        profile: {
          age: Number(form.profile.age),
          gender: form.profile.gender,
          heightCm: Number(form.profile.heightCm),
          weightKg: Number(form.profile.weightKg),
          activityLevel: form.activity.level,
          dietaryPreferences: form.diet.preference,
          allergies: form.diet.allergies || undefined,
        },
        goals: {
          type: form.goals.type,
          targetWeightKg: form.goals.targetWeightKg
            ? Number(form.goals.targetWeightKg)
            : undefined,
        },
        onboardingCompleted: true,
      };
      const res = await api.put("/api/profile", payload);
      setUser(res.data);
      await loadProfile();
      navigate("/app");
    } catch (error) {
      setStatus("Could not save onboarding details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen px-6 pb-16 pt-12 md:px-12">
      <div className="mx-auto w-full max-w-4xl">
        <header className="space-y-2">
          <span className={badgeClasses}>Quick onboarding</span>
          <h1 className="font-display text-4xl font-semibold text-slate-900">
            Tell us the basics.
          </h1>
          <p className="text-sm text-slate-600">
            We use this to personalize workouts, nutrition, and progress targets.
          </p>
        </header>

        {status ? (
          <div className="mt-6 rounded-2xl border border-white/70 bg-white/70 px-4 py-3 text-sm text-slate-700 shadow">
            {status}
          </div>
        ) : null}

        <div className={`mt-8 ${cardClasses}`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl text-slate-900">{steps[step].title}</h2>
              <p className="text-sm text-slate-500">{steps[step].subtitle}</p>
            </div>
            <span className={badgeClasses}>
              Step {step + 1} of {steps.length}
            </span>
          </div>

          <form className="mt-6 grid gap-6" onSubmit={handleSubmit}>
            {step === 0 ? (
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Age
                  </label>
                  <input
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
                    name="age"
                    type="number"
                    value={form.profile.age}
                    onChange={(event) => handleChange(event, "profile")}
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Gender
                  </label>
                  <input
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
                    name="gender"
                    value={form.profile.gender}
                    onChange={(event) => handleChange(event, "profile")}
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Height (cm)
                  </label>
                  <input
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
                    name="heightCm"
                    type="number"
                    value={form.profile.heightCm}
                    onChange={(event) => handleChange(event, "profile")}
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Weight (kg)
                  </label>
                  <input
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
                    name="weightKg"
                    type="number"
                    value={form.profile.weightKg}
                    onChange={(event) => handleChange(event, "profile")}
                    required
                  />
                </div>
              </div>
            ) : null}

            {step === 1 ? (
              <div className="space-y-4">
                <div className="grid gap-3 md:grid-cols-2">
                  {["Weight loss", "Muscle gain", "Endurance", "General fitness"].map((goal) => (
                    <label
                      key={goal}
                      className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white/70 px-4 py-3 text-sm"
                    >
                      <span>{goal}</span>
                      <input
                        type="checkbox"
                        checked={form.goals.type.includes(goal.toLowerCase())}
                        onChange={() => toggleGoal(goal.toLowerCase())}
                      />
                    </label>
                  ))}
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Target weight (optional)
                  </label>
                  <input
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
                    name="targetWeightKg"
                    type="number"
                    value={form.goals.targetWeightKg}
                    onChange={(event) => handleChange(event, "goals")}
                  />
                </div>
              </div>
            ) : null}

            {step === 2 ? (
              <div className="grid gap-3 md:grid-cols-3">
                {["Beginner", "Intermediate", "Advanced"].map((level) => (
                  <button
                    key={level}
                    type="button"
                    className={`rounded-2xl border px-4 py-4 text-sm font-semibold ${
                      form.activity.level === level.toLowerCase()
                        ? "border-slate-900 bg-slate-900 text-white"
                        : "border-slate-200 bg-white/70 text-slate-600"
                    }`}
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        activity: { level: level.toLowerCase() },
                      }))
                    }
                  >
                    {level}
                  </button>
                ))}
              </div>
            ) : null}

            {step === 3 ? (
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Dietary preference
                  </label>
                  <select
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
                    name="preference"
                    value={form.diet.preference}
                    onChange={(event) => handleChange(event, "diet")}
                    required
                  >
                    <option value="">Select preference</option>
                    <option value="veg">Veg</option>
                    <option value="non-veg">Non-veg</option>
                    <option value="vegan">Vegan</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Allergies (optional)
                  </label>
                  <input
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
                    name="allergies"
                    value={form.diet.allergies}
                    onChange={(event) => handleChange(event, "diet")}
                    placeholder="Peanuts, dairy"
                  />
                </div>
              </div>
            ) : null}

            <div className="flex flex-wrap gap-3">
              {step > 0 ? (
                <button
                  className="rounded-xl border border-slate-300/70 bg-white/60 px-5 py-3 text-sm font-semibold text-slate-700 shadow hover:bg-white"
                  type="button"
                  onClick={() => setStep((prev) => Math.max(0, prev - 1))}
                >
                  Back
                </button>
              ) : null}
              {step < steps.length - 1 ? (
                <button
                  className={buttonClasses}
                  type="button"
                  onClick={() => setStep((prev) => prev + 1)}
                  disabled={!canProceed()}
                >
                  Next
                </button>
              ) : (
                <button className={buttonClasses} type="submit" disabled={loading || !canProceed()}>
                  Finish setup
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Onboarding;
