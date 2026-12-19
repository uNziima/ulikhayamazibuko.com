"use client";

import { useRef, useState } from "react";
import { formatRand, packages } from "@/content/services";
import { fitQuestions, recommendPackage, type FitAnswers } from "@/lib/package-fit";
import { AskButton } from "../enquiry/AskButton";
import { ArrowUpRight } from "../Icons";

const empty: FitAnswers = [null, null, null];

// "Which package fits?" and the three package cards. Answering all three
// questions names a package, explains why, and outlines its card in Clay.
export function PackageChooser() {
  const [answers, setAnswers] = useState<FitAnswers>(empty);
  const firstSelect = useRef<HTMLSelectElement>(null);
  const fit = recommendPackage(answers);
  const left = answers.filter((a) => a === null).length;

  const answer = (q: number, value: string) => {
    const nextAnswers = [...answers] as FitAnswers;
    nextAnswers[q] = value === "" ? null : Number(value);
    setAnswers(nextAnswers);
  };


  return (
    <>
      <div
        id="fit"
        className="my-7 grid scroll-mt-6 gap-6 rounded-2xl border border-sand bg-paper-light px-5 py-6 lg:mt-10 lg:mb-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)] lg:gap-12 lg:px-10 lg:py-9"
      >
        <div className="flex flex-col gap-2.5">
          <h3 className="font-display text-2xl leading-[1.1] font-semibold tracking-[-0.02em] lg:text-[1.75rem]">Which package fits?</h3>
          <p className="text-[0.9375rem] text-slate lg:text-base">Three quick questions and I&apos;ll point you to one.</p>
          <div aria-live="polite" className="mt-2 flex flex-col gap-3 lg:mt-auto">
            {fit ? (
              <div className="settle flex flex-col gap-2">
                <p className="font-display text-xl leading-tight font-semibold tracking-[-0.01em] lg:text-[1.375rem]">{fit.pkg.name} fits best</p>
                <p className="text-[0.9375rem] text-body">{fit.reason}</p>
                {fit.overBudget && (
                  <p className="text-[0.9375rem] text-body">
                    It starts at {formatRand(fit.pkg.price)}, above the budget you picked. Let&apos;s talk through what matters most first.
                  </p>
                )}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                  <AskButton
                    topic={`${fit.pkg.name} package`}
                    message={`I'm interested in the ${fit.pkg.name} package.`}
                    className="inline-flex min-h-11 items-center gap-2 font-medium no-underline hover:text-clay"
                  >
                    Ask about {fit.pkg.name}
                    <ArrowUpRight />
                  </AskButton>
                  <button
                    type="button"
                    onClick={() => {
                      setAnswers(empty);
                      firstSelect.current?.focus();
                    }}
                    className="min-h-11 cursor-pointer text-[0.9375rem] font-medium text-slate underline underline-offset-4"
                  >
                    Start over
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-[0.9375rem] text-slate">
                {left === 3 ? "Answer all three and I'll suggest a package." : `${left} ${left === 1 ? "question" : "questions"} to go.`}
              </p>
            )}
          </div>
        </div>
        <div className="flex flex-col gap-5 lg:gap-6">
          {fitQuestions.map((q, i) => (
            <div key={q.id} className="flex flex-col gap-2">
              <label htmlFor={`fit-${q.id}`} className="font-semibold">
                {q.question}
              </label>
              <select
                ref={i === 0 ? firstSelect : undefined}
                id={`fit-${q.id}`}
                className="select"
                value={answers[i] === null ? "" : String(answers[i])}
                onChange={(e) => answer(i, e.target.value)}
              >
                <option value="">Choose one</option>
                {q.options.map((o, oi) => (
                  <option key={o} value={oi}>
                    {o}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </div>

      <div className="grid items-stretch gap-4 lg:grid-cols-3 lg:gap-6">
        {packages.map((pkg) => {
          const isFit = fit?.pkg.id === pkg.id;
          return (
            <article
              key={pkg.id}
              aria-labelledby={`pkg-${pkg.id}`}
              className={`relative flex flex-col rounded-2xl border-2 bg-paper px-[22px] pt-7 pb-[22px] transition-[border-color,box-shadow] lg:px-7 lg:pt-8 lg:pb-7 ${
                isFit ? "border-clay shadow-[0_12px_32px_rgba(184,70,31,.12)]" : "border-sand"
              }`}
            >
              {isFit && (
                <span className="settle absolute -top-[13px] left-5 rounded-full bg-clay px-3 text-[13px] leading-[26px] font-semibold text-paper lg:left-7">
                  Your fit
                </span>
              )}
              <h3 id={`pkg-${pkg.id}`} className="font-display text-2xl leading-[1.1] font-semibold tracking-[-0.02em] lg:text-[1.625rem]">
                {pkg.name}
              </h3>
              <p className="mt-2 text-[0.9375rem] text-slate lg:min-h-[46px]">{pkg.blurb}</p>
              <p className="mt-[18px] font-display text-[2.75rem] leading-none font-semibold tracking-[-0.035em] lg:mt-6 lg:text-[3.25rem]">
                {formatRand(pkg.price)}
              </p>
              <p className="mt-2 text-sm text-slate">Once-off, first month of care included</p>
              <ul className="mt-5 flex-1 border-t border-sand lg:mt-6">
                {pkg.features.map((f) => (
                  <li key={f} className="relative border-b border-sand py-[11px] pl-[22px] text-[0.9375rem] text-body">
                    <span aria-hidden="true" className="absolute top-5 left-0.5 h-0.5 w-2 bg-clay" />
                    {f}
                  </li>
                ))}
              </ul>
              <AskButton
                topic={`${pkg.name} package`}
                message={`I'm interested in the ${pkg.name} package.`}
                className={`mt-6 inline-flex min-h-12 items-center justify-between gap-2.5 rounded-xl border px-5 text-base font-medium no-underline ${
                  isFit ? "border-ink bg-ink text-paper hover:bg-ink-raised" : "border-ink text-ink hover:bg-ink hover:text-paper"
                }`}
              >
                <span>Ask about {pkg.name}</span>
                <ArrowUpRight />
              </AskButton>
            </article>
          );
        })}
      </div>
    </>
  );
}
