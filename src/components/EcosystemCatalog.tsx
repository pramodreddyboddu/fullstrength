"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { EcosystemTool } from "@/data/tools";
import { formatPlaybookDate } from "@/lib/dates";

const statusLabel = {
  ga: "Available",
  beta: "Still in testing",
  preview: "Early preview",
  legacy: "Being retired",
} as const;

type Filter = "everyday" | "technical" | "all";

const filterLabel: Record<Filter, string> = {
  everyday: "Everyday tools",
  technical: "For people who code",
  all: "All",
};

// Coding and developer tools are hidden from the default view.
function isTechnical(tool: EcosystemTool) {
  return tool.category === "coding" || tool.category === "api";
}

export function EcosystemCatalog({ tools }: { tools: EcosystemTool[] }) {
  const counts = useMemo(() => {
    const technical = tools.filter(isTechnical).length;
    return { everyday: tools.length - technical, technical, all: tools.length };
  }, [tools]);

  const [active, setActive] = useState<Filter>("everyday");
  const [expanded, setExpanded] = useState<string[]>([]);
  const pendingScroll = useRef<string | null>(null);

  function toggle(id: string) {
    setExpanded((list) =>
      list.includes(id) ? list.filter((item) => item !== id) : [...list, id],
    );
  }

  // A link to "#tool-id" (from the timeline, a guide, or another page) must
  // still land when the filter is hiding that tool: show everything, open the
  // card, then scroll.
  useEffect(() => {
    function revealTarget() {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!tools.some((tool) => tool.id === id)) return;
      pendingScroll.current = id;
      setActive("all");
      setExpanded((list) => (list.includes(id) ? list : [...list, id]));
    }
    const frame = window.setTimeout(revealTarget, 0);
    window.addEventListener("hashchange", revealTarget);
    return () => {
      window.clearTimeout(frame);
      window.removeEventListener("hashchange", revealTarget);
    };
  }, [tools]);

  // Runs after the unfiltered list has rendered, so the target exists.
  useEffect(() => {
    const id = pendingScroll.current;
    if (!id || active !== "all") return;
    pendingScroll.current = null;
    document
      .getElementById(id)
      ?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [active, expanded]);

  const visible =
    active === "all"
      ? tools
      : tools.filter((tool) => isTechnical(tool) === (active === "technical"));

  return (
    <div className="eco-catalog">
      <div className="eco-filters" role="group" aria-label="Filter tools">
        {(["everyday", "technical", "all"] as const).map((key) => (
          <button
            key={key}
            type="button"
            className={`eco-filter ${active === key ? "is-active" : ""}`}
            aria-pressed={active === key}
            onClick={() => setActive(key)}
          >
            {filterLabel[key]} ({counts[key]})
          </button>
        ))}
      </div>

      <div className="eco-list">
        {visible.map((tool) => {
          const open = expanded.includes(tool.id);
          return (
            <article key={tool.id} className="eco-item" id={tool.id}>
              <div className="eco-item__top">
                <h3>{tool.name}</h3>
                {tool.status !== "ga" ? (
                  <span className={`eco-badge eco-badge--${tool.status}`}>
                    {statusLabel[tool.status]}
                  </span>
                ) : null}
              </div>
              {tool.notice ? (
                <p className="eco-item__notice">
                  <strong>Heads up:</strong> {tool.notice}
                </p>
              ) : null}
              <p className="eco-item__plain">{tool.plain}</p>
              <p className="eco-item__analogy">
                <span>Think of it as</span> {tool.analogy}
              </p>
              <button
                type="button"
                className="eco-more"
                aria-expanded={open}
                onClick={() => toggle(tool.id)}
              >
                {open ? "Show less" : "Show an example"}
                <span aria-hidden>{open ? " –" : " +"}</span>
              </button>
              {open ? (
                <div className="eco-item__details">
                  <div className="chat-example">
                    <div className="chat-bubble chat-bubble--you">
                      <span className="chat-bubble__who">You type</span>
                      {tool.example.youType}
                    </div>
                    <div className="chat-bubble chat-bubble--reply">
                      <span className="chat-bubble__who">You get</span>
                      {tool.example.youGet}
                    </div>
                  </div>
                  <p className="eco-item__when">
                    <span>Use it when</span> {tool.useWhen}
                  </p>
                  <p className="eco-item__when eco-item__when--not">
                    <span>Not for</span> {tool.notFor}
                  </p>
                  <p className="eco-item__tip">
                    <strong>First-time tip:</strong> {tool.beginnerTip}
                  </p>
                  <div className="eco-item__meta">
                    <span>Since {formatPlaybookDate(tool.launchedAt)}</span>
                    {tool.startUrl ? (
                      <a href={tool.startUrl} target="_blank" rel="noreferrer">
                        Open {tool.name} ↗
                      </a>
                    ) : null}
                  </div>
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
    </div>
  );
}
