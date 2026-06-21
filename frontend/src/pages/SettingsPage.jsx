import { useState } from "react";
import AppLayout from "../components/AppLayout.jsx";
import FormField from "../components/FormField.jsx";

export default function SettingsPage({ user, page, setPage, onLogout, onSave, onDeleteAccount }) {
  const [status, setStatus] = useState("");
  const [form, setForm] = useState({
    fullName: user.fullName,
    email: user.email,
    password: "",
    lightTheme: user.settings?.lightTheme !== false,
    notifications: user.settings?.notifications !== false,
    progressPreference: user.settings?.progressPreference || "weekly"
  });

  function updateField(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSave(event) {
    event.preventDefault();
    setStatus("");
    try {
      await onSave(form);
      setForm((current) => ({ ...current, password: "" }));
      setStatus("Changes saved.");
    } catch (error) {
      setStatus(error.message);
    }
  }

  async function handleDelete() {
    const confirmed = window.confirm("Delete this account and all roadmap data?");
    if (confirmed) await onDeleteAccount();
  }

  return (
    <AppLayout user={user} page={page} setPage={setPage} onLogout={onLogout}>
      <main className="grid flex-1 items-center gap-6 py-6 lg:grid-cols-[38fr_62fr]">
        <section>
          <p className="mb-3 inline-flex rounded-full bg-secondary px-3 py-1.5 text-sm font-bold text-primary">Settings</p>
          <h1 className="text-5xl font-extrabold">Account controls</h1>
          <p className="mt-4 leading-7 text-muted">Manage profile, login, appearance, notifications, and progress preferences.</p>
        </section>

        <form onSubmit={handleSave} className="rounded-[2rem] bg-card p-5 shadow-card soft-ring">
          {status ? <p className="mb-4 rounded-2xl bg-secondary p-3 text-sm font-bold text-primary">{status}</p> : null}

          <div className="grid gap-4 sm:grid-cols-2">
            <Panel title="Profile" text="Edit Name">
              <FormField label="Full Name" value={form.fullName} onChange={(event) => updateField("fullName", event.target.value)} />
            </Panel>

            <Panel title="Account" text="Change Email">
              <FormField label="Email" type="email" value={form.email} onChange={(event) => updateField("email", event.target.value)} />
            </Panel>

            <Panel title="Account" text="Change Password">
              <FormField label="New Password" type="password" value={form.password} onChange={(event) => updateField("password", event.target.value)} placeholder="Leave blank to keep current" />
            </Panel>

            <Panel title="Appearance" text="Light Theme">
              <Toggle checked={form.lightTheme} onChange={(value) => updateField("lightTheme", value)} label="Soft light theme enabled" />
            </Panel>

            <Panel title="Notifications" text="Enable / Disable">
              <Toggle checked={form.notifications} onChange={(value) => updateField("notifications", value)} label="Milestone encouragement" />
            </Panel>

            <Panel title="Progress Preferences" text="Tracking style">
              <select
                value={form.progressPreference}
                onChange={(event) => updateField("progressPreference", event.target.value)}
                className="mt-2 h-12 w-full rounded-2xl border border-border bg-card px-4 text-sm outline-none"
              >
                <option value="daily">Daily check-in</option>
                <option value="weekly">Weekly review</option>
                <option value="milestone">Milestone only</option>
              </select>
            </Panel>
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <button className="h-11 rounded-full bg-primary px-5 text-sm font-bold text-white">Save Changes</button>
            <button type="button" onClick={onLogout} className="h-11 rounded-full border border-border bg-section px-5 text-sm font-bold text-ink">
              Logout
            </button>
            <button type="button" onClick={handleDelete} className="h-11 rounded-full border border-red-100 bg-red-50 px-5 text-sm font-bold text-red-600">
              Delete Account
            </button>
          </div>
        </form>
      </main>
    </AppLayout>
  );
}

function Panel({ title, text, children }) {
  return (
    <section className="rounded-3xl bg-section p-4 soft-ring">
      <p className="text-sm font-bold text-primary">{title}</p>
      <h2 className="mt-1 text-lg font-extrabold">{text}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function Toggle({ checked, onChange, label }) {
  return (
    <label className="flex items-center justify-between gap-4 rounded-2xl bg-card p-3 soft-ring">
      <span className="text-sm font-semibold text-ink">{label}</span>
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} />
    </label>
  );
}
