"use client";

import { useState } from "react";
import type { QuizQuestion } from "@/lib/quiz";

const VERDICTS = [
  "Everyone starts somewhere. Play again?",
  "A start! One more round?",
  "Getting there.",
  "Solid. You know more than most people.",
  "So close to perfect.",
  "Perfect score. You could teach this.",
];

export function ToolQuiz({ questions }: { questions: QuizQuestion[] }) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const total = questions.length;
  if (total === 0) return null;

  const finished = index >= total;
  const question = questions[Math.min(index, total - 1)];
  const isRight = picked !== null && question.answerIds.includes(picked);

  function pick(id: string) {
    if (picked !== null) return;
    setPicked(id);
    if (question.answerIds.includes(id)) setScore((value) => value + 1);
  }

  function next() {
    setPicked(null);
    setIndex((value) => value + 1);
  }

  function restart() {
    setPicked(null);
    setScore(0);
    setIndex(0);
  }

  if (finished) {
    const verdict = VERDICTS[Math.round((score / total) * (VERDICTS.length - 1))];
    return (
      <div className="quiz quiz--done">
        <p className="quiz__emoji" aria-hidden>
          {score === total ? "🏆" : score >= total / 2 ? "🙌" : "🌱"}
        </p>
        <p className="quiz__score">
          {score} / {total}
        </p>
        <p className="quiz__verdict">{verdict}</p>
        <div className="quiz__actions">
          <button type="button" className="btn quiz__next" onClick={restart}>
            Play again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz">
      <div className="quiz__top">
        <span className="quiz__count">
          {index + 1} of {total}
        </span>
        <span className="quiz__dots" aria-hidden>
          {questions.map((item, dot) => (
            <span
              key={item.id}
              className={dot < index ? "is-past" : dot === index ? "is-now" : ""}
            />
          ))}
        </span>
      </div>

      <p className="quiz__emoji" aria-hidden>
        {question.emoji}
      </p>
      <p className="quiz__ask">You want to…</p>
      <h3 className="quiz__want">{question.want}</h3>
      <p className="quiz__ask">Which {question.vendor} tool do you open?</p>

      <div className="quiz__choices">
        {question.choices.map((choice) => {
          const correct = question.answerIds.includes(choice.id);
          const state =
            picked === null
              ? ""
              : correct
                ? "is-right"
                : choice.id === picked
                  ? "is-wrong"
                  : "is-dim";
          return (
            <button
              key={choice.id}
              type="button"
              className={`quiz__choice ${state}`}
              onClick={() => pick(choice.id)}
              disabled={picked !== null}
            >
              {choice.name}
              {picked !== null && correct ? " ✓" : ""}
            </button>
          );
        })}
      </div>

      <div className="quiz__feedback" aria-live="polite">
        {picked !== null ? (
          <>
            <p>
              <strong>
                {isRight ? "Yes!" : `Good guess — it’s ${question.answerName}.`}
              </strong>{" "}
              Think of it as: {question.why}
            </p>
            <button type="button" className="btn quiz__next" onClick={next}>
              {index + 1 === total ? "See my score" : "Next →"}
            </button>
          </>
        ) : null}
      </div>
    </div>
  );
}
