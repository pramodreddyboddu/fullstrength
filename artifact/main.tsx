import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import ClaudePage from "@/app/claude/page";
import GeminiPage from "@/app/gemini/page";
import HowWeUpdatePage from "@/app/how-we-update/page";
import HomePage from "@/app/page";
import WhatsNewPage from "@/app/whats-new/page";
import { GoalPageView } from "@/components/GoalPageView";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { jobs, tools } from "@/data/tools";

// Single-page version of the site for publishing as one HTML file.
// The same pages and components as the Next.js app, routed on location.hash.
const PAGES = ["home", "claude", "gemini", "whats-new", "how-we-update"] as const;
type View = { page: (typeof PAGES)[number] } | { page: "goal"; id: string };

function resolve(hash: string, current: View): View {
  const name = decodeURIComponent(hash.replace(/^#/, ""));
  if (!name || name === "start") return same(current, { page: "home" });
  if ((PAGES as readonly string[]).includes(name)) {
    return same(current, { page: name as (typeof PAGES)[number] });
  }
  if (name.startsWith("do-")) {
    const id = name.slice(3);
    if (jobs.some((job) => job.id === id)) return same(current, { page: "goal", id });
  }
  // A tool or exercise id opens the page that contains it.
  for (const tool of tools) {
    const owns =
      tool.ecosystem.some((item) => item.id === name) ||
      tool.labs.some((lab) => lab.id === name);
    if (owns) return same(current, { page: tool.slug });
  }
  return current; // an in-page section such as #tools or #labs
}

function same(current: View, next: View): View {
  const equal =
    current.page === next.page &&
    (current.page !== "goal" || (next.page === "goal" && current.id === next.id));
  return equal ? current : next;
}

function App() {
  const [view, setView] = useState<View>(() =>
    resolve(window.location.hash, { page: "home" }),
  );

  useEffect(() => {
    const onHash = () => setView((current) => resolve(window.location.hash, current));
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // After switching page: go to the linked section if it exists, else the top.
  useEffect(() => {
    // Wait a moment so the new page can open the linked card or exercise first.
    const timer = window.setTimeout(() => {
      const name = decodeURIComponent(window.location.hash.slice(1));
      const target = name ? document.getElementById(name) : null;
      if (target) target.scrollIntoView({ block: "start", behavior: "instant" });
      else window.scrollTo({ top: 0, behavior: "instant" });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [view]);

  return (
    <>
      <SiteHeader />
      {view.page === "home" ? <HomePage /> : null}
      {view.page === "claude" ? <ClaudePage /> : null}
      {view.page === "gemini" ? <GeminiPage /> : null}
      {view.page === "whats-new" ? <WhatsNewPage /> : null}
      {view.page === "how-we-update" ? <HowWeUpdatePage /> : null}
      {view.page === "goal" ? <GoalPageView key={view.id} id={view.id} /> : null}
      <SiteFooter />
    </>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
