import { jobs, tools } from "@/data/tools";

export type QuizQuestion = {
  id: string;
  emoji: string;
  want: string;
  vendor: string;
  choices: { id: string; name: string }[];
  answerIds: string[];
  answerName: string;
  why: string;
};

// Builds "which tool would you pick?" questions from the jobs list, so the
// game stays in step with the catalog. Deterministic (no randomness) so the
// server-rendered page and the browser agree.
export function buildQuiz(slug?: "claude" | "gemini", limit = 5) {
  const questions: QuizQuestion[] = [];

  jobs.forEach((job, index) => {
    const option = slug
      ? job.options.find((item) => item.slug === slug)
      : job.options[0];
    if (!option || job.quiz === false) return;

    const playbook = tools.find((item) => item.slug === option.slug);
    const answer = playbook?.ecosystem.find((item) => item.id === option.toolId);
    if (!playbook || !answer) return;

    const answerIds = job.options
      .filter((item) => item.slug === option.slug)
      .map((item) => item.toolId);

    // Wrong answers come from other categories, so they are clearly wrong.
    const pool = playbook.ecosystem.filter(
      (item) =>
        !answerIds.includes(item.id) &&
        item.category !== answer.category &&
        item.category !== "api" &&
        (answer.category === "coding" || item.category !== "coding") &&
        item.status !== "legacy",
    );
    if (pool.length < 2) return;
    const first = pool[index % pool.length];
    const second = pool[(index + 1 + Math.floor(pool.length / 2)) % pool.length];
    if (first.id === second.id) return;

    const ordered = [answer, first, second];
    const shift = index % ordered.length;
    const choices = [...ordered.slice(shift), ...ordered.slice(0, shift)];

    questions.push({
      id: job.id,
      emoji: job.emoji,
      want: job.want,
      vendor: playbook.name,
      choices: choices.map((item) => ({ id: item.id, name: item.name })),
      answerIds,
      answerName: answer.name,
      why: answer.analogy,
    });
  });

  return questions.slice(0, limit);
}
