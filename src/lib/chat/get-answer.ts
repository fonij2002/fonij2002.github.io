const quickAnswers = {
  education: "BE of Computer Engineering from Sharif University of Technology (2020-2025)",

  experience: [
    "Junior Java Developer at Tosan (February 2022 - February 2025)",
    "Product Growth Intern at Refreshino Startup (August 2022 - October 2025)",
    "Freelance Product Engineer (October 2025 - Present)",
  ].join("\n"),

  skills:
    "I focus on building clean, modern web experiences with React, Tailwind CSS, component architecture, and thoughtful UI/UX decisions.",

  background:
    "I’m someone who learns by building and writing. I turn what I study (programming, business, and marketing) into practical notes and projects.",

  projects:
    "My projects usually combine frontend development, clear product thinking, and simple user-focused design systems.",

  blog: "My blog is a collection of handwritten-style learning notes where I document what I’m studying, testing, and understanding over time.",

  contact: "Email me at fonij2002@gmail.com or message me on Telegram: Foroozan_Iraji",

  others:
    "Oops! I forgot to answer this question, so ask me in telegram directly by id Foroozan_Iraji",
} as const;

type AnswerCategory = Exclude<keyof typeof quickAnswers, "others">;

const keywordRules = [
  {
    category: "education",
    keywords: ["education", "university", "degree"],
  },
  {
    category: "experience",
    keywords: ["work", "experience", "job"],
  },
  {
    category: "skills",
    keywords: ["skill", "tech stack", "frontend"],
  },
  {
    category: "background",
    keywords: ["background", "who are you", "about you"],
  },
  {
    category: "projects",
    keywords: ["project", "build", "portfolio"],
  },
  {
    category: "blog",
    keywords: ["blog", "write", "notes"],
  },
  {
    category: "contact",
    keywords: ["contact", "email", "reach"],
  },
] satisfies ReadonlyArray<{
  category: AnswerCategory;
  keywords: readonly string[];
}>;

export function getAnswer(message: string): string {
  const normalized = message.toLowerCase().trim();

  if (!normalized) {
    return "Ask me about my skills, background, projects, or how I work.";
  }

  const matchedRule = keywordRules.find(({ keywords }) =>
    keywords.some((keyword) => normalized.includes(keyword)),
  );

  return matchedRule ? quickAnswers[matchedRule.category] : quickAnswers.others;
}
