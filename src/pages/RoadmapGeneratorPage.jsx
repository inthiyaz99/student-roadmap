import AppLayout from "../components/AppLayout.jsx";

export default function RoadmapGeneratorPage({ user, page, setPage, onLogout, roadmaps, onChoose, onGenerateAgain }) {
  return (
    <AppLayout user={user} page={page} setPage={setPage} onLogout={onLogout}>
      <main className="py-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 inline-flex rounded-full bg-secondary px-3 py-1.5 text-sm font-bold text-primary">Roadmap Generator</p>
            <h1 className="text-4xl font-extrabold">Choose your roadmap</h1>
          </div>
          <button onClick={onGenerateAgain} className="h-11 rounded-full border border-border bg-card px-5 text-sm font-bold">Generate Again</button>
        </div>
        <div className="mt-6 grid gap-5 xl:grid-cols-3">
          {roadmaps.map((roadmap) => (
            <article key={roadmap.id} className="rounded-[2rem] bg-card p-5 shadow-card soft-ring">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-primary">{roadmap.style}</p>
                  <h2 className="mt-1 text-2xl font-extrabold">{roadmap.title}</h2>
                </div>
                <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-primary">{roadmap.intensity}</span>
              </div>
              <p className="mt-3 text-sm text-muted">{roadmap.startDate} to {roadmap.endDate} - {roadmap.completionEstimate}</p>
              <div className="mt-4 rounded-2xl bg-secondary p-3">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Weekly Structure</p>
                <p className="mt-1 text-sm font-semibold text-ink">{roadmap.weeklyStructure?.[0]?.output || "Guided checkpoint"} pace</p>
              </div>
              <div className="mt-5 space-y-3">
                {roadmap.topics.map((topic) => (
                  <div key={topic.id} className="rounded-2xl bg-section p-3 soft-ring">
                    <p className="font-bold">{topic.name}</p>
                    <p className="text-sm text-muted">{topic.duration} - {topic.startDate} to {topic.endDate}</p>
                  </div>
                ))}
              </div>
              <button onClick={() => onChoose(roadmap.id)} className="mt-5 h-11 w-full rounded-full bg-primary text-sm font-bold text-white">Choose Roadmap</button>
            </article>
          ))}
        </div>
      </main>
    </AppLayout>
  );
}
