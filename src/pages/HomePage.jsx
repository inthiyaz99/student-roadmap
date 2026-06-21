import { motion } from "framer-motion";
import AppLayout from "../components/AppLayout.jsx";

export default function HomePage({ user, page, setPage, onLogout, roadmap }) {
  const total = roadmap?.topics.length || 0;
  const done = roadmap?.completedTopics.length || 0;
  const percentage = total ? Math.round((done / total) * 100) : 0;
  const nextTopic = roadmap?.topics.find((topic) => !roadmap.completedTopics.includes(topic.id));
  const nextMilestone = roadmap?.milestones[Math.min(roadmap?.milestones.length - 1 || 0, Math.floor(done / 2))];

  return (
    <AppLayout user={user} page={page} setPage={setPage} onLogout={onLogout}>
      <main className="grid flex-1 items-center gap-7 py-5 lg:grid-cols-[54fr_46fr]">
        <motion.section initial={{ opacity: 0, x: -22 }} animate={{ opacity: 1, x: 0 }}>
          <p className="mb-4 inline-flex rounded-full bg-secondary px-3 py-1.5 text-sm font-bold text-primary">Welcome</p>
          <h1 className="max-w-2xl text-5xl font-extrabold tracking-tight sm:text-6xl">
            Welcome, {user.fullName}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-muted">
            Continue your selected roadmap or create a fresh plan when your goal changes.
          </p>
          <button
            onClick={() => setPage(roadmap ? "view" : "input")}
            className="mt-7 h-12 rounded-full bg-primary px-6 text-sm font-bold text-white shadow-card"
          >
            {roadmap ? "Continue Journey" : "Start Journey"}
          </button>
        </motion.section>

        <motion.section className="grid gap-4" initial={{ opacity: 0, x: 22 }} animate={{ opacity: 1, x: 0 }}>
          <article className="rounded-[2rem] bg-card p-5 shadow-card soft-ring">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-muted">Current Roadmap</p>
                <h2 className="mt-2 text-3xl font-extrabold">{roadmap?.title || "No roadmap selected"}</h2>
              </div>
              {roadmap ? <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-primary">{roadmap.style}</span> : null}
            </div>
            <p className="mt-3 text-sm leading-6 text-muted">
              {roadmap ? `${roadmap.startDate} to ${roadmap.endDate}` : "Create your first roadmap to begin tracking progress."}
            </p>
          </article>

          <div className="grid gap-4 sm:grid-cols-2">
            <article className="rounded-3xl bg-card p-5 shadow-card soft-ring">
              <p className="text-sm font-semibold text-muted">Progress</p>
              <h3 className="mt-2 text-4xl font-extrabold">{percentage}%</h3>
              <div className="mt-4 h-2 rounded-full bg-section">
                <div className="h-full rounded-full bg-primary" style={{ width: `${percentage}%` }} />
              </div>
            </article>
            <article className="rounded-3xl bg-card p-5 shadow-card soft-ring">
              <p className="text-sm font-semibold text-muted">Next Milestone</p>
              <h3 className="mt-2 text-xl font-extrabold">{nextMilestone?.title || nextTopic?.name || "Choose a roadmap"}</h3>
              <p className="mt-2 text-sm text-muted">{nextMilestone?.targetDate || "Milestones appear after roadmap selection."}</p>
            </article>
          </div>
        </motion.section>
      </main>
    </AppLayout>
  );
}
