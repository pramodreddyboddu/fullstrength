import Link from "next/link";
import { GoalGuide, type GoalAnswer } from "@/components/GoalGuide";
import { getTool, jobs } from "@/data/tools";

// The three-step guide for one goal. Returns null for an unknown id.
export function GoalPageView({ id }: { id: string }) {
  const job = jobs.find((item) => item.id === id);
  if (!job) return null;

  const answers: GoalAnswer[] = job.options.flatMap((option) => {
    const playbook = getTool(option.slug);
    const tool = playbook?.ecosystem.find((item) => item.id === option.toolId);
    if (!playbook || !tool) return [];
    return [
      {
        vendor: playbook.name,
        toolName: tool.name,
        plain: tool.plain,
        analogy: tool.analogy,
        example: tool.example,
        notice: tool.notice,
        openUrl: tool.startUrl ?? playbook.startUrl,
        moreHref: `/${playbook.slug}#${tool.id}`,
        lab: playbook.labs.find((item) => item.id === option.labId),
      },
    ];
  });

  return (
    <main className="shell goal-page">
      <Link href="/#start" className="back-link">
        ← All goals
      </Link>
      <p className="goal-page__emoji" aria-hidden>
        {job.emoji}
      </p>
      <h1>{job.want}</h1>
      <p className="goal-page__how">{job.how}</p>
      <GoalGuide answers={answers} />
      <div className="goal-page__next">
        <Link className="btn btn-primary" href="/#start">
          Pick another goal
        </Link>
      </div>
    </main>
  );
}
