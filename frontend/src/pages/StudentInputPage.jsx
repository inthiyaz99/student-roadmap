import { useState } from "react";
import AppLayout from "../components/AppLayout.jsx";
import FormField from "../components/FormField.jsx";

export default function StudentInputPage({ user, page, setPage, onLogout, onSubmit }) {
  const [timeline, setTimeline] = useState("medium");

  function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    onSubmit({
      skills: form.get("skills"),
      skillPercentages: form.get("skillPercentages"),
      languages: form.get("languages"),
      aiTools: form.get("aiTools"),
      completedCourses: form.get("completedCourses"),
      topicsMastered: form.get("topicsMastered"),
      careerGoal: form.get("careerGoal"),
      timeline: { type: timeline, customDays: form.get("customDays") }
    });
  }

  return (
    <AppLayout user={user} page={page} setPage={setPage} onLogout={onLogout}>
      <main className="grid flex-1 items-center gap-8 py-6 lg:grid-cols-[45fr_55fr]">
        <section>
          <p className="mb-4 inline-flex rounded-full bg-secondary px-3 py-1.5 text-sm font-bold text-primary">Student Input</p>
          <h1 className="text-5xl font-extrabold">Create Your Roadmap</h1>
          <p className="mt-4 max-w-lg leading-7 text-muted">Add honest details so your roadmap starts from your real level.</p>
        </section>
        <form onSubmit={handleSubmit} className="grid gap-4 rounded-[2rem] bg-card p-5 shadow-card soft-ring sm:grid-cols-2">
          <FormField required label="Skills" name="skills" placeholder="React, Python, communication" />
          <FormField required label="Skill Percentages" name="skillPercentages" placeholder="React 50%, Python 40%" />
          <FormField required label="Languages Known" name="languages" placeholder="English, Hindi" />
          <FormField label="AI Tools Known" name="aiTools" placeholder="ChatGPT, Copilot" />
          <FormField label="Completed Courses" name="completedCourses" placeholder="JavaScript basics" />
          <FormField label="Topics Mastered" name="topicsMastered" placeholder="CSS grid, arrays" />
          <FormField required label="Career Goal" name="careerGoal" placeholder="Frontend developer" />
          <label className="block">
            <span className="text-sm font-semibold text-ink">Time Selection</span>
            <select value={timeline} onChange={(event) => setTimeline(event.target.value)} className="mt-2 h-12 w-full rounded-2xl border border-border bg-card px-4 text-sm outline-none">
              <option value="short">Short Term</option>
              <option value="medium">Medium Term</option>
              <option value="long">Long Term</option>
              <option value="custom">Custom Days</option>
            </select>
          </label>
          {timeline === "custom" ? <FormField label="Custom Days" name="customDays" type="number" placeholder="45" /> : null}
          <button className="h-12 rounded-full bg-primary px-6 text-sm font-bold text-white sm:col-span-2">Generate Roadmaps</button>
        </form>
      </main>
    </AppLayout>
  );
}
