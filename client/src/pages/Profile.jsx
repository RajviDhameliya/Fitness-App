import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../state/AuthContext.jsx";
import { badgeClasses, buttonClasses, cardClasses, secondaryButtonClasses } from "../styles/ui.js";

const emptyProfile = {
  name: "",
  profile: {
    age: "",
    gender: "",
    heightCm: "",
    weightKg: "",
    activityLevel: "",
    dietaryPreferences: "",
    allergies: "",
  },
  goals: {
    focus: "",
    type: [],
    weeklyWorkouts: "",
    targetWeightKg: "",
  },
};

function Profile() {
  const { api, user, setUser, setStatus, logout } = useAuth();
  const [form, setForm] = useState(emptyProfile);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return;
    setForm({
      name: user.name || "",
      profile: {
        age: user.profile?.age || "",
        gender: user.profile?.gender || "",
        heightCm: user.profile?.heightCm || "",
        weightKg: user.profile?.weightKg || "",
        activityLevel: user.profile?.activityLevel || "",
        dietaryPreferences: user.profile?.dietaryPreferences || "",
        allergies: user.profile?.allergies || "",
      },
      goals: {
        focus: user.goals?.focus || "",
        type: user.goals?.type || [],
        weeklyWorkouts: user.goals?.weeklyWorkouts || "",
        targetWeightKg: user.goals?.targetWeightKg || "",
      },
    });
  }, [user]);

  const handleChange = (event, section) => {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [section]: { ...prev[section], [name]: value },
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus("");
    try {
      const payload = {
        name: form.name,
        profile: {
          age: Number(form.profile.age) || undefined,
          gender: form.profile.gender || undefined,
          heightCm: Number(form.profile.heightCm) || undefined,
          weightKg: Number(form.profile.weightKg) || undefined,
          activityLevel: form.profile.activityLevel || undefined,
          dietaryPreferences: form.profile.dietaryPreferences || undefined,
          allergies: form.profile.allergies || undefined,
        },
        goals: {
          focus: form.goals.focus || undefined,
          type: form.goals.type.length ? form.goals.type : undefined,
          weeklyWorkouts: Number(form.goals.weeklyWorkouts) || undefined,
          targetWeightKg: Number(form.goals.targetWeightKg) || undefined,
        },
      };
      const res = await api.put("/api/profile", payload);
      setUser(res.data);
      setStatus("Profile updated.");
    } catch (error) {
      setStatus("Could not update profile.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={cardClasses}>
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl text-slate-900">Profile & goals</h2>
          <p className="text-sm text-slate-500">
            Keep the basics current so Gemini can stay on track.
          </p>
        </div>
        <span className={badgeClasses}>{user?.email || "Not logged in"}</span>
      </div>

      <form className="mt-6 grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
        <div className="md:col-span-2">
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Display name
          </label>
          <input
            className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
            value={form.name}
            onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
            placeholder="Name"
          />
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Age</label>
          <input
            className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
            name="age"
            type="number"
            value={form.profile.age}
            onChange={(event) => handleChange(event, "profile")}
            placeholder="28"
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
            placeholder="Female / Male / Other"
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
            placeholder="165"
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
            placeholder="60"
          />
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Activity level
          </label>
          <input
            className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
            name="activityLevel"
            value={form.profile.activityLevel}
            onChange={(event) => handleChange(event, "profile")}
            placeholder="Sedentary / Moderate / Active"
          />
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Dietary preferences
          </label>
          <select
            className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
            name="dietaryPreferences"
            value={form.profile.dietaryPreferences}
            onChange={(event) => handleChange(event, "profile")}
          >
            <option value="">Select preference</option>
            <option value="veg">Veg</option>
            <option value="non-veg">Non-veg</option>
            <option value="vegan">Vegan</option>
          </select>
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Allergies
          </label>
          <input
            className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
            name="allergies"
            value={form.profile.allergies}
            onChange={(event) => handleChange(event, "profile")}
            placeholder="Peanuts, dairy"
          />
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Goal focus
          </label>
          <input
            className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
            name="focus"
            value={form.goals.focus}
            onChange={(event) => handleChange(event, "goals")}
            placeholder="Fat loss / Strength / Wellness"
          />
        </div>
        <div className="md:col-span-2">
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Goal types
          </label>
          <div className="mt-2 grid gap-3 md:grid-cols-2">
            {["weight loss", "muscle gain", "endurance", "general fitness"].map((goal) => (
              <label
                key={goal}
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white/70 px-4 py-3 text-sm"
              >
                <span className="capitalize">{goal}</span>
                <input
                  type="checkbox"
                  checked={form.goals.type.includes(goal)}
                  onChange={() =>
                    setForm((prev) => {
                      const exists = prev.goals.type.includes(goal);
                      const next = exists
                        ? prev.goals.type.filter((item) => item !== goal)
                        : [...prev.goals.type, goal];
                      return { ...prev, goals: { ...prev.goals, type: next } };
                    })
                  }
                />
              </label>
            ))}
          </div>
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Workouts per week
          </label>
          <input
            className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
            name="weeklyWorkouts"
            type="number"
            value={form.goals.weeklyWorkouts}
            onChange={(event) => handleChange(event, "goals")}
            placeholder="4"
          />
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Target weight (kg)
          </label>
          <input
            className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
            name="targetWeightKg"
            type="number"
            value={form.goals.targetWeightKg}
            onChange={(event) => handleChange(event, "goals")}
            placeholder="55"
          />
        </div>
        <div className="md:col-span-2">
          <div className="flex flex-wrap gap-3">
            <button className={secondaryButtonClasses} type="submit" disabled={loading}>
              Save profile
            </button>
            <button
              className={buttonClasses}
              type="button"
              onClick={async () => {
                const res = await api.post("/api/profile/reset");
                setUser(res.data);
                navigate("/onboarding");
              }}
            >
              Reset onboarding
            </button>
            <button
              className="rounded-xl border border-slate-300/70 bg-white/60 px-5 py-3 text-sm font-semibold text-slate-700 shadow hover:bg-white"
              type="button"
              onClick={logout}
            >
              Log out
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default Profile;
