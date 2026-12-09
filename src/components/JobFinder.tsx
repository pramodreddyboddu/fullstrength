import Link from "next/link";
import { jobs } from "@/data/tools";

// Step 1 of the path: one tile per everyday goal. Each opens its own guide.
export function JobFinder() {
  return (
    <div className="goal-grid">
      {jobs.map((job) => (
        <Link key={job.id} href={`/do/${job.id}`} className="goal-tile">
          <span className="goal-tile__emoji" aria-hidden>
            {job.emoji}
          </span>
          <span className="goal-tile__want">{job.want}</span>
          <span className="goal-tile__arrow" aria-hidden>
            →
          </span>
        </Link>
      ))}
    </div>
  );
}
