import { useState, useEffect } from "react";
import TagsInput from "./TagsInput";

const YEAR_OPTIONS = ["Freshman", "Sophomore", "Junior", "Senior", "Graduate"];
const GOAL_OPTIONS = ["exam prep", "coding", "language", "research", "homework", "general"];
const STYLE_OPTIONS = ["focus", "group", "help", "teach", "co-working"];

export default function EditProfileModal({ profile, onSave, onClose, saving }) {
  const [form, setForm] = useState({ ...profile });

  // Close on Escape key
  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  function set(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function setVisibility(field, value) {
    setForm((prev) => ({
      ...prev,
      visibility: { ...prev.visibility, [field]: value },
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSave(form);
  }

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {/* Modal */}
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-stone-100 px-6 py-4 flex items-center justify-between rounded-t-2xl z-10">
          <h2 className="text-base font-bold text-stone-900 tracking-tight">Edit Profile</h2>
          <button
            onClick={onClose}
            className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-stone-100 text-stone-400 hover:text-stone-700 transition-colors text-lg leading-none"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 flex flex-col gap-6">

          {/* — Identity — */}
          <fieldset>
            <legend className="text-xs font-semibold text-stone-400 uppercase tracking-widest mb-4">Identity</legend>
            <div className="flex flex-col gap-3">
              <Field label="Name">
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => set("name", e.target.value)}
                  className={inputClass}
                  placeholder="Your full name"
                  required
                />
              </Field>
              <Field label="University">
                <input
                  type="text"
                  value={form.university}
                  onChange={(e) => set("university", e.target.value)}
                  className={inputClass}
                  placeholder="e.g. UC Berkeley"
                />
              </Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Year">
                  <select
                    value={form.year}
                    onChange={(e) => set("year", e.target.value)}
                    className={inputClass}
                  >
                    <option value="">Select year</option>
                    {YEAR_OPTIONS.map((y) => (
                      <option key={y} value={y}>{y}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Major">
                  <input
                    type="text"
                    value={form.major}
                    onChange={(e) => set("major", e.target.value)}
                    className={inputClass}
                    placeholder="e.g. Computer Science"
                  />
                </Field>
              </div>
              <Field label="About Me">
                <textarea
                  value={form.aboutMe}
                  onChange={(e) => set("aboutMe", e.target.value)}
                  rows={3}
                  className={`${inputClass} resize-none`}
                  placeholder="Tell study partners a bit about yourself…"
                />
              </Field>
            </div>
          </fieldset>

          <Divider />

          {/* — Matching Signals — */}
          <fieldset>
            <legend className="text-xs font-semibold text-stone-400 uppercase tracking-widest mb-4">Matching Signals</legend>
            <div className="flex flex-col gap-4">
              <Field label="Study Tags">
                <TagsInput tags={form.tags} onChange={(tags) => set("tags", tags)} />
              </Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Study Goal">
                  <select
                    value={form.goal}
                    onChange={(e) => set("goal", e.target.value)}
                    className={inputClass}
                  >
                    <option value="">Select goal</option>
                    {GOAL_OPTIONS.map((g) => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Session Style">
                  <select
                    value={form.sessionStyle}
                    onChange={(e) => set("sessionStyle", e.target.value)}
                    className={inputClass}
                  >
                    <option value="">Select style</option>
                    {STYLE_OPTIONS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </Field>
              </div>
            </div>
          </fieldset>

          <Divider />

          {/* — Privacy — */}
          <fieldset>
            <legend className="text-xs font-semibold text-stone-400 uppercase tracking-widest mb-4">Privacy</legend>
            <div className="flex flex-col gap-3">
              <ToggleRow
                label="Profile Visibility"
                value={form.visibility.profile}
                onChange={(v) => setVisibility("profile", v)}
              />
              <ToggleRow
                label="Study History"
                value={form.visibility.history}
                onChange={(v) => setVisibility("history", v)}
              />
            </div>
          </fieldset>

          {/* — Actions — */}
          <div className="flex gap-3 pt-1 pb-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 text-sm font-semibold text-stone-600 bg-stone-100 hover:bg-stone-200 px-4 py-2.5 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex-1 text-sm font-semibold text-white bg-indigo-900 hover:bg-indigo-800 disabled:opacity-50 disabled:cursor-not-allowed px-4 py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              {saving ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Saving…
                </>
              ) : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ── Small helpers ── */

const inputClass =
  "w-full text-sm border border-stone-200 rounded-lg px-3 py-2 text-stone-800 placeholder-stone-300 focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 transition bg-white";

function Field({ label, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-stone-500">{label}</label>
      {children}
    </div>
  );
}

function Divider() {
  return <hr className="border-stone-100" />;
}

function ToggleRow({ label, value, onChange }) {
  const isPublic = value === "public";
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-stone-700">{label}</span>
      <div className="flex items-center gap-1 bg-stone-100 rounded-lg p-0.5">
        <button
          type="button"
          onClick={() => onChange("public")}
          className={`text-xs font-semibold px-3 py-1.5 rounded-md transition-all ${
            isPublic
              ? "bg-white text-emerald-700 shadow-sm"
              : "text-stone-400 hover:text-stone-600"
          }`}
        >
          Public
        </button>
        <button
          type="button"
          onClick={() => onChange("private")}
          className={`text-xs font-semibold px-3 py-1.5 rounded-md transition-all ${
            !isPublic
              ? "bg-white text-stone-700 shadow-sm"
              : "text-stone-400 hover:text-stone-600"
          }`}
        >
          Private
        </button>
      </div>
    </div>
  );
}
