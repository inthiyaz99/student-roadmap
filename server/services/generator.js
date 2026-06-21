const topicBanks = {
  frontend: [
    "Semantic HTML",
    "Responsive CSS",
    "JavaScript fundamentals",
    "React state",
    "API integration",
    "Portfolio project",
    "Interview preparation"
  ],
  data: [
    "Python foundations",
    "Data cleaning",
    "SQL queries",
    "Statistics",
    "Dashboard storytelling",
    "Capstone analysis",
    "Case study review"
  ],
  ai: [
    "Prompting basics",
    "AI workflow design",
    "Automation tools",
    "Evaluation habits",
    "Project documentation",
    "Portfolio demo",
    "Ethics and reliability"
  ],
  default: [
    "Foundations",
    "Core practice",
    "Project building",
    "Review cycles",
    "Interview prep",
    "Portfolio polish",
    "Final presentation"
  ]
};

const stylePlans = [
  {
    style: "Fast Track",
    intensity: "High",
    durationRatio: 0.65,
    order: "priority",
    milestoneEvery: 1,
    allocation: [16, 16, 15, 15, 14, 12, 12]
  },
  {
    style: "Balanced",
    intensity: "Steady",
    durationRatio: 1,
    order: "natural",
    milestoneEvery: 2,
    allocation: [14, 14, 14, 15, 15, 14, 14]
  },
  {
    style: "Deep Mastery",
    intensity: "Deep",
    durationRatio: 1.45,
    order: "foundation",
    milestoneEvery: 2,
    allocation: [18, 16, 15, 14, 14, 12, 11]
  }
];

export function generateRoadmaps(inputs) {
  const baseDuration = resolveDuration(inputs.timeline);
  return stylePlans.map((plan, index) => buildRoadmap(inputs, plan, baseDuration, index));
}

function buildRoadmap(inputs, plan, baseDuration, optionIndex) {
  const durationDays = Math.max(14, Math.round(baseDuration * plan.durationRatio));
  const start = new Date();
  const end = new Date(start);
  end.setDate(start.getDate() + durationDays);

  const orderedTopics = orderTopics(chooseTopics(inputs.careerGoal), plan.order);
  const topics = orderedTopics.map((name, index) => {
    const days = Math.max(2, Math.round((durationDays * plan.allocation[index]) / 100));
    const topicStart = addDays(start, sumAllocationDays(durationDays, plan.allocation, index));
    const topicEnd = addDays(topicStart, days);

    return {
      id: `topic-${plan.style.toLowerCase().replace(/\s/g, "-")}-${Date.now()}-${index}`,
      name,
      duration: `${days} days`,
      startDate: formatDate(topicStart),
      endDate: formatDate(topicEnd),
      intensity: plan.intensity,
      completed: false
    };
  });

  return {
    title: `${inputs.careerGoal || "Student"} Roadmap`,
    style: plan.style,
    intensity: plan.intensity,
    inputs,
    topics,
    weeklyStructure: buildWeeks(topics, plan.style),
    milestones: topics
      .filter((_, index) => index % plan.milestoneEvery === plan.milestoneEvery - 1)
      .map((topic, index) => ({
        id: `milestone-${optionIndex}-${Date.now()}-${index}`,
        title: `${plan.style}: ${topic.name}`,
        targetDate: topic.endDate,
        encouragement: ["Good progress", "Milestone completed", "Keep moving"][index % 3]
      })),
    startDate: formatDate(start),
    endDate: formatDate(end),
    durationDays,
    completionEstimate: `${durationDays} days`
  };
}

function chooseTopics(goal = "") {
  const lowerGoal = goal.toLowerCase();
  if (lowerGoal.includes("front") || lowerGoal.includes("web")) return topicBanks.frontend;
  if (lowerGoal.includes("data") || lowerGoal.includes("analyst")) return topicBanks.data;
  if (lowerGoal.includes("ai") || lowerGoal.includes("automation")) return topicBanks.ai;
  return topicBanks.default;
}

function orderTopics(topics, mode) {
  if (mode === "priority") return [topics[2], topics[3], topics[4], topics[5], topics[0], topics[1], topics[6]];
  if (mode === "foundation") return [topics[0], topics[1], topics[2], topics[3], topics[4], topics[6], topics[5]];
  return topics;
}

function buildWeeks(topics, style) {
  return topics.map((topic, index) => ({
    week: `Week ${index + 1}`,
    focus: topic.name,
    output: style === "Fast Track" ? "Quick deliverable" : style === "Deep Mastery" ? "Practice and review" : "Guided checkpoint"
  }));
}

function resolveDuration(timeline = {}) {
  if (timeline.type === "short") return 30;
  if (timeline.type === "medium") return 60;
  if (timeline.type === "long") return 90;
  const custom = Number(timeline.customDays);
  return Number.isFinite(custom) && custom > 0 ? custom : 45;
}

function sumAllocationDays(durationDays, allocation, untilIndex) {
  return allocation.slice(0, untilIndex).reduce((sum, item) => sum + Math.round((durationDays * item) / 100), 0);
}

function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function formatDate(date) {
  return date.toISOString().slice(0, 10);
}
