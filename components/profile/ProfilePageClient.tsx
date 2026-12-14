"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Copy, Printer } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { decks } from "@/data/decks";
import { careerValueCards } from "@/data/careerValueCards";
import { motivatedSkillCards } from "@/data/motivatedSkillCards";
import { occupationalInterestCards } from "@/data/occupationalInterestCards";
import { leisureActivityCards } from "@/data/leisureActivityCards";
import { useCardSortStore } from "@/store/useCardSortStore";
import { useMotivatedSkillsStore } from "@/store/useMotivatedSkillsStore";
import { useOccupationalInterestStore } from "@/store/useOccupationalInterestStore";
import { useLeisureActivitiesStore } from "@/store/useLeisureActivitiesStore";
import { groupSkillsByCategory } from "@/lib/motivatedSkillsScoring";
import { groupInterestsByCategory } from "@/lib/occupationalInterestScoring";
import { groupLeisureActivities } from "@/lib/leisureActivitiesScoring";
import { buildProfileText } from "@/lib/profile";
import type { DeckProgress } from "@/lib/deckProgress";
import { useDeckProgress, type DeckProgressMap } from "@/hooks/useDeckProgress";
import { useHydrated } from "@/hooks/useHydrated";
import { useLanguage, useT } from "@/i18n";
import type { Card, Language } from "@/types";

type DeckId = keyof DeckProgressMap;

interface ProfileList {
  title?: string;
  cards: Card[];
  numbered?: boolean;
}

interface ProfileSection {
  deckId: DeckId;
  title: string;
  hint: string;
  progress: DeckProgress;
  /** `null` until the deck has produced the lists below. */
  lists: ProfileList[] | null;
  detailHref: string;
}

const CHIP_LIMIT = 6;
/** Unranked primary lists (e.g. motivated skills) can be long; ranked ones never exceed 8. */
const LIST_LIMIT = 8;
const deckColor = Object.fromEntries(decks.map((d) => [d.id, d.swatchColor]));
const cardName = (c: Card, lang: Language) => (lang === "en" ? c.en : c.vi);

