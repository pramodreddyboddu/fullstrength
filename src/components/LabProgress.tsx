"use client";

import { useDoneLabs } from "@/lib/progress";

export function LabProgress({ labIds }: { labIds: string[] }) {
  const done = useDoneLabs();
  const count = labIds.filter((id) => done.has(id)).length;
  const total = labIds.length;
  const allDone = count === total && total > 0;

  const message = allDone
    ? "All exercises done. Nicely done!"
    : count === 0
      ? "Nothing done yet. The first exercise takes about 15 minutes."
      : `${count} of ${total} exercises done. Keep going!`;

  return (
    <div className={`lab-progress ${allDone ? "is-complete" : ""}`}>
      <p aria-live="polite">
        <span aria-hidden>{allDone ? "🏆" : count === 0 ? "🌱" : "🔥"}</span>{" "}
        {message}
      </p>
      <div
        className="lab-progress__track"
        role="progressbar"
        aria-label="Exercises completed"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={count}
      >
        <div
          className="lab-progress__fill"
          style={{ width: `${total ? (count / total) * 100 : 0}%` }}
        />
      </div>
    </div>
  );
}
