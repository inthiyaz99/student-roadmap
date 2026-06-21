export default function AppLayout({ user, page, setPage, onLogout, children }) {
  const items = ["home", "input", "roadmap", "progress", "profile", "settings"];

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 py-4 sm:px-7 lg:px-8">
        <header className="flex h-16 items-center justify-between gap-5">
          <button onClick={() => setPage("landing")} className="flex items-center gap-3 font-semibold">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-card text-sm font-bold text-primary shadow-card soft-ring">
              SR
            </span>
            <span>Student Roadmap</span>
          </button>

          {user ? (
            <nav className="hidden items-center gap-1 rounded-full border border-border bg-section/80 p-1 text-sm font-medium text-muted md:flex">
              {items.map((item) => (
                <button
                  key={item}
                  onClick={() => setPage(item)}
                  className={`rounded-full px-3 py-2 capitalize transition hover:bg-card hover:text-ink ${
                    page === item ? "bg-card text-ink shadow-card" : ""
                  }`}
                >
                  {item === "input" ? "Start" : item}
                </button>
              ))}
            </nav>
          ) : null}

          {user ? (
            <button onClick={onLogout} className="rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-card">
              Logout
            </button>
          ) : (
            <button onClick={() => setPage("register")} className="rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-card">
              Create Account
            </button>
          )}
        </header>
        {children}
      </div>
    </div>
  );
}
