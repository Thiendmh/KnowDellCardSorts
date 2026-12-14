# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Dev server on http://localhost:3000 (no basePath locally)
npm run build      # Production build (runs ESLint + TS check)
npm run start      # Serve production build
npm run lint       # next lint
npm run typecheck  # tsc --noEmit
npm test           # Vitest (tests/**/*.test.ts) — pure libs + stores
```

Tests cover scoring/insights libs, the ranked-deck store and its v1→v2 migration. There are no component tests: after UI changes run `npm run build` and walk the flow in the browser. Don't run `npm run build` while `npm run dev` is running — both write `.next/`.

## Architecture

**Single-user, frontend-only Next.js 14 App Router app.** No backend, no auth, no API routes. All state lives in Zustand and persists to `localStorage`.

Four independent card-sorting decks share the same layout shell, UI primitives, and i18n system:

| Deck | Cards | localStorage key | Routes |
|---|---|---|---|
| Career Values | 54 | `career-values-v1` | `/` → `/instructions` → `/sort` → `/rank` → `/choices` → `/results` |
| Motivated Skills | 51 | `motivated-skills-v1` | `/skills` → `/skills/enjoyment` → `/skills/proficiency` → `/skills/results` |
| Occupational Interests | 52 | `occupational-interest-v1` | `/interests` → `/interests/sort` → `/interests/rank` → `/interests/exposure` → `/interests/results` |
| Leisure Activities | 48 | `leisure-activities-v1` | `/leisure` → `/leisure/sort` → `/leisure/rank` → `/leisure/frequency` → `/leisure/results` |

### Ranked decks (Occupational Interests + Leisure Activities)

These two share one flow (sort → rank top N → rate → results) and one implementation:

- `components/ranked-deck/` — the screens (`RankedLandingClient`, `RankedSortClient`, `RankedRankClient`, `RankedRatingClient`, `RankedResultsClient`). Route files pass only `deckId="interests" | "leisure"` (functions can't cross the server→client boundary); `useRankedDeck(deckId)` resolves the definition.
- `components/ranked-deck/decks/{interests,leisure}.ts` — everything that differs: colours, routes, level/group ids, styles, an i18n adapter (`strings(t)` maps `t.interests` / `t.leisure` onto one `RankedDeckStrings` shape), and the deck's own `groupCards` / `buildInsights`.
- `store/createRankedDeckStore.ts` — store factory. State is `{ buckets, rankSize, rankedTopN, rating, currentStep, lastUpdatedAt }` for both decks (`rating` = exposure / frequency). Persist **version 2**; `migrateRankedDeckState` renames the v1 fields (`interestBuckets`/`exposure`, `activityBuckets`/`frequency`). Storage keys are unchanged. If you change the persisted shape again, bump the version and extend the migration — users have saved sessions.
- Classification rules stay per deck in `lib/occupationalInterest*.ts` / `lib/leisureActivities*.ts`; they genuinely differ.

To change a ranked-deck screen, edit it once in `components/ranked-deck/`. To change something for one deck only, add a field to `RankedDeckDef` rather than branching on `deck.id`.

Each deck has its own Zustand store and `resetAll()` that clears **only its own** localStorage key — never the other deck's.

### State shapes

**Career Values** (`store/useCardSortStore.ts`):
- `cardBuckets: Record<cardId, BucketId>` — `"unsorted" | "always" | "often" | "sometimes" | "seldom" | "never"`
- `rankedTop8: string[]` — ordered card IDs; populated via `syncRankedFromAlways()` when leaving `/sort`
- `choices: Choice[]` — 2–5 user-defined labels
- `matrix: Record<cardId, Record<choiceId, SupportValue>>` — sparse; `SupportValue = 3 | 2 | 1 | -1 | "unknown"`
- `language: "en" | "vi"` — **global language toggle lives here**, shared across both decks

**Motivated Skills** (`store/useMotivatedSkillsStore.ts`):
- `enjoymentBuckets: Record<cardId, EnjoymentBucket>` — `EnjoymentLevel | "unsorted"`
- `proficiency: Record<cardId, ProficiencyLevel>` — sparse; `"expert" | "competent" | "learning"`

Actions return `{ ok, error? }` for validated mutations. The UI shows errors via `sonner` toasts. **Always bucket cap (8 cards)** is enforced inside `assignCard` — don't duplicate in UI code.

### Hydration pattern

`persist` middleware + SSR means every component that renders persisted state must wait:

```tsx
const hydrated = useHydrated();  // hooks/useHydrated.ts
if (!hydrated) return <LoadingFallback />;
```

Route guards also run **after** hydration inside `useEffect` — never gate on store state before hydration, it causes redirect loops on reload.

### Route guards

Each page checks prerequisites and redirects if unmet, always inside `useEffect` after `useHydrated()`:

- `/rank` → `/sort` if `always.length !== 8`
- `/choices` → `/rank` if `rankedTop8.length !== 8`
- `/results` → `/choices` if matrix incomplete
- `/skills/proficiency` → `/skills/enjoyment` if `canContinueFromEnjoyment().ok === false`
- `/skills/results` → `/skills/proficiency` if `isProficiencyComplete() === false`
- Ranked decks: rank → sort, rating → rank, results → the **earliest** unfinished step (sort, then rank, then rating)

### i18n

Language is stored in `useCardSortStore` (not URL/cookie). All components read it via:

```ts
const lang = useLanguage();   // i18n/useT.ts — reads from store
const t = useT();             // returns full Dict for current language
const dict = getDict(lang);   // i18n/index.ts — server-safe, no hooks
```

`Dict = typeof vi` — TypeScript infers the shape from `i18n/vi.ts`. Do **not** add `as const` to the vi/en objects; function values in the dict (e.g. `counter: (n) => \`${n} / 51\``) require mutable inference. Both `i18n/vi.ts` and `i18n/en.ts` must have identical structure. Adding a key to one requires adding it to the other.