export function ProfilePageClient() {
  const t = useT();
  const lang = useLanguage();
  const hydrated = useHydrated();
  const p = t.profile;

  const progress = useDeckProgress();
  const rankedTop8 = useCardSortStore((s) => s.rankedTop8);
  const skills = useMotivatedSkillsStore();
  const interests = useOccupationalInterestStore();
  const leisure = useLeisureActivitiesStore();

  const sections: ProfileSection[] = useMemo(() => {
    const values = progress["career-values"];
    // The top 8 exists as soon as ranking is done; comparing choices is optional for the profile.
    const valuesReady =
      rankedTop8.length === 8 &&
      (values.resumeHref === "/choices" || values.resumeHref === "/results");
    const byId = new Map(careerValueCards.map((c) => [c.id, c]));

    const skillGroups =
      progress["motivated-skills"].status === "completed"
        ? groupSkillsByCategory(skills, motivatedSkillCards)
        : null;
    const interestGroups =
      progress["occupational-interest"].status === "completed"
        ? groupInterestsByCategory(interests, occupationalInterestCards)
        : null;
    const leisureGroups =
      progress["leisure-activities"].status === "completed"
        ? groupLeisureActivities(leisure, leisureActivityCards)
        : null;

    return [
      {
        deckId: "career-values",
        title: p.valuesTitle,
        hint: p.valuesHint,
        progress: values,
        detailHref: values.status === "completed" ? "/results" : "/rank",
        lists: valuesReady
          ? [
              {
                numbered: true,
                cards: rankedTop8.flatMap((id) => byId.get(id) ?? []),
              },
            ]
          : null,
      },
      {
        deckId: "motivated-skills",
        title: p.skillsTitle,
        hint: p.skillsHint,
        progress: progress["motivated-skills"],
        detailHref: "/skills/results",
        lists: skillGroups && [
          { cards: skillGroups.motivated },
          { title: p.skillsDevelopmental, cards: skillGroups.developmental },
          { title: p.skillsBurnout, cards: skillGroups.burnout },
        ],
      },
      {
        deckId: "occupational-interest",
        title: p.interestsTitle,
        hint: p.interestsHint,
        progress: progress["occupational-interest"],
        detailHref: "/interests/results",
        lists: interestGroups && [
          { numbered: true, cards: interestGroups["pursue-now"] },
          { title: p.interestsExplore, cards: interestGroups["explore-deep"] },
        ],
      },
      {
        deckId: "leisure-activities",
        title: p.leisureTitle,
        hint: p.leisureHint,
        progress: progress["leisure-activities"],
        detailHref: "/leisure/results",
        lists: leisureGroups && [
          { numbered: true, cards: leisureGroups.priority },
          { title: p.leisureKeep, cards: leisureGroups["keep-active"] },
        ],
      },
    ];
  }, [progress, rankedTop8, skills, interests, leisure, p]);

  const titlePrimary = lang === "en" ? p.titleEn : p.titleVi;

  if (!hydrated) {
    return (
      <main className="min-h-dvh bg-clay-cream">
        <div className="container max-w-5xl pb-10 pt-20 text-clay-stone">
          {t.common.loading}
        </div>
      </main>
    );
  }

  const ready = sections.filter((s) => s.lists !== null);

  async function handleCopy() {
    const text = buildProfileText(
      p.clipboardHeader,
      ready.map((s) => ({
        title: s.title,
        lists: s.lists!.map((l) => ({
          title: l.title,
          numbered: l.numbered,
          items: l.cards.map((c) => cardName(c, lang)),
        })),
      })),
    );
    try {
      await navigator.clipboard.writeText(text);
      toast.success(p.copied);
    } catch {
      toast.error(p.copyFailed);
    }
  }

  return (
    <main className="min-h-dvh bg-clay-cream pb-16 print:pb-0">
      <div className="container max-w-5xl pt-20 print:pt-4">
        <div className="text-xs font-semibold uppercase tracking-[1px] text-clay-stone">
          {p.eyebrow}
        </div>
        <h1 className="mt-1 text-3xl font-bold leading-tight tracking-tight text-clay-black sm:text-4xl">
          {titlePrimary}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-clay-charcoal">
          {ready.length === 0 ? p.empty : p.intro}
        </p>
        <div className="mt-4 inline-flex rounded-full bg-clay-oat-light px-3 py-1 text-sm font-semibold text-clay-charcoal">
          {p.completed(ready.length, sections.length)}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {sections.map((s) => (
            <SectionCard key={s.deckId} section={s} lang={lang} />
          ))}
        </div>

        {ready.length > 0 && (
          <>
            <section className="mt-8 break-inside-avoid rounded-2xl border border-dashed border-clay-oat p-5 sm:p-6">
              <h2 className="text-lg font-bold text-clay-black">{p.reflectTitle}</h2>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-clay-charcoal marker:font-mono marker:text-clay-stone">
                {p.reflect.map((q, i) => (
                  <li key={i}>{q}</li>
                ))}
              </ol>
            </section>

            <div className="mt-6 flex flex-wrap gap-2 no-print">
              <Button variant="outline" onClick={handleCopy}>
                <Copy />
                {p.copy}
              </Button>
              <Button variant="outline" onClick={() => window.print()}>
                <Printer />
                {p.print}
              </Button>
            </div>
          </>
        )}
      </div>
    </main>
  );
}

