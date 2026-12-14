import type { Dict } from "./vi";
import type { BucketId } from "@/types";

export const en: Dict = {
  common: {
    start: "Start",
    continue: "Continue",
    back: "Back",
    cancel: "Cancel",
    loading: "Loading…",
    add: "Add",
    skipIntro: "Skip intro",
    home: "Home",
    private: "Private — runs entirely in your browser",
    privacyFooter:
      "Your data is saved in this browser only (localStorage).",
  },

  languageToggle: {
    label: "Language",
    en: "EN",
    vi: "VI",
  },

  progress: (step: number, total: number) => `Step ${step} of ${total}`,

  buckets: {
    unsorted: "Unsorted",
    always: "Always Valued",
    often: "Often Valued",
    sometimes: "Sometimes Valued",
    seldom: "Seldom Valued",
    never: "Never Valued",
  } as Record<BucketId, string>,

  bucketShort: {
    always: "Always",
    often: "Often",
    sometimes: "Sometimes",
    seldom: "Seldom",
    never: "Never",
  },

  support: {
    "3": "Strong support",
    "2": "Moderate support",
    "1": "Unclear / needs more info",
    "-1": "Conflict",
    unknown: "Unknown",
  } as Record<string, string>,

  landing: {
    navStart: "Get started",
    heroEyebrow: "Knowdell Card Sorts · Career self-coaching",
    heroTitleAccent: "Know yourself",
    heroTitleRest: "before you choose your own path",
    heroDesc:
      "Four card decks help you name what you value, which skills you enjoy using and which fields draw you in, so your decisions about work and life rest on something solid.",
    ctaTry: "Choose a deck",
    ctaLearn: "What is this method?",
    heroTrust: ["Free", "No sign-up", "Your data stays on your device"],

    decksEyebrow: "Four decks",
    decksTitle: "Start with the question on your mind",
    decksSubtitle:
      "Each deck answers one question and takes about 15–25 minutes. Do them in any order; your progress is saved automatically.",
    cardCount: (n: number) => `${n} cards`,
    comingSoon: "Coming soon",
    tryNow: "Start",

    howEyebrow: "How it works",
    howItWorksTitle: "Three steps, at your own pace",
    howItWorksSubtitle:
      "There are no right or wrong answers. You can stop midway and come back later.",
    howItWorksSteps: [
      {
        title: "Sort each card",
        body: "One card at a time. You place it on a level, from very important to not for me, going with your first reaction.",
      },
      {
        title: "Pick what is core",
        body: "For the cards at the top, you rank them or rate one more dimension to see which priorities really lead.",
      },
      {
        title: "Read your results",
        body: "You get a summary to print or keep, and you can combine all four decks into one profile.",
      },
    ],

    methodologyEyebrow: "The method",
    methodologyTitle: "Having to choose shows what you put first",
    methodologyBody:
      "The Knowdell Card Sort was developed by Richard Knowdell, a career counselor with more than 40 years of experience. Instead of answering a questionnaire, you look at each card and decide how much it matters to you. Having to choose brings out priorities that are usually hard to put into words.",
    methodologyWhoTitle: "A good fit if you",
    methodologyWho: [
      "Are weighing a job or career change",
      "Are early in your career and unsure of your direction",
      "Coach or mentor others and need a tool to work through together",
      "Want to take a fresh look at your priorities",
    ],
  },

  instructions: {
    titleEn: "How to sort",
    titleVi: "Hướng dẫn phân loại",
    intro:
      "You'll sort 54 career values into five buckets based on how much each one matters to you.",
    alwaysRule: "Rule: Always Valued — max 8 cards",
    alwaysRuleBody:
      "\"Always Valued\" can hold at most 8 cards. These are the values that matter most to you.",
    tipLabel: "Tip:",
    tipBody:
      "On desktop, drag cards into columns. On mobile, tap a card to pick a bucket.",
    startSorting: "Start sorting",
  },

  sort: {
    titleEn: "Sort your 54 career values",
    titleVi: "Phân loại 54 giá trị nghề nghiệp",
    loading: "Loading…",
    dropHere: "Drop / tap cards here",
    ready: "Ready! Click Continue.",
    remaining: (n: number) => `${n} card${n === 1 ? "" : "s"} left to sort.`,
    needMore: (n: number) => `Need ${n} more in \"Always Valued\".`,
    tooMany: (n: number) => `${n} too many in \"Always Valued\" — remove some.`,
    toastIncomplete: "Sort all 54 cards with exactly 8 in Always Valued.",
    toastAlwaysFull: (limit: number) => `\"Always Valued\" holds at most ${limit} cards.`,
    assignSheetReturn: "Return to Unsorted",
  },

  rank: {
    titleEn: "Rank your top 8 from most to least important",
    titleVi: "Xếp hạng 8 giá trị quan trọng nhất (1 = quan trọng nhất)",
    tip: "Tip: Desktop — drag the handle on the left. Mobile — use ▲ ▼ buttons on the right.",
    moveUp: "Move up",
    moveDown: "Move down",
    dragReorder: "Drag to reorder",
  },

  choices: {
    titleEn: "Compare your choices",
    titleVi: "So sánh các lựa chọn",
    section1: "1. Your choices",
    section2: "2. Support matrix",
    section2Help:
      "For each value, rate how well the choice supports that value:",
    listHelp:
      "Add 2–5 career / life choices you want to compare (e.g., \"Stay at current company\", \"Move to startup\", \"Go freelance\").",
    newChoicePlaceholder: "New choice label…",
    countSuffix: "choices",
    minRequired: "(min 2)",
    rename: "Rename",
    remove: "Remove",
    minChoices: "At least 2 choices required.",
    matrixIncomplete: "Fill every cell of the matrix.",
    matrixAllFilled: "All filled!",
    emptyMatrix: "Add at least 2 choices above to start the matrix.",
    columnValue: "Value",
    seeResults: "See results",
    labelEmpty: "Label cannot be empty.",
    maxReached: "Maximum 5 choices.",
    cannotAdd: "Cannot add",
    toastIncomplete: "Add 2–5 choices and fill every cell before continuing.",
  },

  results: {
    titleEn: "Your results",
    titleVi: "Kết quả của bạn",
    top8Heading: "Your top 8 career values",
    comparisonHeading: "Comparison of choices",
    insightsHeading: "Insights",
    top3: "Top 3 — Core values",
    ranks48: "Ranks 4 – 8",
    backToChoices: "Back to choices",
    emptyInsights: "No insights yet — fill the matrix first.",
    colChoice: "Choice",
    colTotal: "Total",
    colSupport: "Support",
    colUnknown: "Unknown",
    colConflict: "Conflict",
    copy: "Copy as text",
    print: "Print",
    copied: "Copied results to clipboard",
    copyFailed: "Could not copy — try selecting and copying manually.",
    verdictLabel: "Best fit for your values",
    verdictTieLabel: "Tied for the lead",
    verdictTieBody:
      "These options have the same score and the same number of conflicts. Look closely at your top 3 values to tell them apart.",
    verdictHeading: "Verdict",
    scoreOf: (score: number, max: number) => `${score} / ${max} points`,
    supportN: (n: number) => `${n} supporting`,
    conflictN: (n: number) => `${n} conflict${n === 1 ? "" : "s"}`,
    unknownN: (n: number) => `${n} unknown`,
    unknownCaveat: (n: number) =>
      `${n} cell${n === 1 ? " is" : "s are"} still "Unknown" — the ranking may change as you learn more.`,
    detailHeading: "Comparison details",
  },

  reset: {
    button: "Reset all",
    title: "Reset all progress?",
    body:
      "All card sorting, your top 8 order, choices, and matrix will be permanently deleted from this browser. This cannot be undone.",
    confirm: "Yes, reset everything",
  },

  insights: {
    highestScore: (label: string, score: number) =>
      `\"${label}\" has the highest total score (${score}) — this is the choice most supported by your current core values.`,
    mostUnknown: (label: string, count: number) =>
      `\"${label}\" has the most \"Unknown\" cells (${count}) — you need more information before deciding.`,
    mostConflict: (label: string, count: number) =>
      `\"${label}\" has the most conflicts (${count}) — this choice may go against your core values.`,
  },

  clipboard: {
    header: "CAREER VALUES — RESULTS",
    topSection: "TOP 8 RANKED VALUES",
    comparisonSection: "COMPARISON TABLE",
    insightsSection: "INSIGHTS",
    cols: {
      choice: "Choice",
      total: "Total",
      support: "Support",
      unknown: "Unknown",
      conflict: "Conflict",
    },
  },

  sortBoard: {
    viewLabel: "View",
    focusView: "One at a time",
    boardView: "Board",
    progress: (done: number, total: number) => `${done} / ${total} cards`,
    prompt: "Where does this card belong?",
    undo: "Undo",
    skip: "Later",
    shortcutHint: "Keys 1–5 to choose a group · Z to undo",
  },

  home: {
    profileNav: "My profile",
    statusInProgress: (sorted: number, total: number) =>
      `In progress · ${sorted}/${total} cards`,
    statusCompleted: "Completed",
    resume: "Continue",
    viewResults: "View results",
    dataTitle: "Your data",
    dataBody:
      "Everything stays in this browser. Export a file to back it up or move to another device.",
    exportBtn: "Export backup file",
    importBtn: "Import from file",
    exported: "Backup file downloaded",
    nothingToExport: "There is no data to export yet.",
    importConfirmTitle: "Overwrite current data?",
    importConfirmBody: (n: number) =>
      `The file holds data for ${n} deck${n === 1 ? "" : "s"}. Your current progress for ${n === 1 ? "that deck" : "those decks"} in this browser will be replaced.`,
    importConfirm: "Import and overwrite",
    imported: "Data imported",
    importInvalid:
      "Invalid file — choose a backup file exported by this app.",
  },

  profile: {
    titleEn: "Your career profile",
    titleVi: "Hồ sơ nghề nghiệp của bạn",
    eyebrow: "All 4 decks together",
    intro:
      "Each deck looks at you from a different angle. Put them side by side to see the whole picture.",
    completed: (done: number, total: number) =>
      `${done} of ${total} decks completed`,
    valuesTitle: "Core values",
    valuesHint: "Your top 8, in priority order",
    skillsTitle: "Motivated skills",
    skillsHint: "You enjoy them and do them well",
    skillsDevelopmental: "Want to develop",
    skillsBurnout: "Burnout risk",
    interestsTitle: "Occupations to pursue",
    interestsHint: "The occupations you ranked highest",
    interestsExplore: "Worth exploring further",
    leisureTitle: "Priority activities",
    leisureHint: "The activities you ranked highest",
    leisureKeep: "Keep active",
    notStarted: "You haven't started this deck.",
    inProgress: "This deck is in progress.",
    start: "Start",
    resume: "Continue",
    viewDetail: "View details",
    more: (n: number) => `+${n} more`,
    none: "No cards",
    reflectTitle: "Questions to reflect on",
    reflect: [
      "How many of your top 3 values does your current work (or the option you're weighing) honour?",
      "Which occupation on your pursue list would use your motivated skills the most?",
      "Which burnout-risk skill takes up most of your time — can you do less of it?",
      "Which priority activity outside work is being neglected, and what could you do for it this week?",
    ],
    copy: "Copy profile",
    copied: "Profile copied",
    copyFailed: "Could not copy — try selecting and copying manually.",
    print: "Print",
    empty: "Complete at least one deck to start seeing your profile.",
    clipboardHeader: "CAREER PROFILE",
    linkFromResults: "View combined profile",
  },

  skills: {
    common: {
      deckName: "Motivated Skills",
      deckNameEn: "Motivated Skills",
    },
    intro: {
      title: "Motivated Skills",
      titleEn: "Motivated Skills",
      body: "A card deck that surfaces which skills genuinely motivate you — not just skills you have, but skills you both enjoy and are good at.",
      stepsTitle: "3 steps",
      step1Label: "Step 1 — Enjoyment",
      step1Body: "Sort 51 cards into 5 buckets by how much you enjoy each skill.",
      step2Label: "Step 2 — Proficiency",
      step2Body: "Rate every card on 3 proficiency levels.",
      step3Label: "Step 3 — 5 result groups",
      step3Body: "The app combines both axes into 5 Knowdell groups: Motivated, Developmental, Neutral, Burnout, Irrelevant.",
      cta: "Start",
    },
    enjoyment: {
      titleEn: "Sort skills by enjoyment",
      titleVi: "Phân loại theo mức độ yêu thích",
      subtitle: "Each bucket needs at least 3 cards.",
      buckets: {
        unsorted: "Unsorted",
        love: "Absolutely love it",
        "like-a-lot": "Really enjoy",
        like: "Like",
        dislike: "Don't enjoy",
        hate: "Strongly dislike",
      },
      minPerBucket: "At least 3",
      counterBelow: (n: number) => `${n} / 3+`,
      toastUnsorted: (n: number) => `${n} card${n === 1 ? "" : "s"} still unsorted.`,
      toastBucketUnderfilled: (name: string, need: number) =>
        `Bucket "${name}" needs ${need} more card${need === 1 ? "" : "s"} (min 3).`,
      continueLabel: "Continue",
      dropHere: "Drop / tap cards here",
      assignSheetReturn: "Return to Unsorted",
    },
    proficiency: {
      titleEn: "Rate your proficiency",
      titleVi: "Chấm mức độ thành thạo",
      subtitle: "Rate every one of the 51 cards on 3 proficiency levels.",
      levels: {
        expert: "Highly proficient",
        competent: "Proficient",
        learning: "Still learning",
      },
      counter: (done: number, total: number) => `${done} / ${total} rated`,
      toastIncomplete: (remaining: number) =>
        `${remaining} card${remaining === 1 ? "" : "s"} still need a proficiency rating.`,
      continueLabel: "See results",
      groupLabel: (bucketName: string, count: number) =>
        `${bucketName} (${count})`,
    },
    results: {
      titleEn: "Your Motivated Skills",
      titleVi: "Kết quả Motivated Skills",
      groups: {
        motivated: {
          name: "Motivated",
          nameEn: "Motivated",
          description:
            "Skilled AND enjoy it. Core zone — seek work that uses these most.",
        },
        developmental: {
          name: "Developmental",
          nameEn: "Developmental",
          description:
            "Enjoy but not yet skilled. Invest in learning — highest future potential.",
        },
        neutral: {
          name: "Neutral",
          nameEn: "Neutral",
          description:
            "Neutral feelings. Not a development priority, not something to avoid either.",
        },
        burnout: {
          name: "Burnout",
          nameEn: "Burnout",
          description:
            "Skilled but don't enjoy it. Warning sign — if the job leans here, burnout risk is real.",
        },
        irrelevant: {
          name: "Irrelevant",
          nameEn: "Irrelevant",
          description:
            "Don't enjoy and not skilled. Safe to deprioritize; don't make this the focus.",
        },
      },
      groupCount: (n: number) => `${n} card${n === 1 ? "" : "s"}`,
      copy: "Copy as text",
      print: "Print",
      copied: "Results copied to clipboard",
      copyFailed: "Could not copy — select and copy manually.",
      resetTitle: "Reset Motivated Skills progress?",
      resetBody:
        "All enjoyment sorting and proficiency ratings for Motivated Skills will be permanently deleted from this browser. Your Career Values progress is NOT affected.",
      resetConfirm: "Yes, reset Motivated Skills",
      resetButton: "Reset Motivated Skills",
    },
    clipboard: {
      header: "MOTIVATED SKILLS — RESULTS",
    },
  },

  interests: {
    common: {
      deckName: "Sở thích nghề nghiệp",
      deckNameEn: "Occupational Interests",
    },
    landing: {
      title: "Khám phá sở thích nghề nghiệp",
      titleEn: "Explore your occupational interests",
      body:
        "Sort 52 occupations by how much they interest you, rank your top picks, rate your exposure to each, and see which to pursue, explore, or skip.",
      stepsTitle: "You'll go through 4 steps",
      step1Label: "Sort",
      step1Body: "Split the 52 occupation cards across 5 interest levels.",
      step2Label: "Rank",
      step2Body: "Pick 3, 5, or 8 top interests and put them in order.",
      step3Label: "Exposure",
      step3Body: "Rate how much contact you've had with the top-interest cards.",
      step4Label: "Results",
      step4Body: "See four recommended groups and what to do next.",
      cta: "Get started",
      timeHint: "Takes about 15–20 minutes",
    },
    interestLevels: {
      unsorted: { label: "Unsorted", short: "Unsorted" },
      "very-high": { label: "Very High Interest", short: "Very High" },
      high: { label: "High Interest", short: "High" },
      medium: { label: "Medium Interest", short: "Medium" },
      low: { label: "Low Interest", short: "Low" },
      none: { label: "No Interest", short: "None" },
    },
    exposureLevels: {
      experienced: {
        label: "Direct experience",
        description: "You've done or practised this work yourself.",
      },
      explored: {
        label: "Some exploration",
        description: "You've read, asked, or observed — but not tried it.",
      },
      none: {
        label: "No exposure",
        description: "You don't yet have concrete information about this work.",
      },
    },
    groups: {
      "pursue-now": {
        label: "Pursue Now",
        description:
          "Your top picks — prioritise time and concrete action here.",
      },
      "explore-deep": {
        label: "Explore Deeply",
        description:
          "You're interested and have some exposure — dig deeper to decide.",
      },
      consider: {
        label: "Consider",
        description:
          "You're interested but haven't been exposed — try shadowing, interviewing, or reading before committing.",
      },
      skip: {
        label: "Skip",
        description: "Low interest — you can deprioritise these.",
      },
    },
    sort: {
      title: "Phân loại theo mức độ quan tâm",
      titleEn: "Sort by interest level",
      instruction:
        "Drag each occupation card into one of the 5 columns. On mobile, tap the card to pick.",
      unsortedLabel: "Unsorted",
      counter: (sorted: number, total: number) => `${sorted} / ${total}`,
      toastUnsorted: (n: number) => `${n} cards still unsorted.`,
      toastBucketUnderfilled: (bucket: string, need: number) =>
        `Bucket "${bucket}" needs ${need} more cards.`,
      hintReady: "All sorted — ready to rank.",
    },
    rank: {
      title: "Xếp hạng nghề quan tâm nhất",
      titleEn: "Rank your top interests",
      instruction:
        "Choose how many top picks you want to rank, then drag (or use arrows on mobile) to order them.",
      sizeSelectLabel: "Number of top picks",
      sizeOption: (n: number) => `Top ${n}`,
      sizeDisabledHint: (available: number) =>
        `You need at least ${available} cards in "Very High Interest" to pick this.`,
      sizeAutoAdjusted: (n: number) =>
        `Adjusted to Top ${n} because "Very High" doesn't have enough cards.`,
      topZoneLabel: (n: number) => `Your top ${n}`,
      restZoneLabel: "Other cards (Very High Interest)",
      incomplete: (need: number) => `Rank ${need} more card(s) into Top.`,
    },
    exposure: {
      title: "Mức độ tiếp xúc",
      titleEn: "Exposure level",
      instruction:
        "For each card in your 3 top-interest buckets, say how much exposure you've had.",
      counter: (done: number, total: number) => `${done} / ${total} rated`,
      sectionHeader: (bucketLabel: string, count: number) =>
        `${bucketLabel} (${count})`,
      toastIncomplete: (n: number) => `${n} cards still need an exposure rating.`,
    },
    results: {
      title: "Kết quả sở thích nghề nghiệp",
      titleEn: "Your occupational interests",
      subtitle:
        "Four recommended groups to help you decide what to pursue, explore, consider, or skip.",
      countBadge: (n: number) => `${n} cards`,
      emptyGroup: "No cards in this group.",
      actions: {
        copy: "Copy",
        copied: "Copied!",
        print: "Print / Save PDF",
        reset: "Start over",
        copyFailed: "Copy failed — please try manually",
      },
      exposureBadge: (label: string) => `• ${label}`,
      rankIndex: (n: number) => `#${n}`,
    },
    insights: {
      headline: (pursueN: number, exploreN: number) =>
        `You have ${pursueN} priority picks and ${exploreN} to explore deeply.`,
      tipExperiencedTop: (n: number) =>
        `You already have direct experience in ${n} top-interest picks — leverage your existing network.`,
      tipUntriedTop: (n: number) =>
        `${n} of your top interests are untried — consider shadowing for a day or interviewing someone in the field.`,
      tipBackupDeep: (n: number) =>
        `${n} "medium" options already have exposure — they might be solid backups.`,
    },
    reset: {
      title: "Start this deck over?",
      body: "This clears your interest sort, ranking, and exposure ratings for the Occupational Interests deck. The other two decks are untouched.",
      confirm: "Start over",
      cancel: "Cancel",
    },
    clipboard: {
      header: "OCCUPATIONAL INTERESTS / KHÁM PHÁ SỞ THÍCH NGHỀ NGHIỆP",
    },
  },
  leisure: {
    common: {
      deckName: "Hoạt động giải trí & nghỉ hưu",
      deckNameEn: "Leisure / Retirement Activities",
    },
    landing: {
      title: "Khám phá hoạt động giải trí của bạn",
      titleEn: "Explore your leisure activities",
      body: "Sort 48 activities by how often you do them and how much you want to do them, rank your top picks, rate how active you currently are, and see which to keep, develop, or release.",
      stepsTitle: "You'll go through 4 steps",
      step1Label: "Sort",
      step1Body: "Split the 48 activity cards across 5 frequency/desire levels.",
      step2Label: "Rank",
      step2Body: "Pick 3, 5, or 8 top activities and put them in order.",
      step3Label: "Frequency",
      step3Body: "Rate how actively you're currently doing the top-interest activities.",
      step4Label: "Results",
      step4Body: "See four recommended groups and what to do next.",
      cta: "Get started",
      timeHint: "Takes about 15–20 minutes",
    },
    activityLevels: {
      unsorted: { label: "Unsorted", short: "Unsorted" },
      "do-often": { label: "Do Often", short: "Do Often" },
      "want-more": { label: "Would Like to Do More", short: "Want More" },
      "used-to": { label: "Used to Do", short: "Used to Do" },
      "never-tried": { label: "Never Tried", short: "Never Tried" },
      "not-interested": { label: "Not Interested", short: "Not Interested" },
    },
    frequencyLevels: {
      active: {
        label: "Currently Active",
        description: "You regularly do this activity.",
      },
      occasional: {
        label: "Occasionally",
        description: "You do it sometimes, but not consistently.",
      },
      "not-active": {
        label: "Not Currently Active",
        description: "You're not currently doing this activity.",
      },
    },
    groups: {
      priority: {
        label: "Priority Activities",
        description: "Your top picks — invest time and energy here.",
      },
      "keep-active": {
        label: "Keep Active",
        description: "You're interested and doing it — keep it up or do more.",
      },
      develop: {
        label: "Develop",
        description: "You're interested but not doing it yet — a great opportunity to start.",
      },
      release: {
        label: "Release",
        description: "Not interested — you can drop these from consideration.",
      },
    },
    sort: {
      title: "Phân loại theo tần suất & mong muốn",
      titleEn: "Sort by frequency & desire",
      instruction: "Drag each activity card into one of the 5 columns. On mobile, tap the card to pick.",
      unsortedLabel: "Unsorted",
      counter: (sorted: number, total: number) => `${sorted} / ${total}`,
      toastUnsorted: (n: number) => `${n} cards still unsorted.`,
      toastBucketUnderfilled: (bucket: string, need: number) =>
        `Bucket "${bucket}" needs ${need} more cards.`,
      hintReady: "All sorted — ready to rank.",
    },
    rank: {
      title: "Xếp hạng hoạt động hay làm nhất",
      titleEn: "Rank your top leisure activities",
      instruction: "Choose how many top picks you want to rank, then drag (or use arrows on mobile) to order them.",
      sizeSelectLabel: "Number of top picks",
      sizeOption: (n: number) => `Top ${n}`,
      sizeDisabledHint: (available: number) =>
        `You need at least ${available} cards in "Do Often" to pick this.`,
      sizeAutoAdjusted: (n: number) =>
        `Adjusted to Top ${n} because "Do Often" doesn't have enough cards.`,
      topZoneLabel: (n: number) => `Your top ${n}`,
      restZoneLabel: "Other cards (Do Often)",
      incomplete: (need: number) => `Rank ${need} more card(s) into Top.`,
    },
    frequency: {
      title: "Mức độ thực hiện hiện tại",
      titleEn: "Current frequency",
      instruction: "For each card in your 3 top-activity buckets, rate how actively you're currently doing it.",
      counter: (done: number, total: number) => `${done} / ${total} rated`,
      sectionHeader: (bucketLabel: string, count: number) =>
        `${bucketLabel} (${count})`,
      toastIncomplete: (n: number) => `${n} cards still need a frequency rating.`,
    },
    results: {
      title: "Kết quả hoạt động giải trí",
      titleEn: "Your leisure activities",
      subtitle: "Four recommended groups to help you decide what to keep, develop, or release.",
      countBadge: (n: number) => `${n} cards`,
      emptyGroup: "No cards in this group.",
      actions: {
        copy: "Copy",
        copied: "Copied!",
        print: "Print / Save PDF",
        reset: "Start over",
        copyFailed: "Copy failed — please try manually",
      },
      frequencyBadge: (label: string) => `• ${label}`,
      rankIndex: (n: number) => `#${n}`,
    },
    insights: {
      headline: (priorityCount: number, keepActiveCount: number) =>
        `You have ${priorityCount} priority activities and ${keepActiveCount} to keep active.`,
      tipActiveTop: (n: number) =>
        `You're actively doing ${n} of your top picks — keep that momentum going.`,
      tipUntriedHighInterest: (n: number) =>
        `${n} activities you want to do more are not currently active — try scheduling one this month.`,
    },
    reset: {
      title: "Start this deck over?",
      body: "This clears your activity sort, ranking, and frequency ratings for the Leisure Activities deck. The other decks are untouched.",
      confirm: "Start over",
      cancel: "Cancel",
    },
    clipboard: {
      header: "LEISURE & RETIREMENT ACTIVITIES / HOẠT ĐỘNG GIẢI TRÍ & NGHỈ HƯU",
    },
  },
};
