"use client";

import { useMemo } from "react";
import { Info } from "lucide-react";
import { useCardSortStore } from "@/store/useCardSortStore";
import { rankChoices } from "@/lib/scoring";
import { cn } from "@/lib/utils";
import { useT } from "@/i18n";

/** The answer first: which choice fits the top 8 values best, then how the rest compare. */
export function ChoiceVerdict() {
  const t = useT();
  const r = t.results;
  const rankedTop8 = useCardSortStore((s) => s.rankedTop8);
  const choices = useCardSortStore((s) => s.choices);
  const matrix = useCardSortStore((s) => s.matrix);

  const { rows, maxScore } = useMemo(
    () => rankChoices(matrix, choices, rankedTop8),
    [matrix, choices, rankedTop8],
  );
  const leaders = rows.filter((row) => row.isLeader);
  if (leaders.length === 0) return null;

  const tie = leaders.length > 1;
  const lead = leaders[0].stats;

  return (
    <section
      aria-labelledby="verdict-heading"
      className="break-inside-avoid rounded-2xl border border-clay-oat bg-white p-5 shadow-clay sm:p-6"
    >
      <div className="text-xs font-semibold uppercase tracking-[1px] text-[var(--deck-color)]">
        {tie ? r.verdictTieLabel : r.verdictLabel}
      </div>
      <h2
        id="verdict-heading"
        className="mt-1 text-2xl font-bold leading-tight tracking-tight text-clay-black sm:text-3xl"
      >
        {leaders.map((l) => l.choice.label).join(" · ")}
      </h2>

      <div className="mt-3 flex flex-wrap gap-2 text-sm">
        <span className="rounded-full bg-clay-black px-3 py-1 font-mono font-bold text-white">
          {r.scoreOf(lead.totalScore, maxScore)}
        </span>
        <span className="rounded-full bg-emerald-50 px-3 py-1 font-medium text-emerald-800">
          {r.supportN(lead.supportCount)}
        </span>
        <span
          className={cn(
            "rounded-full px-3 py-1 font-medium",
            lead.conflictCount > 0
              ? "bg-rose-50 text-rose-800"
              : "bg-clay-oat-light text-clay-charcoal",
          )}
        >
          {r.conflictN(lead.conflictCount)}
        </span>
      </div>

      {tie && (
        <p className="mt-3 text-sm leading-relaxed text-clay-charcoal">
          {r.verdictTieBody}
        </p>
      )}
      {!tie && lead.unknownCount > 0 && (
        <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-amber-900">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {r.unknownCaveat(lead.unknownCount)}
        </p>
      )}

      <ul className="mt-5 space-y-2.5">
        {rows.map(({ choice, stats, isLeader }) => (
          <li key={choice.id}>
            <div className="mb-1 flex items-baseline justify-between gap-3 text-sm">
              <span
                className={cn(
                  "min-w-0 truncate",
                  isLeader ? "font-bold text-clay-black" : "text-clay-charcoal",
                )}
              >
                {choice.label}
              </span>
              <span className="shrink-0 font-mono text-xs text-clay-stone">
                {stats.totalScore} / {maxScore}
                {stats.conflictCount > 0 && ` · ${r.conflictN(stats.conflictCount)}`}
                {stats.unknownCount > 0 && ` · ${r.unknownN(stats.unknownCount)}`}
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-clay-oat-light">
              <div
                className={cn(
                  "h-full rounded-full",
                  isLeader ? "bg-[var(--deck-color)]" : "bg-clay-silver",
                )}
                style={{
                  width: `${maxScore > 0 ? (Math.max(stats.totalScore, 0) / maxScore) * 100 : 0}%`,
                }}
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
