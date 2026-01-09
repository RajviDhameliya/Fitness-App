export const badgeClasses =
  "inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-600";

export const buttonClasses =
  "rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:-translate-y-0.5 hover:bg-slate-800";

export const secondaryButtonClasses =
  "rounded-xl border border-slate-300/70 bg-white/60 px-5 py-3 text-sm font-semibold text-slate-700 shadow hover:-translate-y-0.5 hover:bg-white";

export const cardClasses =
  "rounded-3xl border border-white/70 bg-white/70 p-6 shadow-xl shadow-slate-900/10 backdrop-blur";

export const formatWeek = (value) => {
  if (!value) return "";
  const date = new Date(value);
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
};
