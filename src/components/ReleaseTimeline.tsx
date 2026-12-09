"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { ReleaseItem } from "@/data/tools";
import { formatPlaybookDate } from "@/lib/dates";

// Show only the newest few until asked: nobody wants to scroll 40 entries.
const PREVIEW_COUNT = 4;

// Plain names: most visitors don’t know what a "model" is.
const kindLabel = {
  tool: "Tool",
  model: "Smarter AI",
  feature: "New ability",
} as const;

const impactLabel = {
  high: "Worth learning",
  medium: "Useful soon",
  low: "Nice to know",
} as const;

export function ReleaseTimeline({
  releases,
  toolNames,
  toolHrefs,
  previewCount = PREVIEW_COUNT,
}: {
  releases: (ReleaseItem & { vendor?: string })[];
  /** Tool id → display name, so "Related" links read like names, not ids. */
  toolNames: Record<string, string>;
  /** Tool id → link. Defaults to an anchor on the same page. */
  toolHrefs?: Record<string, string>;
  /** How many entries to show before "Show more". */
  previewCount?: number;
}) {
  const [impact, setImpact] = useState<"all" | "high" | "medium" | "low">(
    "high",
  );
  const [showAll, setShowAll] = useState(false);

  const sorted = useMemo(
    () => [...releases].sort((a, b) => b.date.localeCompare(a.date)),
    [releases],
  );

  const matching =
    impact === "all"
      ? sorted
      : sorted.filter((item) => item.beginnerImpact === impact);
  const visible = showAll ? matching : matching.slice(0, previewCount);
  const hidden = matching.length - visible.length;

  return (
    <div className="timeline">
      <div
        className="eco-filters"
        role="group"
        aria-label="Filter releases by impact"
      >
        {(["high", "medium", "low", "all"] as const).map((key) => (
          <button
            key={key}
            type="button"
            className={`eco-filter ${impact === key ? "is-active" : ""}`}
            aria-pressed={impact === key}
            onClick={() => {
              setImpact(key);
              setShowAll(false);
            }}
          >
            {key === "all" ? "All releases" : impactLabel[key]}
          </button>
        ))}
      </div>

      <ol className="timeline-list">
        {visible.map((item) => (
          <li
            key={`${item.vendor ?? ""}-${item.date}-${item.title}`}
            className="timeline-item"
          >
            <div className="timeline-item__rail" aria-hidden />
            <div className="timeline-item__body">
              <p className="timeline-item__date">
                {formatPlaybookDate(item.date)}
              </p>
              <div className="timeline-item__tags">
                {item.vendor ? (
                  <span className="eco-badge eco-badge--vendor">
                    {item.vendor}
                  </span>
                ) : null}
                <span className="eco-badge">{kindLabel[item.kind]}</span>
                <span
                  className={`eco-badge eco-badge--impact-${item.beginnerImpact}`}
                >
                  {impactLabel[item.beginnerImpact]}
                </span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              {item.forYou ? (
                <div className="for-you">
                  <p>
                    <strong>What this means for you:</strong> {item.forYou}
                  </p>
                  {item.tryIt ? (
                    <p>
                      <strong>Try it:</strong> {item.tryIt}
                    </p>
                  ) : null}
                </div>
              ) : null}
              {item.relatedToolIds?.length ? (
                <p className="timeline-item__related">
                  Related:{" "}
                  {item.relatedToolIds.map((id, index) => (
                    <span key={id}>
                      {index > 0 ? ", " : ""}
                      {toolHrefs?.[id] ? (
                        <Link href={toolHrefs[id]}>{toolNames[id] ?? id}</Link>
                      ) : (
                        <a href={`#${id}`}>{toolNames[id] ?? id}</a>
                      )}
                    </span>
                  ))}
                </p>
              ) : null}
              {item.sourceUrl ? (
                <p className="timeline-item__source">
                  <a href={item.sourceUrl} target="_blank" rel="noreferrer">
                    Read the official announcement ↗
                  </a>
                </p>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
      {hidden > 0 ? (
        <button
          type="button"
          className="eco-more"
          onClick={() => setShowAll(true)}
        >
          Show {hidden} more +
        </button>
      ) : null}
    </div>
  );
}
