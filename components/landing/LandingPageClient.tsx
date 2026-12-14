"use client";

import Link from "next/link";
import { ArrowRight, Check, LayoutDashboard } from "lucide-react";
import { useT, useLanguage } from "@/i18n";
import { cn } from "@/lib/utils";
import { decks } from "@/data/decks";
import { DeckGrid } from "./DeckGrid";
import { BackupPanel } from "./BackupPanel";
import { useCardSortStore } from "@/store/useCardSortStore";
import { useHydrated } from "@/hooks/useHydrated";

/* Hover colours are set where a button is used, so each one picks a colour
   from the section it sits in (green hero, purple decks, pink method). */
/** One width and one gutter for every section on the page. */
const CONTAINER = "mx-auto w-full max-w-6xl px-5 sm:px-8";
const SECTION = "scroll-mt-14 py-16 sm:py-20";
const BTN_PRIMARY =
  "clay-btn clay-btn-pop inline-flex min-h-12 items-center gap-2 rounded-full bg-clay-black px-6 text-base font-semibold text-white shadow-clay";
const BTN_SECONDARY =
  "clay-btn inline-flex min-h-12 items-center gap-2 rounded-full border border-clay-oat bg-white px-6 text-base font-semibold text-clay-black shadow-clay";

/** Heading colours for each section background. */
const TONES = {
  lemon: { eyebrow: "text-clay-black", title: "text-clay-black", subtitle: "text-clay-black" },
  pomegranate: { eyebrow: "text-clay-black", title: "text-clay-black", subtitle: "text-clay-black" },
  ube: { eyebrow: "text-ube-300", title: "text-white", subtitle: "text-white/90" },
};

function SectionHeading({
  eyebrow,
  title,
  subtitle,
  tone,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  tone: keyof typeof TONES;
}) {
  const c = TONES[tone];
  return (
    <div className="max-w-2xl">
      <div className={cn("mb-3 text-xs font-semibold uppercase tracking-[1.08px]", c.eyebrow)}>
        {eyebrow}
      </div>
      <h2
        className={cn(
          "text-3xl font-bold leading-tight tracking-[-1px] sm:text-4xl",
          c.title,
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={cn("mt-3 text-lg leading-relaxed", c.subtitle)}>{subtitle}</p>
      )}
    </div>
  );
}

/** Decorative hero art: one sample card per deck, in that deck's colour. */
const HERO_TILT = [
  "-rotate-3",
  "translate-y-8 rotate-2",
  "rotate-2",
  "translate-y-8 -rotate-3",
];

