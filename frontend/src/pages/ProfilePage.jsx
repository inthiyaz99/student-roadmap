import AppLayout from "../components/AppLayout.jsx";

export default function ProfilePage({ user, page, setPage, onLogout }) {
  return (
    <AppLayout user={user} page={page} setPage={setPage} onLogout={onLogout}>
      <main className="grid flex-1 items-center gap-6 py-6 lg:grid-cols-[45fr_55fr]">
        <section>
          <p className="mb-3 inline-flex rounded-full bg-secondary px-3 py-1.5 text-sm font-bold text-primary">Profile</p>
          <h1 className="text-5xl font-extrabold">{user.fullName}</h1>
          <p className="mt-4 text-muted">{user.email}</p>
        </section>
        <section className="rounded-[2rem] bg-card p-5 shadow-card soft-ring">
          <h2 className="text-2xl font-extrabold">Student account</h2>
          <p className="mt-3 leading-7 text-muted">Your roadmap data is tied to this account and restored through your persistent login session.</p>
        </section>
      </main>
    </AppLayout>
  );
}