function SectionCard({ section, lang }: { section: ProfileSection; lang: Language }) {
  const t = useT();
  const p = t.profile;
  const { lists, progress } = section;

  return (
    <section
      data-deck={section.deckId}
      className="relative flex break-inside-avoid flex-col overflow-hidden rounded-2xl border border-clay-oat bg-white p-5 shadow-clay"
    >
      <div
        className="absolute inset-x-0 top-0 h-[5px]"
        style={{ backgroundColor: deckColor[section.deckId] }}
      />
      <h2 className="mt-1 text-lg font-bold leading-tight text-clay-black">
        {section.title}
      </h2>
      <p className="text-sm text-clay-stone">{section.hint}</p>

      {lists === null ? (
        <div className="mt-4 flex flex-1 flex-col items-start justify-between gap-4">
          <p className="text-sm text-clay-charcoal">
            {progress.status === "not-started"
              ? p.notStarted
              : `${p.inProgress} ${t.home.statusInProgress(progress.sorted, progress.total)}.`}
          </p>
          <Button asChild variant="outline" size="sm" className="no-print">
            <Link href={progress.resumeHref}>
              {progress.status === "not-started" ? p.start : p.resume}
              <ArrowRight />
            </Link>
          </Button>
        </div>
      ) : (
        <div className="mt-4 flex flex-1 flex-col gap-4">
          {lists.map((list, i) =>
            list.numbered || !list.title ? (
              <PrimaryList
                key={i}
                list={list}
                lang={lang}
                emptyLabel={p.none}
                more={p.more}
              />
            ) : (
              <ChipList key={i} list={list} lang={lang} more={p.more} />
            ),
          )}
          <div className="mt-auto pt-1 no-print">
            <Link
              href={section.detailHref}
              className="inline-flex items-center gap-1 text-sm font-semibold text-clay-black underline-offset-4 hover:underline"
            >
              {p.viewDetail}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}

function PrimaryList({
  list,
  lang,
  emptyLabel,
  more,
}: {
  list: ProfileList;
  lang: Language;
  emptyLabel: string;
  more: (n: number) => string;
}) {
  if (list.cards.length === 0) {
    return <p className="text-sm text-clay-stone">{emptyLabel}</p>;
  }
  const Tag = list.numbered ? "ol" : "ul";
  const shown = list.cards.slice(0, LIST_LIMIT);
  const rest = list.cards.length - shown.length;
  return (
    <div>
    <Tag className="space-y-1.5">
      {shown.map((c, i) => (
        <li key={c.id} className="flex items-baseline gap-2.5">
          {list.numbered ? (
            <span className="flex h-5 w-5 shrink-0 items-center justify-center self-center rounded-full bg-clay-black font-mono text-[11px] font-bold text-white">
              {i + 1}
            </span>
          ) : (
            <span className="h-1.5 w-1.5 shrink-0 self-center rounded-full bg-clay-black" />
          )}
          <span className="min-w-0 text-[15px] font-semibold leading-snug text-clay-black">
            {cardName(c, lang)}
            <span className="ml-2 text-xs font-normal text-clay-stone">
              {lang === "en" ? c.vi : c.en}
            </span>
          </span>
        </li>
      ))}
    </Tag>
      {rest > 0 && (
        <p className="mt-1.5 pl-4 text-xs text-clay-stone">{more(rest)}</p>
      )}
    </div>
  );
}

function ChipList({
  list,
  lang,
  more,
}: {
  list: ProfileList;
  lang: Language;
  more: (n: number) => string;
}) {
  if (list.cards.length === 0) return null;
  const shown = list.cards.slice(0, CHIP_LIMIT);
  const rest = list.cards.length - shown.length;
  return (
    <div>
      <div className="mb-1.5 text-xs font-semibold uppercase tracking-[1px] text-clay-stone">
        {list.title}
      </div>
      <ul className="flex flex-wrap gap-1.5">
        {shown.map((c) => (
          <li
            key={c.id}
            className="rounded-full border border-clay-oat bg-clay-cream px-2.5 py-1 text-xs font-medium text-clay-charcoal"
          >
            {cardName(c, lang)}
          </li>
        ))}
        {rest > 0 && (
          <li className="rounded-full px-2 py-1 text-xs text-clay-stone print:hidden">
            {more(rest)}
          </li>
        )}
      </ul>
    </div>
  );
}
