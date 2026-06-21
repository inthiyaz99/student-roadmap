import { motion } from "framer-motion";

export default function AuthShell({ title, text, children }) {
  return (
    <div className="min-h-screen overflow-hidden bg-canvas">
      <main className="app-shell justify-center">
        <section className="grid items-center gap-8 lg:grid-cols-[60fr_40fr]">
          <motion.div
            className="max-w-2xl"
            initial={{ opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <a href="#" className="mb-8 flex items-center gap-3 font-semibold tracking-tight">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-card text-sm font-bold text-primary shadow-card soft-ring">
                SR
              </span>
              <span>Student Roadmap</span>
            </a>

            <p className="mb-4 inline-flex rounded-full bg-secondary px-3 py-1.5 text-sm font-bold text-primary">
              Student access
            </p>
            <h1 className="text-5xl font-extrabold leading-tight tracking-tight text-ink sm:text-6xl">
              {title}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-muted">{text}</p>
          </motion.div>

          <div className="glass-panel rounded-[2rem] p-5">
            <div className="rounded-[1.5rem] bg-card p-6 soft-ring sm:p-7">{children}</div>
          </div>
        </section>
      </main>
    </div>
  );
}
