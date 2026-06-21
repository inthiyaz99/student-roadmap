import { useState } from "react";
import AuthShell from "../components/AuthShell.jsx";
import FormField from "../components/FormField.jsx";

export default function RegisterPage({ onRegister, onLogin }) {
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);

    try {
      await onRegister({
        fullName: form.get("fullName"),
        email: form.get("email"),
        password: form.get("password")
      });
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <AuthShell title="Create Account" text="Start with a secure student account. Login comes next.">
      <form className="space-y-4" onSubmit={handleSubmit}>
        {error ? <p className="rounded-2xl bg-red-50 p-3 text-sm font-semibold text-red-600">{error}</p> : null}
        <FormField required label="Full Name" name="fullName" type="text" placeholder="Your name" />
        <FormField required label="Email" name="email" type="email" placeholder="student@example.com" />
        <FormField required label="Password" name="password" type="password" placeholder="Create password" />
        <button className="h-12 w-full rounded-full bg-primary text-sm font-bold text-white shadow-card transition hover:-translate-y-0.5">
          Create Account
        </button>
        <p className="text-center text-sm text-muted">
          Existing user?{" "}
          <button type="button" onClick={onLogin} className="font-bold text-primary">
            Sign In
          </button>
        </p>
      </form>
    </AuthShell>
  );
}
