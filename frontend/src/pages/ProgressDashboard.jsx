import AppLayout from "../components/AppLayout.jsx";

export default function ProgressDashboard({ user, page, setPage, onLogout, roadmap }) {
  const total = roadmap?.topics.length || 0;
  const done = roadmap?.completedTopics.length || 0;
  const percentage = total ? Math.round((done / total) * 100) : 0;
  const currentTopic = roadmap?.topics.find((topic) => !roadmap.completedTopics.includes(topic.id))?.name || "No active topic";

  return (
    <AppLayout user={user} page={page} setPage={setPage} onLogout={onLogout}>
      <main className="grid flex-1 items-center gap-6 py-6 lg:grid-cols-[45fr_55fr]">
        <section>
          <p className="mb-3 inline-flex rounded-full bg-secondary px-3 py-1.5 text-sm font-bold text-primary">Progress Dashboard</p>
          <h1 className="text-5xl font-extrabold">Progress appears after action.</h1>
          <p className="mt-4 leading-7 text-muted">Complete topics in your roadmap view to update this dashboard.</p>
        </section>
        <section className="rounded-[2rem] bg-card p-5 shadow-card soft-ring">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-muted">Roadmap completion</p>
              <p className="mt-1 text-5xl font-extrabold">{percentage}%</p>
            </div>
            <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-primary">{percentage ? "Keep moving" : "Start steady"}</span>
          </div>
          <div className="mt-5 h-3 overflow-hidden rounded-full bg-section">
            <div className="h-full rounded-full bg-primary" style={{ width: `${percentage}%` }} />
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Info label="Current topic" value={currentTopic} />
            <Info label="Completed topics" value={`${done} of ${total}`} />
            <Info label="Milestones" value={`${Math.floor(done / 2)} completed`} />
            <Info label="Estimated completion" value={roadmap?.endDate || "Choose roadmap"} />
          </div>
        </section>
      </main>
    </AppLayout>
  );
}

function Info({ label, value }) {
  return (
    <div className="rounded-2xl bg-section p-4 soft-ring">
      <p className="text-sm font-semibold text-muted">{label}</p>
      <p className="mt-2 font-extrabold">{value}</p>
    </div>
  );
}
