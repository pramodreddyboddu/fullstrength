"use client";

import { useMemo, useState } from "react";
import type { EcosystemCategory, EcosystemTool } from "@/data/tools";
import { categoryLabels } from "@/data/tools";
import { formatPlaybookDate } from "@/lib/dates";

const statusLabel = {
  ga: "Generally available",
  beta: "Beta",
  preview: "Preview",
} as const;

export function EcosystemCatalog({ tools }: { tools: EcosystemTool[] }) {
  const categories = useMemo(() => {
    const present = new Set(tools.map((tool) => tool.category));
    return (Object.keys(categoryLabels) as EcosystemCategory[]).filter((key) =>
      present.has(key),
    );
  }, [tools]);

  const [active, setActive] = useState<"all" | EcosystemCategory>("all");

  const visible =
    active === "all" ? tools : tools.filter((tool) => tool.category === active);

  return (
    <div className="eco-catalog">
      <div className="eco-filters" role="tablist" aria-label="Tool categories">
        <button
          type="button"
          className={`eco-filter ${active === "all" ? "is-active" : ""}`}
          onClick={() => setActive("all")}
        >
          All ({tools.length})
        </button>
        {categories.map((category) => {
          const count = tools.filter((tool) => tool.category === category).length;
          return (
            <button
              key={category}
              type="button"
              className={`eco-filter ${active === category ? "is-active" : ""}`}
              onClick={() => setActive(category)}
            >
              {categoryLabels[category]} ({count})
            </button>
          );
        })}
      </div>

      <div className="eco-list">
        {visible.map((tool) => (
          <article key={tool.id} className="eco-item" id={tool.id}>
            <div className="eco-item__top">
              <h3>{tool.name}</h3>
              <div className="eco-item__badges">
                <span className="eco-badge">{categoryLabels[tool.category]}</span>
                <span className={`eco-badge eco-badge--${tool.status}`}>
                  {statusLabel[tool.status]}
                </span>
              </div>
            </div>
            <p>{tool.plain}</p>
            <p className="eco-item__when">
              <span>Use when</span> {tool.useWhen}
            </p>
            <p className="eco-item__tip">
              <strong>Beginner tip:</strong> {tool.beginnerTip}
            </p>
            <div className="eco-item__meta">
              <span>Launched {formatPlaybookDate(tool.launchedAt)}</span>
              {tool.updatedAt ? (
                <span>Updated {formatPlaybookDate(tool.updatedAt)}</span>
              ) : null}
              {tool.startUrl ? (
                <a href={tool.startUrl} target="_blank" rel="noreferrer">
                  Open
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