function HeroCards() {
  return (
    <div
      className="mx-auto hidden w-full max-w-md grid-cols-2 gap-5 pb-8 lg:grid"
      aria-hidden="true"
    >
      {decks.map((d, i) => {
        const Icon = d.icon;
        return (
          <div
            key={d.id}
            className={cn(
              "overflow-hidden rounded-3xl border border-clay-black bg-white shadow-[-6px_6px_0_0_#000]",
              HERO_TILT[i % HERO_TILT.length],
            )}
          >
            <div
              className="flex h-20 items-end p-4"
              style={{ backgroundColor: d.swatchColor, color: d.swatchTextColor }}
            >
              <Icon className="h-7 w-7" />
            </div>
            <div className="p-4">
              <div className="text-[15px] font-bold leading-snug text-clay-black">
                {d.exampleEn.split(" · ")[0]}
              </div>
              <div className="mt-0.5 text-sm text-clay-stone">
                {d.exampleVi.split(" · ")[0]}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function LandingPageClient() {
  const t = useT();
  const lang = useLanguage();
  const hydrated = useHydrated();
  const setLanguage = useCardSortStore((s) => s.setLanguage);
  const current = hydrated ? lang : "vi";
  const l = t.landing;

  return (
    <main className="min-h-dvh bg-clay-cream">
      {/* ——— NAV ——— */}
      <nav className="sticky top-0 z-40 border-b border-clay-oat bg-clay-cream/95 backdrop-blur no-print">
        <div className={cn(CONTAINER, "flex h-14 items-center justify-between gap-3")}>
          <span className="font-mono text-sm font-bold tracking-wider text-clay-black">
            KNOWDELL<span className="hidden sm:inline"> CARD SORTS</span>
          </span>
          <div className="flex items-center gap-2">
            <div
              className="flex items-center rounded-full border border-clay-oat bg-clay-cream p-0.5 font-mono text-xs font-bold shadow-clay"
              role="group"
              aria-label={t.languageToggle.label}
            >
              {(["vi", "en"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLanguage(code)}
                  aria-pressed={current === code}
                  className={cn(
                    "clay-btn rounded-full px-3 py-1.5",
                    current === code ? "bg-clay-black text-white" : "text-clay-stone",
                  )}
                >
                  {t.languageToggle[code]}
                </button>
              ))}
            </div>
            <Link
              href="/profile"
              aria-label={t.home.profileNav}
              className="clay-btn inline-flex min-h-9 items-center gap-1.5 rounded-full border border-clay-oat bg-white px-3 text-sm font-semibold text-clay-black hover:bg-clay-oat-light"
            >
              <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">{t.home.profileNav}</span>
            </Link>
            <Link
              href="#decks"
              className="clay-btn clay-btn-pop hidden min-h-9 items-center gap-1.5 rounded-full bg-clay-black px-4 text-sm font-semibold text-white shadow-clay hover:bg-matcha-600 sm:inline-flex"
            >
              {l.navStart}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </nav>

      {/* ——— HERO ——— */}
      <section className="relative overflow-hidden bg-matcha-300 py-14 sm:py-20">
                <div
          className="absolute -right-24 -top-24 h-48 w-48 rounded-full bg-lemon-500 lg:-right-28 lg:-top-28 lg:h-[26rem] lg:w-[26rem]"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-40 right-[18%] h-80 w-80 rounded-full border-[32px] border-matcha-600/30"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-matcha-600/20"
          aria-hidden="true"
        />
        <div
          className={cn(
            CONTAINER,
            "relative grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]",
          )}
        >
          <div>
            <div className="mb-5 text-xs font-semibold uppercase tracking-[1.08px] text-clay-black">
              {l.heroEyebrow}
            </div>
            <h1 className="text-[2.5rem] font-bold leading-[1.12] tracking-[-1.5px] text-clay-black sm:text-[3.5rem] sm:tracking-[-2px]">
              <span className="inline-block -rotate-1 rounded-2xl bg-clay-black px-3 pb-1.5 pt-0.5 text-white sm:px-4">
                {l.heroTitleAccent}
              </span>
              <br />
              {l.heroTitleRest}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-clay-black sm:text-xl">
              {l.heroDesc}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#decks" className={cn(BTN_PRIMARY, "hover:bg-matcha-800")}>
                {l.ctaTry}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a href="#methodology" className={cn(BTN_SECONDARY, "hover:border-clay-black hover:bg-lemon-500")}>
                {l.ctaLearn}
              </a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-clay-black">
              {l.heroTrust.map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <HeroCards />
        </div>
      </section>

      {/* ——— DECKS ——— */}
      <section id="decks" className={cn(SECTION, "relative overflow-hidden bg-ube-800")}>
        <div className="bg-rings-ube absolute inset-0" aria-hidden="true" />
        <div className={cn(CONTAINER, "relative")}>
          <SectionHeading
            tone="ube"
            eyebrow={l.decksEyebrow}
            title={l.decksTitle}
            subtitle={l.decksSubtitle}
          />
          <div className="mt-10">
            <DeckGrid />
          </div>
          <Link
            href="/profile"
            className="clay-btn group mt-5 flex items-center justify-between gap-4 rounded-3xl border border-clay-oat bg-white px-6 py-5 shadow-clay hover:border-ube-300 hover:bg-ube-300 sm:px-7"
          >
            <span className="flex items-center gap-4">
              <span
                className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-clay-black text-white sm:flex"
                aria-hidden="true"
              >
                <LayoutDashboard className="h-6 w-6" />
              </span>
              <span>
                <span className="block text-lg font-bold text-clay-black">
                  {lang === "en" ? t.profile.titleEn : t.profile.titleVi}
                </span>
                <span className="mt-0.5 block text-sm leading-relaxed text-clay-charcoal group-hover:text-clay-black">
                  {t.profile.intro}
                </span>
              </span>
            </span>
            <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* ——— HOW IT WORKS ——— */}
      <section className={cn(SECTION, "relative overflow-hidden bg-lemon-500")}>
        <div
          className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-lemon-400"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full border-[28px] border-lemon-400"
          aria-hidden="true"
        />
        <div className={cn(CONTAINER, "relative")}>
          <SectionHeading
            tone="lemon"
            eyebrow={l.howEyebrow}
            title={l.howItWorksTitle}
            subtitle={l.howItWorksSubtitle}
          />
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {l.howItWorksSteps.map((s, i) => (
              <li
                key={s.title}
                className="rounded-3xl border border-clay-black bg-white p-6 shadow-[-5px_5px_0_0_#000] sm:p-7"
              >
                <div
                  className="mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-clay-black font-mono text-sm font-bold text-white"
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="text-lg font-bold text-clay-black">{s.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-clay-charcoal">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ——— METHODOLOGY ——— */}
      <section id="methodology" className={cn(SECTION, "relative overflow-hidden bg-pomegranate-400")}>
        <div className="bg-rings absolute inset-0" aria-hidden="true" />
        <div
          className={cn(
            CONTAINER,
            "relative grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]",
          )}
        >
          <div>
            <SectionHeading eyebrow={l.methodologyEyebrow} title={l.methodologyTitle} tone="pomegranate" />
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-clay-black">
              {l.methodologyBody}
            </p>
            <Link
              href="#decks"
              className={cn(BTN_PRIMARY, "mt-8 hover:bg-white hover:text-clay-black")}
            >
              {l.ctaTry}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="rounded-3xl border border-clay-black bg-white p-6 shadow-[-5px_5px_0_0_#000] sm:p-7">
            <h3 className="text-xs font-semibold uppercase tracking-[1.08px] text-clay-stone">
              {l.methodologyWhoTitle}
            </h3>
            <ul className="mt-4 space-y-3">
              {l.methodologyWho.map((item) => (
                <li key={item} className="flex gap-3 text-base leading-relaxed text-clay-black">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-matcha-600" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <BackupPanel />

      {/* ——— FOOTER ——— */}
      <footer className="border-t border-clay-oat py-6">
        <div
          className={cn(
            CONTAINER,
            "flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between",
          )}
        >
          <span className="font-mono text-xs font-bold tracking-wider text-clay-black">
            KNOWDELL CARD SORTS
          </span>
          <span className="text-xs text-clay-stone">{t.common.privacyFooter}</span>
        </div>
      </footer>
    </main>
  );
}
