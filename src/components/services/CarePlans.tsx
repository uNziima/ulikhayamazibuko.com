"use client";

import { useState, type CSSProperties } from "react";
import { careTerms, careTracks, formatRand, type CareTrack } from "@/content/services";
import { AskButton } from "../enquiry/AskButton";
import { ArrowUpRight, Tick } from "../Icons";

const hours = (minutes: number) => (minutes < 60 ? `${minutes} minutes` : `${minutes / 60} hours`);

// Care plans on an ink panel. A switch picks website or system plans; the
// slider is a real range input, so screen readers announce each plan by name
// and price and keyboard arrows move between them.
export function CarePlans() {
  const [trackId, setTrackId] = useState<CareTrack["id"]>("website");
  const [levels, setLevels] = useState<Record<CareTrack["id"], number>>({ website: 1, system: 0 });

  const track = careTracks.find((t) => t.id === trackId)!;
  const level = levels[trackId];
  const plan = track.plans[level];
  const max = track.plans.length - 1;
  const name = `${track.planPrefix} ${plan.name}`;
  const setLevel = (v: number) => setLevels((l) => ({ ...l, [trackId]: v }));

  return (
    <div className="on-ink mt-7 grid gap-9 rounded-2xl bg-ink px-[22px] py-7 text-paper lg:mt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16 lg:rounded-[20px] lg:px-14 lg:py-12">
      <div className="flex flex-col gap-6 lg:gap-7">
        <div role="group" aria-label="Plan type" className="inline-flex self-start rounded-full bg-ink-raised p-1">
          {careTracks.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={t.id === trackId}
              onClick={() => setTrackId(t.id)}
              className={`min-h-10 cursor-pointer rounded-full px-3.5 text-sm font-medium transition-colors lg:px-[18px] lg:text-[0.9375rem] ${
                t.id === trackId ? "bg-paper text-ink" : "text-mist hover:text-paper"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div>
          <p className="font-display text-[1.625rem] leading-[1.1] font-semibold tracking-[-0.02em] lg:text-[1.875rem]">{name}</p>
          <p className="mt-3.5 flex items-baseline gap-2.5">
            <span className="font-display text-[3.25rem] leading-none font-semibold tracking-[-0.04em] lg:text-[4rem]">{formatRand(plan.price)}</span>
            <span className="text-base text-haze">a month</span>
          </p>
        </div>

        <div className="flex flex-col gap-2.5">
          <label htmlFor="plan-range" className="text-[0.9375rem] font-medium text-mist">
            Slide to compare plans
          </label>
          <input
            id="plan-range"
            type="range"
            min={0}
            max={max}
            step={1}
            value={level}
            onChange={(e) => setLevel(Number(e.target.value))}
            aria-valuetext={`${plan.name}, ${formatRand(plan.price)} a month`}
            className="plan-range"
            style={{ "--fill": `${max ? (level / max) * 100 : 0}%` } as CSSProperties}
          />
          <div aria-hidden="true" className="grid" style={{ gridTemplateColumns: `repeat(${track.plans.length}, minmax(0, 1fr))` }}>
            {track.plans.map((p, i) => (
              <button
                key={p.name}
                type="button"
                tabIndex={-1}
                onClick={() => setLevel(i)}
                className={`cursor-pointer py-1.5 text-[0.9375rem] ${i === level ? "font-semibold text-paper" : "font-medium text-haze"} ${
                  i === 0 ? "text-left" : i === max ? "text-right" : "text-center"
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-1 text-sm leading-relaxed text-haze lg:mt-auto">{careTerms}</p>
      </div>

      <div className="flex flex-col gap-7 lg:gap-8">
        <div className="flex flex-col gap-3">
          <p className="font-semibold">{hours(plan.minutes)} of my time each month</p>
          <div aria-hidden="true" className="grid grid-cols-16 gap-1 lg:gap-1.5">
            {Array.from({ length: 16 }, (_, i) => (
              <span key={i} className={`h-[22px] rounded transition-colors lg:h-7 ${i < plan.minutes / 15 ? "bg-clay-light" : "bg-[#2E2D3A]"}`} />
            ))}
          </div>
          <p className="text-sm text-haze">Each block is 15 minutes.</p>
        </div>

        <div className="flex items-center gap-3.5 border-y border-ink-line py-4">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true" className="text-clay-light">
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 7.5V12l3 2" />
          </svg>
          <p className="text-[1.0625rem]">
            I reply within <strong className="font-semibold">{plan.replyHours} hours</strong>
          </p>
        </div>

        <div>
          <p className="mb-1.5 font-semibold">What it covers</p>
          <ul>
            {track.coverList.map((item, i) => {
              const on = i < plan.covers;
              return (
                <li key={item} className={`flex items-center gap-3 py-2 transition-colors ${on ? "text-paper" : "text-[#6E6B78]"}`}>
                  {on ? (
                    <Tick className="text-clay-light" />
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                      <path d="M5 9h8" />
                    </svg>
                  )}
                  <span>
                    {item}
                    {!on && <span className="sr-only"> (not included)</span>}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <AskButton
          topic={`${name} care plan`}
          message={`I'd like to ask about the ${name} care plan.`}
          className="inline-flex min-h-12 items-center justify-between gap-2.5 self-stretch rounded-xl bg-paper px-6 font-medium text-ink no-underline lg:self-start lg:rounded-full"
        >
          <span>
            <span className="lg:hidden">Ask about this plan</span>
            <span className="hidden lg:inline">Ask about {name}</span>
          </span>
          <ArrowUpRight />
        </AskButton>
      </div>
    </div>
  );
}