Top-level i18n namespaces: `common`, `languageToggle`, `progress`, `buckets`, `bucketShort`, `support`, `landing`, `instructions`, `sort`, `rank`, `choices`, `results`, `reset`, `insights`, `clipboard`, `sortBoard`, `home`, `profile`, `skills`, `interests`, `leisure`. The `skills` namespace covers the full Motivated Skills deck.

### Bilingual display

There is **no language toggle that hides text** — both languages show simultaneously on cards. Every `Card` has `en`, `vi`, `shortDescription` (VI description), `descriptionEn`. Use `pickCardDesc(card, lang)` from `@/i18n` to select the right description length. `ValueCard` in `components/shared/` is the single source of truth for card rendering.

### Desktop vs mobile interaction

All four sort steps render `components/shared/SortBoard`; each deck only supplies labels, per-bucket badge/colour rules and its `onAssign` (return `false` when a move is refused, e.g. the Always cap). The board has two views over the same store state:

- **Focus** (default while any card is unsorted): one card at a time, a button per level, keys `1`–`5` to assign and `Z` to undo, "later" to defer a card. Undo history and the deferred queue are component state, not persisted.
- **Board** (forced once nothing is unsorted): the pile + one column per level, for review.

The board view runs dual input modes simultaneously:
- **Desktop:** `@dnd-kit/core` — `useDraggable`, `useDroppable`, `DragOverlay`
- **Mobile:** tapping a card opens a Radix `Dialog` sheet with bucket buttons

`MouseSensor` (not `PointerSensor` — touch drag is intentionally disabled) uses `activationConstraint: { distance: 6 }` so clicks don't trigger drags.

**Rank page** uses `@dnd-kit/sortable` for drag handles + up/down arrow buttons (`sm:hidden`) for mobile.

### Motivated Skills classification

`classifySkill(enjoyment, proficiency): SkillGroup` in `lib/motivatedSkillsScoring.ts`:

| enjoyment | proficiency | group |
|---|---|---|
| `like` | any | `"neutral"` |
| `love` / `like-a-lot` | `expert` / `competent` | `"motivated"` |
| `love` / `like-a-lot` | `learning` | `"developmental"` |
| `dislike` / `hate` | `expert` / `competent` | `"burnout"` |
| `dislike` / `hate` | `learning` | `"irrelevant"` |

Results render in `SKILL_GROUPS_ORDERED = ["motivated","developmental","burnout","neutral","irrelevant"]` order. Enjoyment validation: each of 5 buckets needs ≥ `MIN_PER_ENJOYMENT_BUCKET` (3) cards. `canContinueFromEnjoyment()` returns typed error codes (`"UNSORTED_REMAINING"` or `"BUCKET_UNDERFILLED"`) for targeted toast messages.

### Scoring (Career Values, `lib/scoring.ts`)

`computeChoiceStats(matrix, choiceId, rankedTop8)` returns `{ totalScore, unknownCount, supportCount, conflictCount }`. Key rule: `"unknown"` is **excluded** from `totalScore`. `isMatrixComplete()` gates the `/results` transition.

`rankChoices()` orders choices by score, then fewer conflicts, then fewer unknowns, and marks every choice equal on score **and** conflicts as a leader. `components/results/ChoiceVerdict` renders that at the top of `/results`: a single best fit, or an explicit tie — never an arbitrary winner.

### Shared components

**`ProgressHeader`** — props: `step` (2–6), `titleEn`, `titleVi`, `total? = 5`. `displayStep = step - 1`. Pass `total={3}` from Skills pages; Career Values pages omit it (default 5).

**`StickyFooterActions`** — props: `backHref`, `continueDisabled`, `onContinueClick`, `continueLabel?`, `hint?`. Sticky footer with safe-area padding, `no-print`.

