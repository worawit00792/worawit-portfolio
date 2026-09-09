import { profile, skills, projects } from "../data/profile";

// A small local "assistant" — no API needed. It matches keywords to answers
// drawn from your real data. Swap answerFor() for a real LLM/API call later.

const skillList = skills.map((s) => s.name).join(", ");
const projectList = projects.map((p) => p.name).join(", ");

const rules: { test: RegExp; reply: string }[] = [
  {
    test: /who|about|yourself|worawit|nut/i,
    reply: `${profile.name} (${profile.nickname}) is an ${profile.major} student at ${profile.university}, focused on ${profile.focus}. ${profile.about}`,
  },
  {
    test: /skill|tech|stack|language|know/i,
    reply: `Worawit works with ${skillList}. Frontend is the main strength, with backend experience in Python and Django.`,
  },
  {
    test: /project|build|made|portfolio work/i,
    reply: `Some projects: ${projectList}. Ask about any one of them — for example, "tell me about TaskFlow".`,
  },
  {
    test: /taskflow/i,
    reply: `TaskFlow is a task manager with drag-and-drop Kanban boards, built with React, TypeScript, and Tailwind CSS.`,
  },
  {
    test: /campusapi|campus/i,
    reply: `CampusAPI is a Django REST backend for a campus events app, with JWT auth, event CRUD, and RSVP tracking.`,
  },
  {
    test: /gpa|grade/i,
    reply: `Worawit's GPA is ${profile.gpa}.`,
  },
  {
    test: /intern|hire|job|available|looking/i,
    reply: `Worawit is applying for a ${profile.target}. You can reach out at ${profile.contact.email}.`,
  },
  {
    test: /contact|email|reach|linkedin|github/i,
    reply: `Email: ${profile.contact.email}. GitHub and LinkedIn links are on the Contact slide.`,
  },
  {
    test: /university|study|school|major/i,
    reply: `Worawit studies ${profile.major} at ${profile.university}.`,
  },
];

export function answerFor(question: string): string {
  const q = question.trim();
  if (!q) return "Ask me anything about Worawit — his skills, projects, or how to get in touch.";
  const hit = rules.find((r) => r.test.test(q));
  if (hit) return hit.reply;
  return `Good question. I can tell you about Worawit's background, skills (${skillList.split(",").slice(0, 4).join(",")}…), projects, or how to contact him. Try asking one of those.`;
}

export const starters = [
  "Who is Worawit?",
  "What are his skills?",
  "Tell me about his projects",
  "Is he available for internships?",
];
