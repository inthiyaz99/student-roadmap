import AppLayout from "../components/AppLayout.jsx";

export default function RoadmapViewPage({ user, page, setPage, onLogout, roadmap, onToggleTopic, onDeleteRoadmap }) {
  if (!roadmap) {
    return <AppLayout user={user} page={page} setPage={setPage} onLogout={onLogout}><main className="py-10">No roadmap selected.</main></AppLayout>;
  }

  return (
    <AppLayout user={user} page={page} setPage={setPage} onLogout={onLogout}>
      <main className="py-6">
        <p className="mb-3 inline-flex rounded-full bg-secondary px-3 py-1.5 text-sm font-bold text-primary">Roadmap View</p>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-4xl font-extrabold">{roadmap.title}</h1>
            <p className="mt-2 text-muted">{roadmap.style} - {roadmap.intensity} - {roadmap.startDate} to {roadmap.endDate}</p>
          </div>
          <button onClick={onDeleteRoadmap} className="h-11 rounded-full border border-border bg-card px-5 text-sm font-bold text-ink">
            Delete Roadmap
          </button>
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_0.65fr]">
          <section className="rounded-[2rem] bg-card p-5 shadow-card soft-ring">
            <div className="space-y-3">
              {roadmap.topics.map((topic) => {
                const checked = roadmap.completedTopics.includes(topic.id);
                return (
                  <label key={topic.id} className="flex items-center gap-3 rounded-2xl bg-section p-4 soft-ring">
                    <input type="checkbox" checked={checked} onChange={(event) => onToggleTopic(topic.id, event.target.checked)} />
                    <span className={checked ? "font-bold text-muted line-through" : "font-bold"}>{topic.name}</span>
                    <span className="ml-auto text-sm text-muted">{topic.startDate} - {topic.endDate}</span>
                  </label>
                );
              })}
            </div>
          </section>
          <aside className="rounded-[2rem] bg-card p-5 shadow-card soft-ring">
            <h2 className="text-2xl font-extrabold">Milestones</h2>
            <div className="mt-4 space-y-3">
              {roadmap.milestones.map((milestone) => (
                <div key={milestone.id} className="rounded-2xl bg-secondary p-4">
                  <p className="font-bold">{milestone.title}</p>
                  <p className="mt-1 text-sm text-primary">{milestone.encouragement} - {milestone.targetDate}</p>
                </div>
              ))}
            </div>
            <h2 className="mt-6 text-2xl font-extrabold">Weekly Structure</h2>
            <div className="mt-4 space-y-3">
              {roadmap.weeklyStructure?.map((week) => (
                <div key={week.week} className="rounded-2xl bg-section p-4 soft-ring">
                  <p className="text-sm font-bold text-primary">{week.week}</p>
                  <p className="font-bold">{week.focus}</p>
                  <p className="text-sm text-muted">{week.output}</p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </main>
    </AppLayout>
  );
}
