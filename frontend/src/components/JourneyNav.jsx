import { motion } from "framer-motion";

const navItems = ["Home", "How it Works", "Dashboard"];

export default function JourneyNav({ onStart, onLogin, onLogout, isAuthenticated = false }) {
  return (
    <motion.header
      className="flex h-16 items-center justify-between gap-5"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <a href="#" className="flex items-center gap-3 font-semibold tracking-tight">
        <span className="grid h-10 w-10 place-items-center rounded-2xl bg-card text-sm font-bold text-primary shadow-card soft-ring">
          SR
        </span>
        <span className="text-[0.98rem]">Student Roadmap</span>
      </a>

      <nav className="hidden items-center gap-2 rounded-full border border-border bg-section/80 p-1 text-sm font-medium text-muted shadow-card backdrop-blur md:flex">
        {navItems.map((item, index) => (
          <a
            key={item}
            href="#"
            className={`rounded-full px-4 py-2 transition hover:bg-card hover:text-ink ${
              index === 0 ? "bg-card text-ink shadow-card" : ""
            }`}
          >
            {item}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-2">
        {!isAuthenticated ? (
          <button
            type="button"
            onClick={onLogin}
            className="hidden rounded-full px-4 py-2.5 text-sm font-semibold text-muted transition hover:bg-card hover:text-ink sm:inline-flex"
          >
            Sign In
          </button>
        ) : null}
        <button
          type="button"
          onClick={isAuthenticated ? onLogout : onStart}
          className="rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-card transition hover:-translate-y-0.5 hover:bg-primary/90"
        >
          {isAuthenticated ? "Logout" : "Create Account"}
        </button>
      </div>
    </motion.header>
  );
}
