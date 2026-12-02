"use client";

import { useMemo, useState } from "react";
import type { ReleaseItem } from "@/data/tools";
import { formatPlaybookDate } from "@/lib/dates";

const impactLabel = {
  high: "Worth learning",
  medium: "Useful soon",
  low: "Nice to know",
} as const;

export function ReleaseTimeline({ releases }: { releases: ReleaseItem[] }) {
  const [impact, setImpact] = useState<"all" | "high" | "medium" | "low">("all");

  const sorted = useMemo(
    () => [...releases].sort((a, b) => b.date.localeCompare(a.date)),
    [releases],
  );

  const visible =
    impact === "all"
      ? sorted
      : sorted.filter((item) => item.beginnerImpact === impact);

  return (
    <div className="timeline">
      <div className="eco-filters" role="tablist" aria-label="Release impact">
        {(["all", "high", "medium", "low"] as const).map((key) => (
          <button
            key={key}
            type="button"
            className={`eco-filter ${impact === key ? "is-active" : ""}`}
            onClick={() => setImpact(key)}
          >
            {key === "all" ? "All releases" : impactLabel[key]}
          </button>
        ))}
      </div>

      <ol className="timeline-list">
        {visible.map((item) => (
          <li key={`${item.date}-${item.title}`} className="timeline-item">
            <div className="timeline-item__rail" aria-hidden />
            <div className="timeline-item__body">
              <p className="timeline-item__date">{formatPlaybookDate(item.date)}</p>
              <div className="timeline-item__tags">
                <span className="eco-badge">{item.kind}</span>
                <span className={`eco-badge eco-badge--impact-${item.beginnerImpact}`}>
                  {impactLabel[item.beginnerImpact]}
                </span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              {item.relatedToolIds?.length ? (
                <p className="timeline-item__related">
                  Related:{" "}
                  {item.relatedToolIds.map((id, index) => (
                    <span key={id}>
                      {index > 0 ? ", " : ""}
                      <a href={`#${id}`}>{id.replace(/-/g, " ")}</a>
                    </span>
                  ))}
                </p>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
