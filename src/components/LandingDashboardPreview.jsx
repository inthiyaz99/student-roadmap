import { motion } from "framer-motion";

const setupRows = ["Skills and strengths", "Learning history", "Career goal"];
const roadmapSteps = ["Profile", "Goal", "Timeline", "Roadmap"];

export default function LandingDashboardPreview() {
  return (
    <motion.div
      className="relative h-full min-h-[460px]"
      initial={{ opacity: 0, x: 34 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
    >
      <div className="absolute right-12 top-12 h-24 w-24 rounded-full bg-secondary/55 blur-2xl" />

      <motion.div
        className="glass-panel relative h-full rounded-[2rem] p-4"
        whileHover={{ y: -3 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        <div className="flex h-full flex-col rounded-[1.55rem] border border-border bg-card p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-muted">Roadmap setup</p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight">Create your plan</h2>
            </div>
            <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-primary">
              Guided
            </span>
          </div>

          <div className="mt-6 space-y-3">
            {setupRows.map((row, index) => (
              <div key={row} className="flex items-center gap-3 rounded-2xl bg-section p-4 soft-ring">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-card text-sm font-extrabold text-primary soft-ring">
                  {index + 1}
                </span>
                <div>
                  <p className="font-bold text-ink">{row}</p>
                  <p className="mt-1 text-sm text-muted">Add this during onboarding</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex-1 rounded-3xl bg-secondary/80 p-4 soft-ring">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm font-bold text-ink">Journey flow</p>
              <p className="text-xs font-semibold text-muted">Left to right</p>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {roadmapSteps.map((step, index) => (
                <div key={step} className="min-w-0">
                  <div className="mb-2 h-1.5 rounded-full bg-card/90" />
                  <p className="truncate text-xs font-semibold text-muted">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