**`ResetDialog`** — two modes:
- *Legacy* (no controlled props): trigger-based, uses Career Values i18n defaults
- *Controlled*: `open`, `onOpenChange`, `onConfirm`, plus optional `title?`, `body?`, `confirmLabel?` for deck-specific strings

**`HomeButton`** — fixed top-left, hidden on `/`, `no-print`. Uses `useHydrated()` for stable pre-hydration render.

### Deck progress and backup

- `lib/deckProgress.ts` (pure) + `hooks/useDeckProgress.ts` — status (`not-started` / `in-progress` / `completed`), sorted count and `resumeHref` (first unfinished step) for each deck. The landing deck cards use it; keep it in step with the route guards when a flow changes.
- `lib/backup.ts` + `components/landing/BackupPanel.tsx` — export/import of the four localStorage entries as one JSON file. Entries keep zustand's `{ state, version }` envelope, so importing an old backup goes through each store's `migrate` via `persist.rehydrate()`. A new deck needs its key added to `BACKUP_KEYS` and the zod schema.

### Combined profile (`/profile`)

`components/profile/ProfilePageClient.tsx` puts the four decks side by side: top 8 values, motivated / developmental / burnout skills, ranked occupations, ranked leisure activities, plus static reflection questions. It reuses each deck's own grouping function and `useDeckProgress`; a deck that isn't finished shows its status and a link to resume. Career Values counts as ready once the top 8 is ranked (the choices matrix is not required). It deliberately makes **no cross-deck interpretation** — it only juxtaposes. Linked from the landing nav, the landing deck section, and every results page (`components/shared/ProfileLink`).

### Deck registry

`data/decks.ts` holds all 4 Knowdell decks. `status: "available" | "coming-soon"` controls the landing page badge and CTA. All four are currently `"available"`.

### UI primitives

`components/ui/` contains shadcn-style primitives (`Button`, `Card`, `Dialog`, `Select`, `Accordion`, `Progress`, `Input`, `Label`). They depend on `@radix-ui/*` + `class-variance-authority` + `tailwind-merge`. Do not introduce a different component library.

### Styling rules (accessibility)

- **Secondary text uses `text-clay-stone` (#696660)**, never `text-clay-silver` — silver (#9f9b93) is ~2.6:1 on cream and is for borders/decoration only. `--muted-foreground` maps to stone.
- **Minimum text size is 12px (`text-xs`)**; card titles in `ValueCard` are 15px. Don't reintroduce `text-[10px]`/`text-[11px]`.
- **`.clay-btn`** is a quiet transition for utility buttons. Add **`.clay-btn-pop`** (tilt + hard shadow) only on primary CTAs (landing CTAs, deck card CTA, sticky footer Continue).
- Global `:focus-visible` outline and a `prefers-reduced-motion` block live in `globals.css`.
- `<html lang>` defaults to `vi` and is kept in sync by `components/shared/HtmlLangSync.tsx`.
- Landing page must render without waiting for hydration (static export needs real HTML) — don't add `if (!hydrated) return null` there.

### Deployment

GitHub Pages via `.github/workflows/deploy.yml`. `next.config.mjs` reads `basePath` from `NEXT_PUBLIC_BASE_PATH`, which the workflow sets from `configure-pages`' `base_path` output. Locally it is empty.

### Print CSS

`globals.css` has a `@media print` block. Add `no-print` to anything that should be hidden on print. `ProgressHeader`, `StickyFooterActions`, `HomeButton`, `LanguageToggle`, and action buttons all carry `no-print`. No PDF export — `window.print()` is intentional.

## Path conventions

Import alias `@/*` maps to the project root (not `src/`).

- `app/` — route files only (`page.tsx`, `layout.tsx`). Thin wrappers around client components.
- `components/<page>/` — page-specific (`sort/`, `rank/`, `choices/`, `results/`, `skills/`, `landing/`).
- `components/ranked-deck/` — shared screens + deck definitions for Interests and Leisure.
- `components/shared/` — reused across pages.
- `lib/` — pure functions (scoring, insights, validations, clipboard).
- `hooks/` — `useHydrated`, `useIsMobile`, `useRouteGuard`.
- `store/` — one Zustand store per deck (`createRankedDeckStore` builds the Interests and Leisure ones).
- `tests/` — Vitest specs; `tests/setup.ts` provides an in-memory `localStorage`.
- `data/` — static card arrays and deck registry.
- `types/` — `index.ts` (Career Values), `motivatedSkills.ts`, `rankedDeck.ts` (shared), `occupationalInterest.ts`, `leisureActivities.ts`.
- `i18n/` — `vi.ts`, `en.ts`, `index.ts` (getDict, pickCardDesc), `useT.ts` (useT, useLanguage).

## Known constraints

- ESLint rule `react/no-unescaped-entities` is disabled (`.eslintrc.json`) so Vietnamese/English text with inline quotes doesn't block builds.
- `package.json` name is `knowdell-card-sorts` (lowercase). Don't try to rebuild via `create-next-app .`.
