import { motion } from "framer-motion";
import JourneyNav from "../components/JourneyNav.jsx";
import LandingDashboardPreview from "../components/LandingDashboardPreview.jsx";

const journeyHints = ["Profile", "Skills", "Goal", "Roadmap"];

export default function LandingPage({ onStart, onLogin }) {
  return (
    <div className="min-h-screen overflow-hidden bg-canvas">
      <div className="app-shell">
        <JourneyNav onStart={onStart} onLogin={onLogin} />

        <main className="grid flex-1 items-center gap-8 py-5 lg:grid-cols-[60fr_40fr] lg:py-8">
          <motion.section
            className="max-w-3xl"
            initial={{ opacity: 0, x: -32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3.5 py-2 text-sm font-semibold text-muted shadow-card backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Guided roadmap builder
            </div>

            <h1 className="max-w-3xl text-5xl font-extrabold leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-7xl">
              Turn Confusion Into Direction
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
              Build a personalized roadmap based on skills, learning history and goals.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <motion.button
                type="button"
                onClick={onStart}
                className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 text-sm font-bold text-white shadow-card transition hover:bg-primary/90"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Create Account
              </motion.button>
              <motion.a
                href="#"
                className="inline-flex h-12 items-center justify-center rounded-full border border-border bg-card/80 px-6 text-sm font-bold text-ink shadow-card transition hover:bg-card"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Preview Roadmap Flow
              </motion.a>
            </div>

            <div className="mt-10 max-w-2xl rounded-[1.75rem] border border-border bg-section/70 p-3 shadow-card backdrop-blur">
              <div className="grid grid-cols-4 gap-2">
                {journeyHints.map((item, index) => (
                  <div key={item} className="rounded-2xl bg-card px-3 py-3 text-center soft-ring">
                    <p className="text-xs font-bold text-primary">0{index + 1}</p>
                    <p className="mt-1 truncate text-sm font-semibold text-muted">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>

          <LandingDashboardPreview />
        </main>
      </div>
    </div>
  );
}
