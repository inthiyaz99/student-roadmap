import { useState } from "react";
import AuthShell from "../components/AuthShell.jsx";
import FormField from "../components/FormField.jsx";

export default function LoginPage({ onLogin, onRegister, message }) {
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);

    try {
      await onLogin({ email: form.get("email"), password: form.get("password") });
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <AuthShell title="Login" text="Enter your account and continue your roadmap journey.">
      <form className="space-y-4" onSubmit={handleSubmit}>
        {message ? <p className="rounded-2xl bg-secondary p-3 text-sm font-semibold text-primary">{message}</p> : null}
        {error ? <p className="rounded-2xl bg-red-50 p-3 text-sm font-semibold text-red-600">{error}</p> : null}
        <FormField required label="Email" name="email" type="email" placeholder="student@example.com" />
        <FormField required label="Password" name="password" type="password" placeholder="Enter password" />
        <button className="h-12 w-full rounded-full bg-primary text-sm font-bold text-white shadow-card transition hover:-translate-y-0.5">
          Enter Website
        </button>
        <p className="text-center text-sm text-muted">
          New student?{" "}
          <button type="button" onClick={onRegister} className="font-bold text-primary">
            Create Account
          </button>
        </p>
      </form>
    </AuthShell>
  );
}
