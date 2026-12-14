import type { BucketId, SupportValue } from "@/types";

export const vi = {
  common: {
    start: "Bắt đầu",
    continue: "Tiếp tục",
    back: "Quay lại",
    cancel: "Hủy",
    loading: "Đang tải…",
    add: "Thêm",
    skipIntro: "Bỏ qua giới thiệu",
    home: "Trang chủ",
    private: "Riêng tư — chạy hoàn toàn trong trình duyệt",
    privacyFooter:
      "Dữ liệu của bạn chỉ lưu trong trình duyệt này (localStorage).",
  },

  languageToggle: {
    label: "Ngôn ngữ",
    en: "EN",
    vi: "VI",
  },

  progress: (step: number, total: number) => `Bước ${step} / ${total}`,

  buckets: {
    unsorted: "Chưa phân loại",
    always: "Luôn coi trọng",
    often: "Thường coi trọng",
    sometimes: "Đôi khi coi trọng",
    seldom: "Hiếm khi coi trọng",
    never: "Không coi trọng",
  } as Record<BucketId, string>,

  bucketShort: {
    always: "Luôn",
    often: "Thường",
    sometimes: "Đôi khi",
    seldom: "Hiếm khi",
    never: "Không",
  },

  support: {
    "3": "Hỗ trợ mạnh",
    "2": "Hỗ trợ vừa",
    "1": "Chưa rõ / cần thêm thông tin",
    "-1": "Xung đột",
    unknown: "Không rõ",
  } as Record<string, string>,

  landing: {
    navStart: "Bắt đầu",
    heroEyebrow: "Knowdell Card Sorts · Tự khai vấn nghề nghiệp",
    heroTitleAccent: "Hiểu bản thân",
    heroTitleRest: "trước khi chọn hướng đi cho mình",
    heroDesc:
      "Bốn bộ thẻ giúp bạn gọi tên điều mình coi trọng, kỹ năng mình thích dùng và lĩnh vực cuốn hút mình, để mỗi quyết định về công việc và cuộc sống có cơ sở hơn.",
    ctaTry: "Chọn bộ thẻ",
    ctaLearn: "Phương pháp này là gì?",
    heroTrust: ["Miễn phí", "Không cần đăng nhập", "Dữ liệu chỉ lưu trên máy bạn"],

    decksEyebrow: "Bốn bộ thẻ",
    decksTitle: "Bắt đầu từ điều bạn đang băn khoăn",
    decksSubtitle:
      "Mỗi bộ trả lời một câu hỏi riêng và mất khoảng 15–25 phút. Làm bộ nào trước cũng được, tiến trình được lưu tự động.",
    cardCount: (n: number) => `${n} thẻ`,
    comingSoon: "Sắp ra mắt",
    tryNow: "Bắt đầu",

    howEyebrow: "Cách làm",
    howItWorksTitle: "Ba bước, theo nhịp của bạn",
    howItWorksSubtitle:
      "Không có đáp án đúng hay sai. Bạn có thể dừng giữa chừng và quay lại sau.",
    howItWorksSteps: [
      {
        title: "Phân loại từng thẻ",
        body: "Mỗi lần một thẻ. Bạn xếp nó vào một mức, từ rất quan trọng đến không quan tâm, theo cảm nhận đầu tiên.",
      },
      {
        title: "Chọn ra điều cốt lõi",
        body: "Với những thẻ đứng đầu, bạn xếp hạng hoặc đánh giá thêm một chiều nữa để thấy đâu là ưu tiên thật sự.",
      },
      {
        title: "Đọc kết quả",
        body: "Bạn nhận một bản tóm tắt để in hoặc lưu lại, và có thể ghép cả bốn bộ thành một hồ sơ chung.",
      },
    ],

    methodologyEyebrow: "Phương pháp",
    methodologyTitle: "Buộc phải chọn thì mới thấy mình ưu tiên gì",
    methodologyBody:
      "Knowdell Card Sort do Richard Knowdell, chuyên gia tư vấn nghề nghiệp với hơn 40 năm kinh nghiệm, phát triển. Thay vì trả lời bảng hỏi, bạn xem từng thẻ và quyết định nó quan trọng với mình đến đâu. Chính việc phải chọn làm lộ ra những ưu tiên mà bình thường khó gọi thành tên.",
    methodologyWhoTitle: "Phù hợp nếu bạn",
    methodologyWho: [
      "Đang cân nhắc chuyển việc hoặc đổi nghề",
      "Mới đi làm và chưa rõ hướng đi",
      "Là coach hoặc mentor cần công cụ làm việc cùng người được khai vấn",
      "Muốn nhìn lại các ưu tiên của mình",
    ],
  },

  instructions: {
    titleEn: "How to sort",
    titleVi: "Hướng dẫn phân loại",
    intro:
      "Bạn sẽ phân loại 54 thẻ giá trị nghề nghiệp vào 5 nhóm tùy theo mức độ quan trọng.",
    alwaysRule: "Quy tắc: Luôn coi trọng — tối đa 8 thẻ",
    alwaysRuleBody:
      "\"Luôn coi trọng\" chỉ được chứa tối đa 8 thẻ. Đây là những giá trị quan trọng nhất với bạn.",
    tipLabel: "Mẹo:",
    tipBody:
      "Trên desktop, bạn có thể kéo thẻ vào các cột. Trên điện thoại, nhấn vào thẻ để chọn nhóm.",
    startSorting: "Bắt đầu phân loại",
  },

  sort: {
    titleEn: "Sort your 54 career values",
    titleVi: "Phân loại 54 giá trị nghề nghiệp",
    loading: "Đang tải…",
    dropHere: "Thả / nhấn thẻ vào đây",
    ready: "Sẵn sàng! Nhấn Tiếp tục.",
    remaining: (n: number) => `Còn ${n} thẻ chưa phân loại.`,
    needMore: (n: number) => `Cần thêm ${n} thẻ vào \"Luôn coi trọng\".`,
    tooMany: (n: number) => `Quá ${n} thẻ trong \"Luôn coi trọng\" — bỏ bớt.`,
    toastIncomplete: "Cần phân loại hết 54 thẻ và có đúng 8 thẻ trong Luôn coi trọng.",
    toastAlwaysFull: (limit: number) => `\"Luôn coi trọng\" chỉ được tối đa ${limit} thẻ.`,
    assignSheetReturn: "Trả về Chưa phân loại",
  },

  rank: {
    titleEn: "Rank your top 8 from most to least important",
    titleVi: "Xếp hạng 8 giá trị quan trọng nhất (1 = quan trọng nhất)",
    tip: "Mẹo: Desktop — kéo tay cầm bên trái. Mobile — dùng nút ▲ ▼ bên phải.",
    moveUp: "Di chuyển lên",
    moveDown: "Di chuyển xuống",
    dragReorder: "Kéo để sắp xếp lại",
  },

  choices: {
    titleEn: "Compare your choices",
    titleVi: "So sánh các lựa chọn",
    section1: "1. Lựa chọn của bạn",
    section2: "2. Ma trận hỗ trợ",
    section2Help:
      "Với mỗi giá trị, đánh giá lựa chọn đó hỗ trợ giá trị đến mức nào:",
    listHelp:
      "Thêm 2–5 lựa chọn nghề nghiệp / cuộc sống bạn muốn so sánh (ví dụ: \"Ở lại công ty hiện tại\", \"Chuyển sang startup\", \"Làm freelance\").",
    newChoicePlaceholder: "Tên lựa chọn mới…",
    countSuffix: "lựa chọn",
    minRequired: "(cần tối thiểu 2)",
    rename: "Đổi tên",
    remove: "Xóa",
    minChoices: "Cần tối thiểu 2 lựa chọn.",
    matrixIncomplete: "Điền đầy đủ các ô của ma trận.",
    matrixAllFilled: "Đã điền đủ!",
    emptyMatrix: "Thêm ít nhất 2 lựa chọn ở trên để bắt đầu điền ma trận.",
    columnValue: "Giá trị",
    seeResults: "Xem kết quả",
    labelEmpty: "Nhãn không được để trống.",
    maxReached: "Tối đa 5 lựa chọn.",
    cannotAdd: "Không thể thêm",
    toastIncomplete: "Hãy thêm 2–5 lựa chọn và điền đủ các ô trước khi tiếp tục.",
  },

  results: {
    titleEn: "Your results",
    titleVi: "Kết quả của bạn",
    top8Heading: "8 giá trị nghề nghiệp hàng đầu của bạn",
    comparisonHeading: "So sánh các lựa chọn",
    insightsHeading: "Insight",
    top3: "Top 3 — Giá trị cốt lõi",
    ranks48: "Hạng 4 – 8",
    backToChoices: "Quay lại lựa chọn",
    emptyInsights: "Chưa có insight nào — hãy điền ma trận trước.",
    colChoice: "Lựa chọn",
    colTotal: "Tổng",
    colSupport: "Hỗ trợ",
    colUnknown: "Không rõ",
    colConflict: "Xung đột",
    copy: "Sao chép văn bản",
    print: "In",
    copied: "Đã sao chép kết quả",
    copyFailed: "Không sao chép được — thử chọn và sao chép thủ công.",
    verdictLabel: "Phù hợp nhất với giá trị của bạn",
    verdictTieLabel: "Đồng hạng dẫn đầu",
    verdictTieBody:
      "Các lựa chọn này ngang điểm và ngang số xung đột. Hãy nhìn kỹ 3 giá trị đứng đầu của bạn để phân định.",
    verdictHeading: "Kết luận",
    scoreOf: (score: number, max: number) => `${score} / ${max} điểm`,
    supportN: (n: number) => `${n} hỗ trợ`,
    conflictN: (n: number) => `${n} xung đột`,
    unknownN: (n: number) => `${n} không rõ`,
    unknownCaveat: (n: number) =>
      `Còn ${n} ô "Không rõ" — thứ hạng có thể đổi khi bạn biết thêm.`,
    detailHeading: "Chi tiết so sánh",
  },

  reset: {
    button: "Reset tất cả",
    title: "Xóa toàn bộ tiến trình?",
    body:
      "Toàn bộ phân loại thẻ, thứ tự top 8, lựa chọn và ma trận sẽ bị xóa vĩnh viễn khỏi trình duyệt này. Không thể khôi phục.",
    confirm: "Có, xóa tất cả",
  },

  insights: {
    highestScore: (label: string, score: number) =>
      `\"${label}\" có tổng điểm cao nhất (${score}) — đây là lựa chọn được các giá trị cốt lõi hiện tại của bạn ủng hộ mạnh nhất.`,
    mostUnknown: (label: string, count: number) =>
      `\"${label}\" có nhiều ô \"Không rõ\" nhất (${count}) — bạn cần tìm hiểu thêm thông tin trước khi quyết định.`,
    mostConflict: (label: string, count: number) =>
      `\"${label}\" có nhiều xung đột nhất (${count}) — lựa chọn này có thể đi ngược lại các giá trị cốt lõi của bạn.`,
  },

  clipboard: {
    header: "BỘ THẺ GIÁ TRỊ NGHỀ NGHIỆP — KẾT QUẢ",
    topSection: "8 GIÁ TRỊ HÀNG ĐẦU",
    comparisonSection: "BẢNG SO SÁNH",
    insightsSection: "INSIGHT",
    cols: {
      choice: "Lựa chọn",
      total: "Tổng",
      support: "Hỗ trợ",
      unknown: "Không rõ",
      conflict: "Xung đột",
    },
  },

  sortBoard: {
    viewLabel: "Chế độ xem",
    focusView: "Từng thẻ",
    boardView: "Bảng",
    progress: (done: number, total: number) => `${done} / ${total} thẻ`,
    prompt: "Thẻ này thuộc nhóm nào?",
    undo: "Hoàn tác",
    skip: "Để sau",
    shortcutHint: "Phím 1–5 để chọn nhóm · Z để hoàn tác",
  },

  home: {
    profileNav: "Hồ sơ của tôi",
    statusInProgress: (sorted: number, total: number) =>
      `Đang làm · ${sorted}/${total} thẻ`,
    statusCompleted: "Đã hoàn thành",
    resume: "Tiếp tục",
    viewResults: "Xem kết quả",
    dataTitle: "Dữ liệu của bạn",
    dataBody:
      "Mọi thứ chỉ nằm trong trình duyệt này. Xuất file để sao lưu hoặc chuyển sang thiết bị khác.",
    exportBtn: "Xuất file sao lưu",
    importBtn: "Nhập từ file",
    exported: "Đã tải file sao lưu",
    nothingToExport: "Chưa có dữ liệu để xuất.",
    importConfirmTitle: "Ghi đè dữ liệu hiện tại?",
    importConfirmBody: (n: number) =>
      `File chứa dữ liệu của ${n} bộ thẻ. Tiến trình hiện tại của các bộ thẻ đó trên trình duyệt này sẽ bị thay thế.`,
    importConfirm: "Nhập và ghi đè",
    imported: "Đã nhập dữ liệu",
    importInvalid:
      "File không hợp lệ — hãy chọn file sao lưu do ứng dụng này xuất ra.",
  },

  profile: {
    titleEn: "Your career profile",
    titleVi: "Hồ sơ nghề nghiệp của bạn",
    eyebrow: "Tổng hợp 4 bộ thẻ",
    intro:
      "Bốn bộ thẻ nhìn bạn từ bốn góc. Đặt chúng cạnh nhau để thấy bức tranh chung.",
    completed: (done: number, total: number) =>
      `Đã hoàn thành ${done}/${total} bộ thẻ`,
    valuesTitle: "Giá trị cốt lõi",
    valuesHint: "8 giá trị hàng đầu, theo thứ tự ưu tiên",
    skillsTitle: "Kỹ năng tạo động lực",
    skillsHint: "Thích dùng và làm tốt",
    skillsDevelopmental: "Muốn phát triển",
    skillsBurnout: "Dễ kiệt sức",
    interestsTitle: "Nghề muốn theo đuổi",
    interestsHint: "Các nghề bạn xếp hạng cao nhất",
    interestsExplore: "Nên tìm hiểu sâu",
    leisureTitle: "Hoạt động ưu tiên",
    leisureHint: "Các hoạt động bạn xếp hạng cao nhất",
    leisureKeep: "Nên duy trì",
    notStarted: "Chưa làm bộ thẻ này.",
    inProgress: "Bộ thẻ này đang làm dở.",
    start: "Bắt đầu",
    resume: "Tiếp tục",
    viewDetail: "Xem chi tiết",
    more: (n: number) => `+${n} nữa`,
    none: "Không có thẻ nào",
    reflectTitle: "Câu hỏi để suy ngẫm",
    reflect: [
      "Công việc hiện tại (hoặc lựa chọn bạn đang cân nhắc) tôn trọng được bao nhiêu trong 3 giá trị đứng đầu?",
      "Nghề nào trong danh sách theo đuổi cho bạn dùng nhiều kỹ năng tạo động lực nhất?",
      "Kỹ năng nào ở nhóm dễ kiệt sức đang chiếm nhiều thời gian của bạn — có thể giảm bớt không?",
      "Hoạt động ưu tiên nào ngoài công việc đang bị bỏ quên, và tuần này bạn có thể làm gì cho nó?",
    ],
    copy: "Sao chép hồ sơ",
    copied: "Đã sao chép hồ sơ",
    copyFailed: "Không sao chép được — thử chọn và sao chép thủ công.",
    print: "In",
    empty: "Hoàn thành ít nhất một bộ thẻ để bắt đầu thấy hồ sơ của bạn.",
    clipboardHeader: "HỒ SƠ NGHỀ NGHIỆP",
    linkFromResults: "Xem hồ sơ tổng hợp",
  },

  skills: {
    common: {
      deckName: "Kỹ năng tạo động lực",
      deckNameEn: "Motivated Skills",
    },
    intro: {
      title: "Kỹ năng tạo động lực",
      titleEn: "Motivated Skills",
      body: "Bộ thẻ giúp bạn nhận ra kỹ năng nào thực sự tạo động lực — không chỉ kỹ năng bạn có, mà là kỹ năng bạn vừa thành thạo vừa yêu thích.",
      stepsTitle: "Quy trình 3 bước",
      step1Label: "Bước 1 — Mức độ yêu thích",
      step1Body: "Phân loại 51 thẻ vào 5 nhóm theo mức độ bạn yêu thích mỗi kỹ năng.",
      step2Label: "Bước 2 — Mức độ thành thạo",
      step2Body: "Chấm 3 cấp độ thành thạo cho từng thẻ.",
      step3Label: "Bước 3 — 5 nhóm kết quả",
      step3Body: "App kết hợp 2 trục thành 5 nhóm Knowdell: Động lực, Cần phát triển, Trung tính, Kiệt sức, Không liên quan.",
      cta: "Bắt đầu",
    },
    enjoyment: {
      titleEn: "Sort skills by enjoyment",
      titleVi: "Phân loại theo mức độ yêu thích",
      subtitle: "Mỗi nhóm cần tối thiểu 3 thẻ.",
      buckets: {
        unsorted: "Chưa phân loại",
        love: "Cực kỳ yêu thích",
        "like-a-lot": "Rất thích",
        like: "Thích",
        dislike: "Không thích",
        hate: "Hoàn toàn không thích",
      },
      minPerBucket: "Tối thiểu 3 thẻ",
      counterBelow: (n: number) => `${n} / 3+`,
      toastUnsorted: (n: number) => `Còn ${n} thẻ chưa phân loại.`,
      toastBucketUnderfilled: (name: string, need: number) =>
        `Nhóm "${name}" cần thêm ${need} thẻ (tối thiểu 3).`,
      continueLabel: "Tiếp tục",
      dropHere: "Thả / nhấn thẻ vào đây",
      assignSheetReturn: "Trả về Chưa phân loại",
    },
    proficiency: {
      titleEn: "Rate your proficiency",
      titleVi: "Chấm mức độ thành thạo",
      subtitle: "Chấm 3 cấp độ thành thạo cho cả 51 thẻ.",
      levels: {
        expert: "Rất thành thạo",
        competent: "Thành thạo",
        learning: "Chưa thành thạo",
      },
      counter: (done: number, total: number) => `${done} / ${total} đã chấm`,
      toastIncomplete: (remaining: number) =>
        `Còn ${remaining} thẻ chưa chấm thành thạo.`,
      continueLabel: "Xem kết quả",
      groupLabel: (bucketName: string, count: number) =>
        `${bucketName} (${count})`,
    },
    results: {
      titleEn: "Your Motivated Skills",
      titleVi: "Kết quả Motivated Skills",
      groups: {
        motivated: {
          name: "Động lực",
          nameEn: "Motivated",
          description:
            "Thành thạo + yêu thích. Đây là vùng cốt lõi — hãy tìm công việc dùng nhiều nhất những kỹ năng này.",
        },
        developmental: {
          name: "Cần phát triển",
          nameEn: "Developmental",
          description:
            "Yêu thích nhưng chưa thành thạo. Đầu tư học thêm — tiềm năng cao nhất cho tương lai.",
        },
        neutral: {
          name: "Trung tính",
          nameEn: "Neutral",
          description:
            "Cảm xúc trung lập. Không phải ưu tiên phát triển, cũng không cần tránh.",
        },
        burnout: {
          name: "Kiệt sức",
          nameEn: "Burnout",
          description:
            "Thành thạo nhưng không thích. Dấu hiệu cảnh báo — nếu công việc tập trung vào đây, bạn dễ cháy sức.",
        },
        irrelevant: {
          name: "Không liên quan",
          nameEn: "Irrelevant",
          description:
            "Không thích và cũng chưa thành thạo. Có thể bỏ qua, không nên đặt làm trọng tâm.",
        },
      },
      groupCount: (n: number) => `${n} thẻ`,
      copy: "Sao chép văn bản",
      print: "In",
      copied: "Đã sao chép kết quả",
      copyFailed: "Không sao chép được — thử chọn và sao chép thủ công.",
      resetTitle: "Xóa toàn bộ tiến trình Motivated Skills?",
      resetBody:
        "Toàn bộ phân loại và điểm thành thạo của bộ Motivated Skills sẽ bị xóa vĩnh viễn khỏi trình duyệt này. Bộ Career Values không bị ảnh hưởng.",
      resetConfirm: "Có, xóa Motivated Skills",
      resetButton: "Reset Motivated Skills",
    },
    clipboard: {
      header: "BỘ THẺ MOTIVATED SKILLS — KẾT QUẢ",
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
        "Sắp xếp 52 nghề nghiệp theo mức độ quan tâm, xếp hạng top lựa chọn, đánh giá mức độ tiếp xúc, và nhận gợi ý xem nên theo đuổi, khám phá hay bỏ qua điều gì.",
      stepsTitle: "Bạn sẽ đi qua 4 bước",
      step1Label: "Phân loại",
      step1Body: "Chia 52 thẻ nghề nghiệp vào 5 mức độ quan tâm.",
      step2Label: "Xếp hạng",
      step2Body: "Chọn 3, 5 hoặc 8 nghề quan tâm nhất và xếp thứ tự.",
      step3Label: "Tiếp xúc",
      step3Body: "Đánh giá mức độ bạn đã tiếp xúc với nhóm nghề quan tâm.",
      step4Label: "Kết quả",
      step4Body: "Xem 4 nhóm gợi ý và bước tiếp theo cho bạn.",
      cta: "Bắt đầu",
      timeHint: "Thời lượng: ~15–20 phút",
    },
    interestLevels: {
      unsorted: { label: "Chưa phân loại", short: "Chưa phân loại" },
      "very-high": { label: "Rất quan tâm", short: "Rất quan tâm" },
      high: { label: "Quan tâm", short: "Quan tâm" },
      medium: { label: "Tạm ổn", short: "Tạm ổn" },
      low: { label: "Ít quan tâm", short: "Ít quan tâm" },
      none: { label: "Không quan tâm", short: "Không" },
    },
    exposureLevels: {
      experienced: {
        label: "Có trải nghiệm trực tiếp",
        description: "Bạn đã từng làm hoặc thực hành công việc này.",
      },
      explored: {
        label: "Có tìm hiểu",
        description: "Bạn đã đọc, hỏi hoặc quan sát, nhưng chưa tự trải nghiệm.",
      },
      none: {
        label: "Chưa tiếp xúc",
        description: "Bạn chưa có thông tin cụ thể về công việc này.",
      },
    },
    groups: {
      "pursue-now": {
        label: "Theo đuổi ngay",
        description:
          "Những lựa chọn hàng đầu của bạn — ưu tiên hành động và đầu tư thời gian.",
      },
      "explore-deep": {
        label: "Khám phá sâu",
        description:
          "Bạn quan tâm và đã có chút tiếp xúc — hãy đi sâu hơn để quyết định.",
      },
      consider: {
        label: "Cân nhắc",
        description:
          "Bạn quan tâm nhưng chưa tiếp xúc — thử shadow, phỏng vấn người trong nghề hoặc đọc kỹ trước khi cam kết.",
      },
      skip: {
        label: "Bỏ qua",
        description: "Ít quan tâm — có thể loại khỏi danh sách cân nhắc.",
      },
    },
    sort: {
      title: "Phân loại theo mức độ quan tâm",
      titleEn: "Sort by interest level",
      instruction:
        "Kéo mỗi thẻ nghề nghiệp vào một trong 5 cột. Trên di động, nhấn vào thẻ để chọn.",
      unsortedLabel: "Chưa phân loại",
      counter: (sorted: number, total: number) => `${sorted} / ${total}`,
      toastUnsorted: (n: number) => `Còn ${n} thẻ chưa phân loại.`,
      toastBucketUnderfilled: (bucket: string, need: number) =>
        `Cột "${bucket}" cần thêm ${need} thẻ nữa.`,
      hintReady: "Đã xong — sẵn sàng sang bước xếp hạng.",
    },
    rank: {
      title: "Xếp hạng nghề quan tâm nhất",
      titleEn: "Rank your top interests",
      instruction:
        "Chọn số lượng top bạn muốn xếp hạng, sau đó kéo thả (hoặc dùng mũi tên trên di động) để sắp xếp.",
      sizeSelectLabel: "Số lượng top",
      sizeOption: (n: number) => `Top ${n}`,
      sizeDisabledHint: (available: number) =>
        `Cần có ít nhất ${available} thẻ ở "Rất quan tâm" để chọn số này.`,
      sizeAutoAdjusted: (n: number) =>
        `Đã điều chỉnh về Top ${n} vì nhóm "Rất quan tâm" không đủ thẻ.`,
      topZoneLabel: (n: number) => `Top ${n} của bạn`,
      restZoneLabel: "Các thẻ còn lại (Rất quan tâm)",
      incomplete: (need: number) => `Cần xếp thêm ${need} thẻ vào Top.`,
    },
    exposure: {
      title: "Mức độ tiếp xúc",
      titleEn: "Exposure level",
      instruction:
        "Với từng nghề trong 3 nhóm quan tâm hàng đầu, cho biết bạn đã tiếp xúc đến đâu.",
      counter: (done: number, total: number) => `${done} / ${total} thẻ đã đánh`,
      sectionHeader: (bucketLabel: string, count: number) =>
        `${bucketLabel} (${count})`,
      toastIncomplete: (n: number) => `Còn ${n} thẻ chưa đánh giá tiếp xúc.`,
    },
    results: {
      title: "Kết quả sở thích nghề nghiệp",
      titleEn: "Your occupational interests",
      subtitle:
        "Bốn nhóm gợi ý giúp bạn quyết định theo đuổi, khám phá sâu, cân nhắc hay bỏ qua.",
      countBadge: (n: number) => `${n} thẻ`,
      emptyGroup: "Không có thẻ trong nhóm này.",
      actions: {
        copy: "Sao chép",
        copied: "Đã sao chép!",
        print: "In / Lưu PDF",
        reset: "Làm lại",
        copyFailed: "Sao chép thất bại — thử thủ công",
      },
      exposureBadge: (label: string) => `• ${label}`,
      rankIndex: (n: number) => `#${n}`,
    },
    insights: {
      headline: (pursueN: number, exploreN: number) =>
        `Bạn có ${pursueN} nghề ưu tiên và ${exploreN} nghề nên khám phá sâu.`,
      tipExperiencedTop: (n: number) =>
        `Bạn đã có trải nghiệm ở ${n} nghề top — hãy tận dụng mạng lưới sẵn có.`,
      tipUntriedTop: (n: number) =>
        `Có ${n} nghề top bạn chưa từng tiếp xúc — thử shadow 1 ngày hoặc phỏng vấn người trong nghề.`,
      tipBackupDeep: (n: number) =>
        `${n} lựa chọn "tạm ổn" đã được bạn tìm hiểu — có thể là phương án dự phòng tốt.`,
    },
    reset: {
      title: "Làm lại bộ thẻ này?",
      body: "Thao tác này sẽ xoá phân loại, xếp hạng và đánh giá tiếp xúc của bộ Sở thích nghề nghiệp. Hai bộ thẻ còn lại không bị ảnh hưởng.",
      confirm: "Làm lại",
      cancel: "Huỷ",
    },
    clipboard: {
      header: "KHÁM PHÁ SỞ THÍCH NGHỀ NGHIỆP / OCCUPATIONAL INTERESTS",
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
      body: "Sắp xếp 48 hoạt động theo tần suất và mong muốn, xếp hạng top lựa chọn, đánh giá mức độ thực hiện hiện tại, và nhận gợi ý hoạt động nên duy trì, phát triển hay buông bỏ.",
      stepsTitle: "Bạn sẽ đi qua 4 bước",
      step1Label: "Phân loại",
      step1Body: "Chia 48 thẻ vào 5 nhóm theo tần suất và mong muốn.",
      step2Label: "Xếp hạng",
      step2Body: "Chọn 3, 5 hoặc 8 hoạt động hay làm nhất và xếp thứ tự.",
      step3Label: "Tần suất",
      step3Body: "Đánh giá mức độ bạn đang thực hiện các hoạt động quan tâm.",
      step4Label: "Kết quả",
      step4Body: "Xem 4 nhóm gợi ý và bước tiếp theo cho bạn.",
      cta: "Bắt đầu",
      timeHint: "Thời lượng: ~15–20 phút",
    },
    activityLevels: {
      unsorted: { label: "Chưa phân loại", short: "Chưa phân loại" },
      "do-often": { label: "Hay làm", short: "Hay làm" },
      "want-more": { label: "Muốn làm thêm", short: "Muốn thêm" },
      "used-to": { label: "Từng làm", short: "Từng làm" },
      "never-tried": { label: "Chưa thử", short: "Chưa thử" },
      "not-interested": { label: "Không quan tâm", short: "Không" },
    },
    frequencyLevels: {
      active: {
        label: "Đang thực hiện",
        description: "Bạn thường xuyên làm hoạt động này.",
      },
      occasional: {
        label: "Thỉnh thoảng",
        description: "Bạn thỉnh thoảng làm, nhưng không đều.",
      },
      "not-active": {
        label: "Chưa thực hiện",
        description: "Bạn hiện không thực hiện hoạt động này.",
      },
    },
    groups: {
      priority: {
        label: "Hoạt động ưu tiên",
        description: "Những lựa chọn hàng đầu — dành thời gian và năng lượng cho nhóm này.",
      },
      "keep-active": {
        label: "Duy trì",
        description: "Bạn quan tâm và đang thực hiện — tiếp tục duy trì hoặc tăng tần suất.",
      },
      develop: {
        label: "Phát triển",
        description: "Bạn quan tâm nhưng chưa hoặc ít thực hiện — đây là cơ hội để khởi động.",
      },
      release: {
        label: "Buông bỏ",
        description: "Không quan tâm — có thể loại khỏi danh sách cân nhắc.",
      },
    },
    sort: {
      title: "Phân loại theo tần suất & mong muốn",
      titleEn: "Sort by frequency & desire",
      instruction: "Kéo mỗi thẻ vào một trong 5 cột. Trên di động, nhấn vào thẻ để chọn.",
      unsortedLabel: "Chưa phân loại",
      counter: (sorted: number, total: number) => `${sorted} / ${total}`,
      toastUnsorted: (n: number) => `Còn ${n} thẻ chưa phân loại.`,
      toastBucketUnderfilled: (bucket: string, need: number) =>
        `Cột "${bucket}" cần thêm ${need} thẻ nữa.`,
      hintReady: "Đã xong — sẵn sàng sang bước xếp hạng.",
    },
    rank: {
      title: "Xếp hạng hoạt động hay làm nhất",
      titleEn: "Rank your top leisure activities",
      instruction: "Chọn số lượng top bạn muốn xếp hạng, sau đó kéo thả (hoặc dùng mũi tên trên di động) để sắp xếp.",
      sizeSelectLabel: "Số lượng top",
      sizeOption: (n: number) => `Top ${n}`,
      sizeDisabledHint: (available: number) =>
        `Cần có ít nhất ${available} thẻ ở "Hay làm" để chọn số này.`,
      sizeAutoAdjusted: (n: number) =>
        `Đã điều chỉnh về Top ${n} vì nhóm "Hay làm" không đủ thẻ.`,
      topZoneLabel: (n: number) => `Top ${n} của bạn`,
      restZoneLabel: `Các thẻ còn lại (Hay làm)`,
      incomplete: (need: number) => `Cần xếp thêm ${need} hoạt động vào Top.`,
    },
    frequency: {
      title: "Mức độ thực hiện hiện tại",
      titleEn: "Current frequency",
      instruction: "Với từng hoạt động trong 3 nhóm quan tâm hàng đầu, cho biết bạn đang thực hiện ở mức nào.",
      counter: (done: number, total: number) => `${done} / ${total} thẻ đã đánh`,
      sectionHeader: (bucketLabel: string, count: number) =>
        `${bucketLabel} (${count})`,
      toastIncomplete: (n: number) => `Còn ${n} thẻ chưa đánh giá tần suất.`,
    },
    results: {
      title: "Kết quả hoạt động giải trí",
      titleEn: "Your leisure activities",
      subtitle: "Bốn nhóm gợi ý giúp bạn quyết định nên duy trì, phát triển hay buông bỏ.",
      countBadge: (n: number) => `${n} thẻ`,
      emptyGroup: "Không có thẻ trong nhóm này.",
      actions: {
        copy: "Sao chép",
        copied: "Đã sao chép!",
        print: "In / Lưu PDF",
        reset: "Làm lại",
        copyFailed: "Sao chép thất bại — thử thủ công",
      },
      frequencyBadge: (label: string) => `• ${label}`,
      rankIndex: (n: number) => `#${n}`,
    },
    insights: {
      headline: (priorityCount: number, keepActiveCount: number) =>
        `Bạn có ${priorityCount} hoạt động ưu tiên và ${keepActiveCount} hoạt động nên duy trì.`,
      tipActiveTop: (n: number) =>
        `Bạn đang tích cực thực hiện ${n} hoạt động yêu thích — hãy tận dụng đà này.`,
      tipUntriedHighInterest: (n: number) =>
        `Có ${n} hoạt động bạn muốn làm thêm nhưng chưa thực hiện — thử lên kế hoạch cho 1 hoạt động ngay tháng này.`,
    },
    reset: {
      title: "Làm lại bộ thẻ này?",
      body: "Thao tác này sẽ xoá phân loại, xếp hạng và đánh giá tần suất của bộ Hoạt động giải trí. Các bộ thẻ còn lại không bị ảnh hưởng.",
      confirm: "Làm lại",
      cancel: "Huỷ",
    },
    clipboard: {
      header: "HOẠT ĐỘNG GIẢI TRÍ & NGHỈ HƯU / LEISURE & RETIREMENT ACTIVITIES",
    },
  },
};

export type Dict = typeof vi;
