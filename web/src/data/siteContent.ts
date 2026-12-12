export type Lang = "en" | "fa";
export type Pillar = "seo" | "dev";

export interface NavCta {
  label: string;
  href: string;
}

export interface ProductShot {
  src: string;
  alt: string;
  caption: string;
  detail: string;
}

export interface ProductSection {
  eyebrow: string;
  heading: string;
  body: string;
}

export interface ProductMetric {
  value: string;
  label: string;
}

export interface ExternalLink {
  label: string;
  href: string;
}

export interface ProductDownload {
  os: string;
  title: string;
  meta: string;
  href: string;
  buttonLabel?: string;
}

export interface ProjectItem {
  slug: "serptect" | "arzhiva" | "rata-note" | "babri-khan";
  name: string;
  brandSubtitle: string;
  logo: {
    src: string;
    alt: string;
  };
  pillar: Pillar;
  pillarHref: string;
  backPillarLabel: string;
  path: string;
  altPath: string;
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroLead: string;
  oneLiner: string;
  statusLabel: string;
  statusTone: "dev" | "os" | "rel" | "beta";
  sourceLabel: string;
  sourceTone: "os" | "priv" | "beta";
  stack: string[];
  visualKind: "browser" | "vault" | "phones" | "banner";
  browserLabel?: string;
  heroBanner?: {
    src: string;
    alt: string;
  };
  cardPreview?: {
    src: string;
    alt: string;
    contain?: boolean;
  };
  metrics: ProductMetric[];
  galleryNote: string;
  desktopScreenshots?: ProductShot[];
  screenshots: ProductShot[];
  downloads?: ProductDownload[];
  sections: ProductSection[];
  licensingNote: string;
  externalLinks: ExternalLink[];
}

export interface SpecCard {
  tag: string;
  title: string;
  href: string;
  summary: string;
  tags: string[];
}

export interface PillarPageData {
  pillar: Pillar;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  portraitAlt: string;
  primaryCta: NavCta;
  secondaryCta: NavCta;
  productsHeading: string;
  productsSub: string;
  specializationsHeading: string;
  specializationsSub: string;
  specializations: SpecCard[];
  noteEyebrow: string;
  noteTitle: string;
  noteBody: string;
  bottomCta: NavCta;
  otherPillarCta: NavCta;
}

export interface SpecializationPageData {
  key:
    | "technical-audit"
    | "website-architecture"
    | "automation"
    | "flutter-cross-platform"
    | "architecture-backend-ai";
  pillar: Pillar;
  metaTitle: string;
  metaDescription: string;
  path: string;
  altPath: string;
  parentHref: string;
  parentLabel: string;
  crumb: string;
  eyebrow: string;
  h1: string;
  lead: string;
  primaryCta: NavCta;
  secondaryCta: NavCta;
  blocks: Array<{
    eyebrow: string;
    heading: string;
    body: string;
    tags?: string[];
  }>;
  relatedEyebrow: string;
  relatedTitle: string;
  relatedBody: string;
  relatedPrimary: NavCta;
  backLabel: string;
}

export interface CaseStudyEntry {
  eyebrow: string;
  title: string;
  summary: string;
  findings: string[];
  linkLabel: string;
  linkHref: string;
  pillar: Pillar;
}

export interface ArticleSlot {
  pillar: Pillar;
  eyebrow: string;
  title: string;
  summary: string;
  status: string;
  href: string;
  linkLabel: string;
}

export const SOCIAL_PROFILES = {
  github: "https://github.com/erfanhita",
  linkedin: "https://www.linkedin.com/in/erfan-hita/",
  telegram: "https://t.me/Erfan_Hita",
  telegramHandle: "@Erfan_Hita",
  email: "erfan.hita@gmail.com",
} as const;

export const PERSON_JSONLD_EN = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Erfan Hita",
  alternateName: "عرفان هیتا",
  url: "https://erfanhita.com/",
  jobTitle: "Technical SEO Specialist & Software Engineer",
  knowsAbout: [
    "Technical SEO",
    "Website Architecture",
    "Python SEO Automation",
    "Kotlin Multiplatform",
    "Jetpack Compose",
    "Flutter",
  ],
  sameAs: [
    SOCIAL_PROFILES.github,
    SOCIAL_PROFILES.linkedin,
    SOCIAL_PROFILES.telegram,
  ],
};

export const PERSON_JSONLD_FA = {
  ...PERSON_JSONLD_EN,
  url: "https://erfanhita.com/fa/",
  inLanguage: "fa",
};

export const HOME_COPY = {
  en: {
    metaTitle: "Erfan Hita — Technical SEO Specialist & Software Engineer",
    metaDescription:
      "Official bilingual portfolio of Erfan Hita: technical SEO architecture, SerpTect automation, Kotlin Multiplatform, native Android, and Flutter engineering.",
    ledgerHeading: "Systems & Shipped Products",
    ledgerSub: "Product Showcases · Honest Release & Source Status",
  },
  fa: {
    metaTitle: "عرفان هیتا — متخصص سئو تکنیکال و برنامه‌نویس نرم‌افزار",
    metaDescription:
      "وب‌سایت رسمی عرفان هیتا؛ معماری سئو تکنیکال، سیستم خودکارسازی سرپتکت و توسعه نرم‌افزارهای کاتلین و فلاتر.",
    ledgerHeading: "سیستم‌ها و محصولات منتشرشده",
    ledgerSub: "صفحات اختصاصی هر محصول · وضعیت شفاف انتشار و سورس",
  },
} as const;

export const PROJECTS: Record<Lang, ProjectItem[]> = {
  en: [
    {
      slug: "serptect",
      name: "SerpTect",
      brandSubtitle: "SEO Automation Workspace",
      logo: {
        src: "/images/projects/serptect-logo.svg",
        alt: "SerpTect official emblem",
      },
      pillar: "seo",
      pillarHref: "/seo/",
      backPillarLabel: "Back to SEO Architecture",
      path: "/projects/serptect/",
      altPath: "/fa/projects/serptect/",
      metaTitle: "SerpTect — Python SEO Automation & 21-Field Engine — Erfan Hita",
      metaDescription:
        "SerpTect by Erfan Hita: 226 Python modules, bilingual EN/FA FastAPI Web UI, multi-engine crawl audits, 21-field mapping, and 316 passing pytest checks.",
      heroTitle: "SerpTect — SEO Automation & Architecture Engine",
      heroLead:
        "I got tired of debugging cannibalization across scattered spreadsheets. So I built SerpTect: a Python engine and local FastAPI workspace that keeps site crawls, 21-field keyword trees, and URL redirect maps in one place.",
      oneLiner:
        "Python technical SEO engine & 95-route FastAPI workspace for audits, 21-field architecture, and migrations.",
      statusLabel: "In Development",
      statusTone: "dev",
      sourceLabel: "Apache 2.0",
      sourceTone: "os",
      stack: ["Python 3.12", "FastAPI (95 Routes)", "SQLite", "Playwright", "pytest (316 Tests)", "MCP"],
      visualKind: "browser",
      browserLabel: "localhost:8000/?lang=en — SerpTect Web UI (EN)",
      cardPreview: {
        src: "/images/projects/serptect-en-architecture.webp",
        alt: "SerpTect English FastAPI Web UI displaying 21-field page architecture and keyword matrix",
      },
      metrics: [
        { value: "226", label: "Python Modules" },
        { value: "95", label: "FastAPI Web Routes" },
        { value: "316", label: "Automated Tests" },
        { value: "EN / FA", label: "Bilingual Web UI" },
      ],
      galleryNote: "Live 2x Retina captures from the bilingual English Web UI running on sample erfanhita.com data",
      screenshots: [
        {
          src: "/images/projects/serptect-en-architecture.webp",
          alt: "SerpTect English architecture workspace displaying parent-child tree and cannibalization checks",
          caption: "Page Architecture & Cannibalization Matrix (EN)",
          detail:
            "Every URL gets one owner keyword, a defined parent node, a migration status, and explicit SERP evidence before production starts.",
        },
        {
          src: "/images/projects/serptect-en-overview.webp",
          alt: "SerpTect English project overview dashboard tracking crawl checks and metrics",
          caption: "Project Overview & Tenant Isolation (EN)",
          detail:
            "Tenant isolation separates client data, crawl snapshots, and migration queues inside strict local SQLite stores.",
        },
      ],
      sections: [
        {
          eyebrow: "Architecture Engine",
          heading: "Why 21 fields beat a flat keyword list",
          body: "Most keyword tools dump a CSV of queries and volumes, leaving you to guess which page owns what. SerpTect forces every URL through a 21-field tree covering parent/child depth, existing equity, canonical rules, and real SERP evidence. If two pages compete for the same search intent, the validation script catches it before a line of HTML ships.",
        },
        {
          eyebrow: "Technical Auditing",
          heading: "View-Source vs Rendered DOM & Redirect Chains",
          body: "Modern JS sites often look fine in Chrome while serving broken headers or missing links in raw HTML. SerpTect compares static responses against Playwright-rendered DOM states, flags multi-hop redirect chains, checks Schema/GEO readiness, and logs exact field diffs per crawl.",
        },
        {
          eyebrow: "Public Code Boundary",
          heading: "Open Engine, Clean Tenant Separation",
          body: "The public GitHub release contains the 226 sanitized Python modules, bilingual EN/FA FastAPI dashboard, and 316-test suite without exposing private client databases or proprietary agency workflows.",
        },
      ],
      licensingNote:
        "SerpTect is open-source software licensed under Apache 2.0 on GitHub. The public release includes all 226 engine modules, the bilingual EN/FA FastAPI Web UI, and tests—with private client tenants strictly excluded.",
      externalLinks: [
        { label: "Inspect SerpTect on GitHub (Apache 2.0) ↗", href: "https://github.com/erfanhita/serptect" },
      ],
    },
    {
      slug: "arzhiva",
      name: "ARZHIVA",
      brandSubtitle: "Kotlin Multiplatform Vault",
      logo: {
        src: "/images/projects/arzhiva-icon.png",
        alt: "ARZHIVA official icon",
      },
      pillar: "dev",
      pillarHref: "/developer/",
      backPillarLabel: "Back to Software Engineering",
      path: "/projects/arzhiva/",
      altPath: "/fa/projects/arzhiva/",
      metaTitle: "ARZHIVA — Encrypted Telegram Cloud Vault (KMP) — Erfan Hita",
      metaDescription:
        "Open-source Kotlin Multiplatform & Compose encrypted Telegram cloud file manager with AES-256-GCM across Android, Windows, Linux, and macOS.",
      heroTitle: "ARZHIVA — Kotlin Multiplatform Encrypted Vault",
      heroLead:
        "An open-source Kotlin Multiplatform application that splits, encrypts, and indexes your files locally before storing chunks inside private Telegram channels via TDLib, running natively on Android, Windows, Linux, and macOS.",
      oneLiner:
        "Open-source KMP + Compose Multiplatform encrypted storage manager backed by TDLib and local Room indexing.",
      statusLabel: "Open Source",
      statusTone: "os",
      sourceLabel: "Apache 2.0",
      sourceTone: "os",
      stack: ["Kotlin Multiplatform", "Compose Multiplatform", "TDLib", "AES-256-GCM", "Room DB", "WebDAV"],
      visualKind: "vault",
      cardPreview: {
        src: "/images/projects/arzhiva-desktop-vault.webp",
        alt: "ARZHIVA Desktop vault file explorer and file inspector UI",
      },
      metrics: [
        { value: "839", label: "Kotlin Source Files" },
        { value: "100", label: "Unit Tests (4 Suites)" },
        { value: "4 ADRs", label: "Architecture Decisions" },
        { value: "4 OS", label: "Android, Win, Linux, macOS" },
      ],
      galleryNote: "Inside-the-app Compose Multiplatform Desktop windows & Android screens from ARZHIVA v1.0.0",
      desktopScreenshots: [
        {
          src: "/images/projects/arzhiva-desktop-vault.webp",
          alt: "ARZHIVA Desktop MyData workspace showing multi-part encrypted vault grid and file inspector panel",
          caption: "Desktop Vault & File Inspector (1280x800)",
          detail: "Manage folders, inspect encrypted 3x512M chunks, download, rename, or preview files directly from desktop.",
        },
        {
          src: "/images/projects/arzhiva-desktop-webdav.webp",
          alt: "ARZHIVA Desktop Storage Channels view showing active private vaults, insights, and local WebDAV bridge",
          caption: "Storage Channels & Local WebDAV Bridge",
          detail: "Inspect verified SHA-256 hashes and mount your active encrypted vault locally via tokenized 127.0.0.1:8551 WebDAV.",
        },
        {
          src: "/images/projects/arzhiva-desktop-files.webp",
          alt: "ARZHIVA Desktop full-width MyData file grid filtered by Photos, Videos, Documents, Audio, and Archives",
          caption: "Full-Width Vault Browser",
          detail: "Responsive desktop layout with category filters, offline badges, and instant local Room index search.",
        },
      ],
      screenshots: [
        {
          src: "/images/projects/arzhiva-mobile-vault.webp",
          alt: "ARZHIVA mobile file vault displaying encrypted folders, documents, and quick add controls",
          caption: "Android In-Vault Browser",
          detail: "Identical shared Compose Multiplatform grid experience tuned cleanly for one-handed mobile browsing.",
        },
        {
          src: "/images/projects/arzhiva-ui-1.webp",
          alt: "ARZHIVA welcome onboarding screen showing private Telegram channel storage overview",
          caption: "Direct Personal Cloud Setup",
          detail: "Zero middleware servers—files chunk and encrypt locally before entering your own Telegram channel.",
        },
        {
          src: "/images/projects/arzhiva-ui-3.webp",
          alt: "ARZHIVA cross-device pairing dialog supporting QR scan, local Wi-Fi, and ARZ1 pairing token",
          caption: "Cross-Device Phone & PC Pairing",
          detail: "Pair desktop and Android clients via QR scan, local Wi-Fi, or ARZ1 pairing tokens.",
        },
      ],
      downloads: [
        {
          os: "Windows x64",
          title: "Windows Installer (.msi)",
          meta: "v1.0.0 · Bundled JVM + VLC media support · Win 10/11",
          href: "https://github.com/erfanhita/arzhiva/releases/download/v1.0.0/Arzhiva-1.0.0.msi",
          buttonLabel: "Download Windows .msi ↓",
        },
        {
          os: "Linux AppImage",
          title: "Portable Linux (.AppImage)",
          meta: "v1.0.0 · x86_64 universal portable binary for any distro",
          href: "https://github.com/erfanhita/arzhiva/releases/download/v1.0.0/Arzhiva-1.0.0-x86_64.AppImage",
          buttonLabel: "Download .AppImage ↓",
        },
        {
          os: "Ubuntu / Debian",
          title: "Debian Package (.deb)",
          meta: "v1.0.0 · amd64 native installer with desktop entry",
          href: "https://github.com/erfanhita/arzhiva/releases/download/v1.0.0/arzhiva_1.0.0_amd64.deb",
          buttonLabel: "Download .deb ↓",
        },
        {
          os: "Android",
          title: "Android APK (Signed Release)",
          meta: "v1.0.0 · Universal APK (arm64 + x86_64) · Android 8+",
          href: "https://github.com/erfanhita/arzhiva/releases/download/v1.0.0/Arzhiva-1.0.0-universal-release.apk",
          buttonLabel: "Download Android .apk ↓",
        },
      ],
      sections: [
        {
          eyebrow: "Shared Core",
          heading: "One Kotlin codebase across Mobile and Desktop",
          body: "Instead of rewriting crypto and indexing logic per operating system, ARZHIVA keeps chunking, key derivation, TDLib transport coordination, and local Room database queries inside shared Kotlin Multiplatform source sets. Platform targets thin out to native file pickers and desktop WebDAV mounting.",
        },
        {
          eyebrow: "Privacy Model",
          heading: "Client-Side AES-256-GCM Before Upload",
          body: "Plaintext bytes and original filenames never leave the device unencrypted. Every chunk gets authenticated encryption on your machine before TDLib transfers it to your private Telegram channel, so storage providers only see opaque blocks.",
        },
        {
          eyebrow: "Documentation & Tests",
          heading: "Four Architecture Decision Records & Automated Verification",
          body: "Core tradeoffs around chunk boundaries, concurrency, and local cache eviction live inside four written ADRs in the repository, backed by 100 passing unit tests across the shared and desktop/Android Gradle targets.",
        },
      ],
      licensingNote:
        "ARZHIVA is open-source software licensed under Apache 2.0. You can audit the full 839-file Kotlin tree, architecture decision records, and test suites directly on GitHub.",
      externalLinks: [
        { label: "Browse ARZHIVA on GitHub (Apache 2.0) ↗", href: "https://github.com/erfanhita/arzhiva" },
      ],
    },
    {
      slug: "rata-note",
      name: "RATA Note",
      brandSubtitle: "Bilingual Notes & Daily Focus",
      logo: {
        src: "/images/projects/rata-logo.png",
        alt: "RATA Note official icon",
      },
      pillar: "dev",
      pillarHref: "/developer/",
      backPillarLabel: "Back to Software Engineering",
      path: "/projects/rata-note/",
      altPath: "/fa/projects/rata-note/",
      metaTitle: "RATA Note — Bilingual EN/FA Flutter Notes & Focus — Erfan Hita",
      metaDescription:
        "RATA Note v1.5.0+10 built with Flutter, BLoC, and Hive: bilingual EN/FA notes, Jalali/Gregorian planner, PDF export, and Pomodoro focus timer.",
      heroTitle: "RATA Note — Bilingual Notes & Daily Focus",
      heroLead:
        "A fast, offline-first Flutter workspace built for bilingual readers who switch between English and Persian all day—pairing an automatic Jalali/Gregorian planner with rich notes, checklists, PDF export, and a Pomodoro timer.",
      oneLiner:
        "Published Flutter app (v1.5.0+10) combining offline Hive storage, rich Quill editing, Jalali/Gregorian dates, and Pomodoro.",
      statusLabel: "Released",
      statusTone: "rel",
      sourceLabel: "Closed Source",
      sourceTone: "priv",
      stack: ["Flutter v1.5.0+10", "BLoC", "Hive", "Flutter Quill", "PDF Export", "Auto EN / FA"],
      visualKind: "phones",
      cardPreview: {
        src: "/images/projects/rata-live-1.webp",
        alt: "RATA Note English home workspace displaying quick note summary and daily overview",
      },
      metrics: [
        { value: "v1.5.0", label: "Store Release (+10)" },
        { value: "EN / FA", label: "Bilingual + Dual Calendar" },
        { value: "Hive", label: "Offline Local Storage" },
        { value: "PDF", label: "Document Export" },
      ],
      galleryNote: "Live 2x Retina English UI screens captured directly from RATA Note",
      screenshots: [
        {
          src: "/images/projects/rata-live-1.webp",
          alt: "RATA Note English home screen with quick overview and action controls",
          caption: "Home & Daily Workspace (EN)",
          detail: "Warm editorial color system, instant search, and zero-network launch backed by Hive boxes.",
        },
        {
          src: "/images/projects/rata-live-editor.webp",
          alt: "RATA Note rich text editor mode with formatting toolbar in English",
          caption: "Distraction-Free Quill Editor (EN)",
          detail: "Structured headings, checklists, highlights, and single-tap PDF generation on device.",
        },
        {
          src: "/images/projects/rata-live-pomodoro.webp",
          alt: "RATA Note English 25:00 Pomodoro focus timer with Ambient Study & Calm Piano audio controls",
          caption: "Focus & Pomodoro Mode (EN)",
          detail: "Integrated 25:00 focus, short/long break intervals, and ambient audio linked cleanly to your active targets.",
        },
      ],
      sections: [
        {
          eyebrow: "State & Speed",
          heading: "Clean BLoC Architecture Over Local Hive Storage",
          body: "RATA Note opens immediately with zero mandatory sign-up or cloud latency. Notes, daily tasks, and focus logs persist locally via Hive adapters, driven by predictable BLoC state transitions so filtering 500+ notes stays fluid on mid-range phones.",
        },
        {
          eyebrow: "Bilingual Ergonomics",
          heading: "Built-In Gregorian & Jalali Precision",
          body: "Most productivity apps bolt on RTL as an afterthought, breaking mixed English code snippets inside Persian notes. RATA handles directional alignment cleanly per paragraph and adapts its calendar logic between Jalali and Gregorian views automatically.",
        },
      ],
      licensingNote:
        "RATA Note is a commercial closed-source mobile application published on Cafe Bazaar and Myket. Source code remains private to protect in-app product infrastructure; install the live release below.",
      externalLinks: [
        { label: "Get on Cafe Bazaar ↗", href: "https://cafebazaar.ir/app/ir.hita.rata" },
        { label: "Get on Myket ↗", href: "https://myket.ir/app/ir.hita.rata" },
      ],
    },
    {
      slug: "babri-khan",
      name: "Babri Khan",
      brandSubtitle: "Native Android Party Game",
      logo: {
        src: "/images/projects/babrikhan-logo.png",
        alt: "Babri Khan official game emblem",
      },
      pillar: "dev",
      pillarHref: "/developer/",
      backPillarLabel: "Back to Software Engineering",
      path: "/projects/babri-khan/",
      altPath: "/fa/projects/babri-khan/",
      metaTitle: "Babri Khan — Persian Word Guessing Party Game — Erfan Hita",
      metaDescription:
        "Babri Khan v1.2.0: native Kotlin + Jetpack Compose Android Persian party game with gyroscope tilt detection, AudioTrack SFX, and store builds.",
      heroTitle: "Babri Khan — Native Android Party Game",
      heroLead:
        "A high-energy Persian group word-guessing game built purely with Kotlin and Jetpack Compose. Players hold the phone to their forehead while gyroscope sensors and real-time AudioTrack sound cues turn every pass or guess into instant table feedback.",
      oneLiner:
        "Published native Kotlin + Jetpack Compose party game (v1.2.0) with gyroscope controls and low-latency AudioTrack SFX.",
      statusLabel: "Released",
      statusTone: "rel",
      sourceLabel: "Closed Source",
      sourceTone: "priv",
      stack: ["Kotlin", "Jetpack Compose v1.2.0", "Gyroscope Sensors", "AudioTrack", "Multi-Flavor Builds"],
      visualKind: "banner",
      heroBanner: {
        src: "/images/projects/babrikhan-hero-banner.webp",
        alt: "Babri Khan illustrated market banner showing players guessing Persian words on forehead",
      },
      cardPreview: {
        src: "/images/projects/babrikhan-hero-banner.webp",
        alt: "Babri Khan Persian party game market showcase banner",
      },
      metrics: [
        { value: "v1.2.0", label: "Production Version" },
        { value: "Compose", label: "100% Declarative UI" },
        { value: "IMU", label: "Gyroscope Tilt Controls" },
        { value: "2 Stores", label: "Bazaar & Myket" },
      ],
      galleryNote: "Official Cafe Bazaar & Myket showcase screenshots from Babri Khan v1.2.0",
      screenshots: [
        {
          src: "/images/projects/babrikhan-categories.webp",
          alt: "Babri Khan categories screen displaying Persian movies, food, folklore, and curated decks",
          caption: "Themed Category Decks",
          detail: "Over 70 curated topic packs across cinema, idioms, local culture, and fast group rounds.",
        },
        {
          src: "/images/projects/babrikhan-forehead.webp",
          alt: "Babri Khan forehead word-guessing mode ready for friends' clues",
          caption: "Forehead Guess Mode",
          detail: "High-contrast prompt typography designed so players across the room read hints effortlessly.",
        },
        {
          src: "/images/projects/babrikhan-gameplay-new.webp",
          alt: "Babri Khan active landscape round showing pass/correct tilt actions",
          caption: "Instant Gyroscope Tilt Play",
          detail: "Zero-lag accelerometer/gyroscope pitch detection paired with real-time AudioTrack cues.",
        },
        {
          src: "/images/projects/babrikhan-custom.webp",
          alt: "Babri Khan custom round settings for time limits, difficulty, and deck filtering",
          caption: "Custom Rules & Filters",
          detail: "Choose round duration, card difficulties, and custom category mixes before starting.",
        },
        {
          src: "/images/projects/babrikhan-results.webp",
          alt: "Babri Khan post-round results scoreboard showing guessed and passed words",
          caption: "Round Summary & Scoreboard",
          detail: "Complete word-by-word breakdown after every round so everyone tracks team scores.",
        },
      ],
      sections: [
        {
          eyebrow: "Hardware & Sound",
          heading: "Zero-Lag Sensor Input & Direct AudioTrack Buffers",
          body: "MediaPlayer instances lag when triggered rapidly during frantic rounds. Babri Khan synthesizes and feeds PCM buffers through Android's low-latency AudioTrack alongside calibrated accelerometer/gyroscope thresholds so tilt scoring feels immediate.",
        },
        {
          eyebrow: "Distribution Engineering",
          heading: "Dedicated Gradle Product Flavors per Store",
          body: "Separate Bazaar, Myket, and Dev flavors handle store-specific billing SDKs, deep links, and update APIs cleanly from a single Kotlin module graph without cluttering gameplay code.",
        },
      ],
      licensingNote:
        "Babri Khan is a closed-source commercial Android game available on Cafe Bazaar and Myket. The source repository stays private; download the signed store build below.",
      externalLinks: [
        { label: "Get on Cafe Bazaar ↗", href: "https://cafebazaar.ir/app/com.babrikhan.app.bazaar" },
        { label: "Get on Myket ↗", href: "https://myket.ir/app/com.babrikhan.app.myket" },
      ],
    },
  ],
  fa: [
    {
      slug: "serptect",
      name: "سرپتکت (SerpTect)",
      brandSubtitle: "میز کار اتوماسیون سئو",
      logo: {
        src: "/images/projects/serptect-logo.svg",
        alt: "لوگوی سرپتکت",
      },
      pillar: "seo",
      pillarHref: "/fa/seo/",
      backPillarLabel: "بازگشت به بخش سئو",
      path: "/fa/projects/serptect/",
      altPath: "/projects/serptect/",
      metaTitle: "سرپتکت (SerpTect) | اتوماسیون و ابزار سئو پایتونی — عرفان هیتا",
      metaDescription:
        "آشنایی با سرپتکت ساخته عرفان هیتا: ۲۲۶ ماژول پایتون، پنل وب دوزبانه FastAPI، ممیزی رندر و کرال، نقشه ۲۱ ستونی صفحات و ۳۱۶ تست خودکار.",
      heroTitle: "سرپتکت (SerpTect) — موتور معماری و اتوماسیون سئو",
      heroLead:
        "برای پایان دادن به جدول‌های پراکنده و تداخل کلمات کلیدی، سرپتکت را نوشتم. این سیستم یک هسته پایتونی با پنل محلی FastAPI است که کرال سایت، درخت ۲۱ ستونی صفحات و نقشه ریدایرکت را یکجا مدیریت می‌کند.",
      oneLiner:
        "سیستم پایتونی خودکارسازی سئو و پنل ۹۵ مسیره FastAPI برای ممیزی فنی، معماری ۲۱ ستونی و مهاجرت دامنه.",
      statusLabel: "در حال توسعه",
      statusTone: "dev",
      sourceLabel: "لایسنس Apache 2.0",
      sourceTone: "os",
      stack: ["Python 3.12", "FastAPI (۹۵ مسیر)", "SQLite", "Playwright", "pytest (۳۱۶ تست)", "MCP"],
      visualKind: "browser",
      browserLabel: "localhost:8000/?lang=fa — پنل وب دوزبانه SerpTect",
      cardPreview: {
        src: "/images/projects/serptect-fa-architecture.webp",
        alt: "نمای فارسی پنل وب سرپتکت برای مدیریت معماری ۲۱ ستونی صفحات و بررسی تداخل کلمات",
      },
      metrics: [
        { value: "۲۲۶", label: "ماژول پایتون" },
        { value: "۹۵", label: "مسیر API و وب" },
        { value: "۳۱۶", label: "تست خودکار" },
        { value: "FA / EN", label: "پنل وب دوزبانه" },
      ],
      galleryNote: "اسکرین‌شات‌های واقعی ۲ برابر رتینا از نسخه فارسی پنل FastAPI سرپتکت روی ساختار erfanhita.com",
      screenshots: [
        {
          src: "/images/projects/serptect-fa-architecture.webp",
          alt: "نمای فارسی جدول معماری صفحات و کلمات کلیدی در پنل سرپتکت",
          caption: "ماتریس معماری ۲۱ ستونی و کنترل کنیبالیزیشن (فارسی)",
          detail:
            "هر آدرس پیش از تولید کد یا محتوا، کلمه کلیدی اصلی، صفحه والد، وضعیت انتقال و مستندات SERP مشخص دارد.",
        },
        {
          src: "/images/projects/serptect-fa-overview.webp",
          alt: "داشبورد فارسی نمای کلی پروژه و مدیریت تننت‌ها در سرپتکت",
          caption: "نمای کلی پروژه و تفکیک تننت‌ها (فارسی)",
          detail:
            "جداسازی دقیق پروژه‌ها و دیتابیس‌های SQLite باعث می‌شود اطلاعات فنی هیچ سایتی با دیگری قاطی نشود.",
        },
      ],
      sections: [
        {
          eyebrow: "موتور معماری",
          heading: "چرا یک فایل کلمات کلیدی جای ساختار درختی را نمی‌گیرد",
          body: "ابزارهای معمول فقط یک لیست خام از حجم جستجو خروجی می‌دهند و تصمیم‌گیری درباره ساخت یا ادغام صفحه را رها می‌کنند. در سرپتکت، هر URL از فیلتر ۲۱ ستونی شامل عمق والد و فرزند، اعتبار لینک‌های قبلی و شواهد واقعی صفحه نتایج گوگل عبور می‌کند تا تداخل موضوعی قبل از اجرا حذف شود.",
        },
        {
          eyebrow: "ممیزی فنی",
          heading: "مقایسه سورس خام با خروجی رندرشده و زنجیره ریدایرکت",
          body: "بسیاری از سایت‌های جاوااسکریپتی در ظاهر مرورگر سالم به نظر می‌رسند اما در HTML اولیه تگ‌های کنونیکال یا لینک‌های مهم را ندارند. سرپتکت پاسخ خام سرور را با خروجی Playwright مقایسه می‌کند، ریدایرکت‌های چندمرحله‌ای را می‌یابد و وضعیت Schema و GEO را می‌سنجد.",
        },
        {
          eyebrow: "مرزبندی انتشار عمومی",
          heading: "انتشار کد موتور اصلی بدون داده‌های شخصی",
          body: "نسخه عمومی گیت‌هاب شامل ۲۲۶ ماژول پایتونی، رابط کاربری وب و مجموعه تست‌ها است و تمام کلیدها، دیتابیس مشتریان و اسکیل‌های خصوصی از آن جدا مانده‌اند.",
        },
      ],
      licensingNote:
        "سرپتکت به‌صورت منبع‌باز و تحت مجوز Apache 2.0 روی گیت‌هاب منتشر شده است. تمام ۲۲۶ ماژول پایتونی، رابط وب دوزبانه فارسی و انگلیسی و تست‌ها در دسترس هستند و داده‌های شخصی پروژه‌ها کاملاً جدا نگه‌داشته می‌شوند.",
      externalLinks: [
        { label: "مشاهده سرپتکت در گیت‌هاب (Apache 2.0) ↗", href: "https://github.com/erfanhita/serptect" },
      ],
    },
    {
      slug: "arzhiva",
      name: "آرژیوا (ARZHIVA)",
      brandSubtitle: "فضای ابری رمزنگاری‌شده چندسکویی",
      logo: {
        src: "/images/projects/arzhiva-icon.png",
        alt: "لوگوی آرژیوا",
      },
      pillar: "dev",
      pillarHref: "/fa/developer/",
      backPillarLabel: "بازگشت به بخش برنامه‌نویسی",
      path: "/fa/projects/arzhiva/",
      altPath: "/projects/arzhiva/",
      metaTitle: "فضای ابری تلگرام و مدیریت فایل با آرژیوا (ARZHIVA) — عرفان هیتا",
      metaDescription:
        "آرژیوا اثر عرفان هیتا: نرم‌افزار منبع‌باز Kotlin Multiplatform برای رمزنگاری سمت کلاینت و نگهداری فایل‌ها در کانال شخصی تلگرام روی اندروید و دسکتاپ.",
      heroTitle: "آرژیوا — مخزن رمزنگاری‌شده چندسکویی",
      heroLead:
        "یک نرم‌افزار منبع‌باز با Kotlin Multiplatform که فایل‌ها را روی دستگاه شما تکه‌تکه و رمزنگاری می‌کند و از طریق TDLib در کانال شخصی تلگرام نگه می‌دارد؛ با یک هسته مشترک برای اندروید، ویندوز، لینوکس و مک.",
      oneLiner:
        "مدیر فایل رمزنگاری‌شده و منبع‌باز با KMP و Compose Multiplatform، مبتنی بر TDLib و دیتابیس Room.",
      statusLabel: "منبع‌باز",
      statusTone: "os",
      sourceLabel: "لایسنس Apache 2.0",
      sourceTone: "os",
      stack: ["Kotlin Multiplatform", "Compose Multiplatform", "TDLib", "AES-256-GCM", "Room DB", "WebDAV"],
      visualKind: "vault",
      cardPreview: {
        src: "/images/projects/arzhiva-desktop-vault.webp",
        alt: "نمای محیط دسکتاپ مدیر فایل و رمزنگاری آرژیوا",
      },
      metrics: [
        { value: "۸۳۹", label: "فایل کد کاتلین" },
        { value: "۱۰۰", label: "تست واحد (۴ مجموعه)" },
        { value: "۴ سند", label: "تصمیم معماری (ADR)" },
        { value: "۴ سیستم‌عامل", label: "اندروید و دسکتاپ" },
      ],
      galleryNote: "اسکرین‌شات‌های داخل محیط دسکتاپ و موبایل آرژیوا (Compose Multiplatform)",
      desktopScreenshots: [
        {
          src: "/images/projects/arzhiva-desktop-vault.webp",
          alt: "نمای محیط دسکتاپ آرژیوا با فهرست فایل‌های چندتکه‌ای رمزنگاری‌شده و پنل مشخصات فایل",
          caption: "محیط دسکتاپ و بازرس فایل (۱۲۸۰×۸۰۰)",
          detail: "مدیریت پوشه‌ها، مشاهده وضعیت تکه‌های رمزنگاری‌شده (3x512M)، دانلود، تغییر نام و پیش‌نمایش مستقیم از دسکتاپ.",
        },
        {
          src: "/images/projects/arzhiva-desktop-webdav.webp",
          alt: "صفحه کانال‌های ذخیره‌سازی و سرویس محلی WebDAV در نسخه دسکتاپ آرژیوا",
          caption: "کانال‌های نگهداری و پل محلی WebDAV",
          detail: "بررسی سلامت هش‌های رمزنگاری و اتصال مستقیم درایو رمزنگاری‌شده روی 127.0.0.1:8551 در سیستم‌عامل.",
        },
        {
          src: "/images/projects/arzhiva-desktop-files.webp",
          alt: "نمای تمام‌عرض مدیریت فایل دسکتاپ آرژیوا با فیلتر تصاویر، ویدیوها، اسناد و آرشیو",
          caption: "نمای تمام‌عرض پوشه‌ها و فایل‌ها",
          detail: "چیدمان واکنش‌گرای دسکتاپ همراه با فیلتر دسته‌بندی فایل‌ها، جستجوی سریع آفلاین در Room و دسترسی چندپلتفرمه.",
        },
      ],
      screenshots: [
        {
          src: "/images/projects/arzhiva-mobile-vault.webp",
          alt: "محیط داخلی مدیر فایل آرژیوا در نسخه موبایل اندروید",
          caption: "محیط داخلی برنامه در اندروید",
          detail: "نمایش پوشه‌ها و فایل‌های رمزنگاری‌شده در قالب یک کدبیس مشترک کاتلین مالتی‌پلتفرم.",
        },
        {
          src: "/images/projects/arzhiva-ui-1.webp",
          alt: "صفحه خوش‌آمدگویی آرژیوا با معرفی فضای ابری خصوصی روی کانال شخصی تلگرام",
          caption: "نمای معرفی و راه‌اندازی ابر شخصی",
          detail: "نگهداری فایل‌ها در کانال شخصی تلگرام شما، بدون عبور از سرورهای واسط شخص ثالث.",
        },
        {
          src: "/images/projects/arzhiva-ui-3.webp",
          alt: "پنجره همگام‌سازی آرژیوا بین موبایل و دسکتاپ با QR کد و شبکه محلی",
          caption: "همگام‌سازی موبایل و دسکتاپ",
          detail: "اتصال سریع بین گوشی و دسکتاپ از طریق اسکن QR، شبکه Wi-Fi محلی یا توکن ARZ1.",
        },
      ],
      downloads: [
        {
          os: "ویندوز (Windows x64)",
          title: "نصاب ویندوز (.msi)",
          meta: "نسخه ۱.۰.۰ · همراه با JVM داخلی و پشتیبانی پخش ویدیو · ویندوز ۱۰/۱۱",
          href: "https://github.com/erfanhita/arzhiva/releases/download/v1.0.0/Arzhiva-1.0.0.msi",
          buttonLabel: "دانلود نسخه ویندوز (.msi) ↓",
        },
        {
          os: "لینوکس پورتابل (AppImage)",
          title: "نسخه پورتابل لینوکس (.AppImage)",
          meta: "نسخه ۱.۰.۰ · اجرای بدون نصب روی تمامی توزیع‌های x86_64",
          href: "https://github.com/erfanhita/arzhiva/releases/download/v1.0.0/Arzhiva-1.0.0-x86_64.AppImage",
          buttonLabel: "دانلود نسخه لینوکس (.AppImage) ↓",
        },
        {
          os: "اوبونتو / دبیان (Linux .deb)",
          title: "بسته نصبی دبیان و اوبونتو (.deb)",
          meta: "نسخه ۱.۰.۰ · معماری amd64 با میانبر منوی دسکتاپ",
          href: "https://github.com/erfanhita/arzhiva/releases/download/v1.0.0/arzhiva_1.0.0_amd64.deb",
          buttonLabel: "دانلود بسته دبیان (.deb) ↓",
        },
        {
          os: "اندروید (Android APK)",
          title: "فایل نصب اندروید (.apk رسمی)",
          meta: "نسخه ۱.۰.۰ · نسخه کامل (Universal) قابل نصب روی اندروید ۸ و بالاتر",
          href: "https://github.com/erfanhita/arzhiva/releases/download/v1.0.0/Arzhiva-1.0.0-universal-release.apk",
          buttonLabel: "دانلود نسخه اندروید (.apk) ↓",
        },
      ],
      sections: [
        {
          eyebrow: "هسته مشترک",
          heading: "یک کدبیس کاتلین برای موبایل و دسکتاپ",
          body: "به‌جای دوباره‌کاری منطق رمزنگاری و ایندکس برای هر سیستم‌عامل، بخش تقسیم فایل، تولید کلید، ارتباط TDLib و جستجوی محلی Room در لایه مشترک Kotlin Multiplatform نوشته شده است و خروجی دسکتاپ دسترسی WebDAV نیز ارائه می‌دهد.",
        },
        {
          eyebrow: "مدل امنیتی",
          heading: "رمزنگاری AES-256-GCM پیش از خروج از دستگاه",
          body: "هیچ فایل یا نام اصلی فایل بدون رمزنگاری آپلود نمی‌شود. تمام قطعات فایل پیش از ارسال از طریق TDLib با الگوریتم AES-256-GCM روی دستگاه کاربر قفل می‌شوند.",
        },
        {
          eyebrow: "تست و مستندسازی",
          heading: "مستندات تصمیم معماری و تست‌های خودکار",
          body: "تمامی تصمیم‌های فنی درباره مرز تکه‌های فایل، مدیریت همزمانی و کش محلی در چهار سند ADR ثبت شده‌اند و بیش از ۱۰۰ تست در هر دو تارگت اندروید و دسکتاپ صحت عملکرد را بررسی می‌کنند.",
        },
      ],
      licensingNote:
        "آرژیوا به‌صورت کامل تحت مجوز Apache 2.0 منتشر شده است. ساختار کد، تست‌ها و مستندات معماری به‌صورت آزاد در گیت‌هاب قابل بررسی هستند.",
      externalLinks: [
        { label: "مشاهده کد در گیت‌هاب (Apache 2.0) ↗", href: "https://github.com/erfanhita/arzhiva" },
      ],
    },
    {
      slug: "rata-note",
      name: "رتا نوت (RATA Note)",
      brandSubtitle: "یادداشت، برنامه‌ریزی و تمرکز دوزبانه",
      logo: {
        src: "/images/projects/rata-logo.png",
        alt: "لوگوی اپلیکیشن رتا نوت",
      },
      pillar: "dev",
      pillarHref: "/fa/developer/",
      backPillarLabel: "بازگشت به بخش برنامه‌نویسی",
      path: "/fa/projects/rata-note/",
      altPath: "/projects/rata-note/",
      metaTitle: "رتا نوت (RATA Note) | اپلیکیشن یادداشت و پومودورو — عرفان هیتا",
      metaDescription:
        "رتا نوت نسخه ۱.۵.۰ ساخته‌شده با فلاتر، BLoC و Hive: یادداشت‌های دوزبانه فارسی و انگلیسی، تقویم شمسی و میلادی خودکار، خروجی PDF و پومودورو.",
      heroTitle: "رتا نوت — یادداشت و برنامه‌ریزی دوزبانه",
      heroLead:
        "یک اپلیکیشن سریع و آفلاین با فلاتر برای کاربرانی که هم‌زمان با متن فارسی و انگلیسی کار می‌کنند؛ شامل تقویم هوشمند شمسی و میلادی، ویرایشگر پیشرفته متن، خروجی PDF و تایمر تمرکز پومودورو.",
      oneLiner:
        "اپلیکیشن منتشرشده با فلاتر (v1.5.0+10)، ذخیره‌سازی آفلاین Hive، ویرایشگر Quill و تقویم خودکار شمسی و میلادی.",
      statusLabel: "منتشرشده",
      statusTone: "rel",
      sourceLabel: "کد اختصاصی (Closed)",
      sourceTone: "priv",
      stack: ["Flutter v1.5.0+10", "BLoC", "Hive", "Flutter Quill", "خروجی PDF", "دوزبانه EN / FA"],
      visualKind: "phones",
      cardPreview: {
        src: "/images/projects/rata-fa-home.webp",
        alt: "صفحه اصلی فارسی اپلیکیشن رتا نوت",
      },
      metrics: [
        { value: "v1.5.0", label: "نسخه کافه‌بازار و مایکت" },
        { value: "FA / EN", label: "دوزبانه + تقویم خودکار" },
        { value: "Hive", label: "اجرای سریع و آفلاین" },
        { value: "PDF", label: "تبدیل مستقیم یادداشت" },
      ],
      galleryNote: "اسکرین‌شات‌های واقعی گرفته‌شده از محیط کاربری فارسی و تمرکز رتا نوت",
      screenshots: [
        {
          src: "/images/projects/rata-fa-home.webp",
          alt: "نمای صفحه اصلی فارسی اپلیکیشن رتا نوت با لیست یادداشت‌ها و دسترسی سریع",
          caption: "نمای اصلی و دسته‌بندی یادداشت‌ها",
          detail: "محیط چشم‌نواز و جستجوی آنی در میان یادداشت‌ها و کارهای روزانه بدون نیاز به اینترنت.",
        },
        {
          src: "/images/projects/rata-fa-writer.webp",
          alt: "ویرایشگر متن پیشرفته رتا نوت با پشتیبانی کامل از چیدمان راست‌به‌چپ",
          caption: "حالت نویسنده و ویرایشگر Quill",
          detail: "مدیریت دقیق متن فارسی و کلمات انگلیسی داخل یک پاراگراف همراه با خروجی PDF.",
        },
        {
          src: "/images/projects/rata-fa-pomodoro.webp",
          alt: "بخش تایمر تمرکز پومودورو در اپلیکیشن رتا نوت",
          caption: "تایمر تمرکز پومودورو",
          detail: "اتصال مستقیم بازه‌های کار و استراحت به فهرست کارهای روزانه در یک صفحه یکپارچه.",
        },
      ],
      sections: [
        {
          eyebrow: "سرعت و معماری",
          heading: "مدیریت وضعیت BLoC روی دیتابیس آفلاین Hive",
          body: "رتا نوت بدون صفحه‌های ثبت‌نام وقت‌گیر و معطلی سرور اجرا می‌شود. تمام یادداشت‌ها و تاریخچه تمرکز در دیتابیس پرسرعت Hive ذخیره می‌شوند تا پیمایش و فیلتر صدها یادداشت روی گوشی‌های میان‌رده کاملاً روان باشد.",
        },
        {
          eyebrow: "تجربه دوزبانه",
          heading: "هماهنگی دقیق تقویم شمسی، میلادی و متن دوجهته",
          body: "بسیاری از ابزارهای خارجی هنگام ترکیب جملات فارسی با اصطلاحات فنی انگلیسی دچار به‌هم‌ریختگی جهت متن می‌شوند. رتا نوت تراز متن را در هر بخش درست نگه می‌دارد و تقویم خود را مطابق زبان انتخابی به‌طور خودکار به شمسی یا میلادی تغییر می‌دهد.",
        },
      ],
      licensingNote:
        "رتا نوت یک محصول تجاری با سورس خصوصی است و هم‌اکنون در کافه‌بازار و مایکت منتشر شده است. برای حفظ حقوق محصول و زیرساخت انتشار، مخزن گیت‌هاب آن خصوصی می‌ماند و نسخه رسمی از استورها قابل دریافت است.",
      externalLinks: [
        { label: "دریافت از کافه‌بازار ↗", href: "https://cafebazaar.ir/app/ir.hita.rata" },
        { label: "دریافت از مایکت ↗", href: "https://myket.ir/app/ir.hita.rata" },
      ],
    },
    {
      slug: "babri-khan",
      name: "ببری خان",
      brandSubtitle: "بازی دورهمی و حدس کلمه اندروید",
      logo: {
        src: "/images/projects/babrikhan-logo.png",
        alt: "لوگوی بازی ببری خان",
      },
      pillar: "dev",
      pillarHref: "/fa/developer/",
      backPillarLabel: "بازگشت به بخش برنامه‌نویسی",
      path: "/fa/projects/babri-khan/",
      altPath: "/projects/babri-khan/",
      metaTitle: "بازی دورهمی و حدس کلمه ببری خان | بازی اندروید — عرفان هیتا",
      metaDescription:
        "ببری خان نسخه ۱.۲.۰ با کاتلین نیتیو و Jetpack Compose: بازی دورهمی و حدس کلمه گروهی با سنسور ژیروسکوپ و افکت صوتی بدون تاخیر روی بازار و مایکت.",
      heroTitle: "ببری خان — بازی دورهمی و حدس کلمه اندروید",
      heroLead:
        "یک بازی گروهی و پرهیجان با کاتلین نیتیو و Jetpack Compose. گوشی روی پیشانی قرار می‌گیرد و سنسور حرکتی ژیروسکوپ به همراه افکت‌های صوتی بدون تاخیر AudioTrack، پاسخ درست و رد کردن کارت را در لحظه ثبت می‌کنند.",
      oneLiner:
        "بازی اندرویدی منتشرشده با کاتلین و Jetpack Compose (v1.2.0) همراه با کنترل ژیروسکوپی و موتور صوتی کم‌تاخیر.",
      statusLabel: "منتشرشده",
      statusTone: "rel",
      sourceLabel: "کد اختصاصی (Closed)",
      sourceTone: "priv",
      stack: ["Kotlin نیتیو", "Jetpack Compose v1.2.0", "سنسور ژیروسکوپ", "AudioTrack", "بیلدهای بازار و مایکت"],
      visualKind: "banner",
      heroBanner: {
        src: "/images/projects/babrikhan-hero-banner.webp",
        alt: "بنر معرفی بازی ببری خان: گوشی رو بذار روی پیشونیت، دوستات سرنخ میدن، تو حدس بزن",
      },
      cardPreview: {
        src: "/images/projects/babrikhan-hero-banner.webp",
        alt: "تصویر معرفی بازی ببری خان در بازار و مایکت",
      },
      metrics: [
        { value: "v1.2.0", label: "نسخه منتشرشده" },
        { value: "Compose", label: "رابط کاربری نیتیو" },
        { value: "ژیروسکوپ", label: "تشخیص حرکت گوشی" },
        { value: "۲ استور", label: "کافه‌بازار و مایکت" },
      ],
      galleryNote: "اسکرین‌شات‌های رسمی کافه‌بازار و مایکت از نسخه ۱.۲.۰ بازی ببری خان",
      screenshots: [
        {
          src: "/images/projects/babrikhan-categories.webp",
          alt: "صفحه دسته‌بندی موضوعات و بسته‌های کلمات ببری خان",
          caption: "بیش از ۷۰ دسته‌بندی موضوعی",
          detail: "بسته‌های متنوع فیلم، غذاهای ایرانی، دانستنی‌ها و کلمات اختصاصی برای هر جمع.",
        },
        {
          src: "/images/projects/babrikhan-forehead.webp",
          alt: "حالت قرارگیری گوشی روی پیشانی در دورهمی ببری خان",
          caption: "بازی جمعی روی پیشانی",
          detail: "نمایش درشت و پرکنتراست کارت کلمه برای خوانایی راحت از سمت هم‌تیمی‌ها.",
        },
        {
          src: "/images/projects/babrikhan-gameplay-new.webp",
          alt: "گیم‌پلی افقی بازی ببری خان و تشخیص حرکت گوشی با ژیروسکوپ",
          caption: "امتیازگیری سریع با چرخش گوشی",
          detail: "تشخیص فوری زاویه پیشانی با سنسور ژیروسکوپ همراه با افکت صوتی کم‌تاخیر AudioTrack.",
        },
        {
          src: "/images/projects/babrikhan-custom.webp",
          alt: "تنظیمات شخصی‌سازی زمان دورها و سطح دشواری کلمات در ببری خان",
          caption: "شخصی‌سازی قوانین مسابقه",
          detail: "انتخاب زمان هر دست، درجه سختی و ترکیب موضوعات قبل از شروع رقابت.",
        },
        {
          src: "/images/projects/babrikhan-results.webp",
          alt: "جدول نتایج و مرور کلمات درست و ردشده در پایان بازی ببری خان",
          caption: "کارنامه و جدول امتیازات",
          detail: "مرور کامل کلمات حدس‌زده‌شده و ردشده در پایان هر دست برای شمارش دقیق امتیاز تیم‌ها.",
        },
      ],
      sections: [
        {
          eyebrow: "سنسور و صدا",
          heading: "پاسخ‌دهی بی‌درنگ با ژیروسکوپ و بافرهای AudioTrack",
          body: "پخش‌کننده‌های صوتی استاندارد در ریتم تند بازی‌های جمعی دچار تاخیر می‌شوند. در ببری خان جریان صوتی مستقیم از مسیر کم‌تاخیر AudioTrack عبور داده شده و آستانه‌های حرکتی ژیروسکوپ طوری کالیبره شده‌اند که تکان‌های اتفاقی دست خطای امتیاز ایجاد نکنند.",
        },
        {
          eyebrow: "مدیریت انتشار",
          heading: "ساختار چندفلوره (Multi-Flavor) برای کافه‌بازار و مایکت",
          body: "پیکربندی بیلدهای جداگانه در Gradle باعث شده اتصال پرداخت و بررسی نسخه هر مارکت بدون شلوغ شدن کدهای اصلی بازی مدیریت شود.",
        },
      ],
      licensingNote:
        "ببری خان یک محصول تجاری با سورس بسته است و روی کافه‌بازار و مایکت عرضه می‌شود. سورس آن در گیت‌هاب عمومی نمی‌شود و نسخه اصلی مستقیماً از استورهای ایرانی قابل نصب است.",
      externalLinks: [
        { label: "نصب از کافه‌بازار ↗", href: "https://cafebazaar.ir/app/com.babrikhan.app.bazaar" },
        { label: "نصب از مایکت ↗", href: "https://myket.ir/app/com.babrikhan.app.myket" },
      ],
    },
  ],
};

export const PILLAR_PAGES_CLEAN: Record<Lang, Record<Pillar, PillarPageData>> = {
  en: {
    seo: {
      pillar: "seo",
      metaTitle: "Technical SEO Specialist & Architecture — Erfan Hita",
      metaDescription:
        "Technical SEO audits, 21-field multi-level site architecture, crawling automation, and SerpTect engineering by Erfan Hita.",
      eyebrow: "SEARCH & ARCHITECTURE",
      h1: "Technical SEO built from crawl data and code.",
      lead: "I treat search architecture as engineering. Before writing headings or briefs, I map parent-child URL trees, compare raw HTML against rendered DOM, eliminate cannibalization, and automate repetitive checks inside SerpTect.",
      portraitAlt: "Erfan Hita in navy suit representing SEO architecture",
      primaryCta: { label: "Inspect SerpTect System →", href: "/projects/serptect/" },
      secondaryCta: { label: "Request an Architecture Audit", href: "/contact/" },
      productsHeading: "SEO Engineering Showcase",
      productsSub: "Inspect the internal system and real UI first",
      specializationsHeading: "Core SEO Specializations",
      specializationsSub: "Three focused disciplines — zero filler",
      specializations: [
        {
          tag: "01 · Crawl & Rendering",
          title: "Technical SEO Audit",
          href: "/seo/technical-audit/",
          summary:
            "Compare initial View Source responses against rendered DOM, trace redirect chains, fix index bloat, and verify structured data and loading performance.",
          tags: ["View Source vs DOM", "Redirect Chains", "Indexability", "Schema & GEO"],
        },
        {
          tag: "02 · Intent & Hierarchy",
          title: "21-Field Website Architecture",
          href: "/seo/website-architecture/",
          summary:
            "Design multi-level parent/child hierarchies backed by real SERP evidence and search intent separation—protecting historical link equity on existing URLs.",
          tags: ["21-Field Mapping", "Cannibalization Check", "KEEP / MERGE / SPLIT", "Hreflang"],
        },
        {
          tag: "03 · Python & Pipelines",
          title: "SEO Automation & SerpTect",
          href: "/seo/automation/",
          summary:
            "Build custom Python crawlers, Search Console delta reporters, internal link validators, and FastAPI workspaces when off-the-shelf SaaS tools run out of precision.",
          tags: ["Python", "FastAPI", "Playwright", "GSC Diagnostics"],
        },
      ],
      noteEyebrow: "Methodology",
      noteTitle: "No guesswork metrics. Honest provenance.",
      noteBody:
        "Every recommendation separates first-party Search Console measurements from model hypotheses. Existing traffic-bearing URLs are audited for equity before any merge, split, or 301 redirect is approved.",
      bottomCta: { label: "View Technical Case Studies →", href: "/case-studies/" },
      otherPillarCta: { label: "Switch to Software Engineering", href: "/developer/" },
    },
    dev: {
      pillar: "dev",
      metaTitle: "Software Engineer — Kotlin Multiplatform & Flutter — Erfan Hita",
      metaDescription:
        "Kotlin Multiplatform, native Jetpack Compose Android apps, offline-first Flutter workspaces, and clean software architecture by Erfan Hita.",
      eyebrow: "CODE & PRODUCTS",
      h1: "Software engineered for mobile, desktop, and daily reliability.",
      lead: "I design and ship products end to end—from native Android party games using Jetpack Compose and sensor APIs to offline-first Flutter workspaces and encrypted Kotlin Multiplatform tools.",
      portraitAlt: "Erfan Hita in burgundy hoodie representing software engineering",
      primaryCta: { label: "Browse Shipped Products →", href: "/projects/" },
      secondaryCta: { label: "Discuss a Software Build", href: "/contact/" },
      productsHeading: "Shipped Products & Open Source",
      productsSub: "Real screens, honest license status, zero hype",
      specializationsHeading: "Engineering Focus",
      specializationsSub: "Clean architecture, hardware polish, offline resilience",
      specializations: [
        {
          tag: "01 · Mobile & Desktop UI",
          title: "Flutter & Cross-Platform Engineering",
          href: "/developer/flutter-cross-platform/",
          summary:
            "Ship responsive RTL/LTR applications backed by BLoC state discipline, local Hive/Room persistence, Kotlin Multiplatform sharing, and smooth native frame rates.",
          tags: ["Kotlin Multiplatform", "Flutter + BLoC", "Jetpack Compose", "Bilingual RTL/LTR"],
        },
        {
          tag: "02 · Core Systems & AI",
          title: "Software Architecture, Encryption & Tooling",
          href: "/developer/architecture-backend-ai/",
          summary:
            "Build clear module boundaries, client-side encryption workflows, local Python/FastAPI control planes, and practical AI tooling verified by automated tests.",
          tags: ["AES-256-GCM", "FastAPI", "Modular Architecture", "Automated Testing"],
        },
      ],
      noteEyebrow: "Shipping Standard",
      noteTitle: "Real devices, real stores, transparent code status.",
      noteBody:
        "Open-source systems like ARZHIVA publish full code and architecture decisions under Apache 2.0. Commercial store products like RATA Note and Babri Khan show real screenshots and link directly to Cafe Bazaar and Myket while keeping private code protected.",
      bottomCta: { label: "Inspect SerpTect Web Workspace →", href: "/projects/serptect/" },
      otherPillarCta: { label: "Switch to SEO Architecture", href: "/seo/" },
    },
  },
  fa: {
    seo: {
      pillar: "seo",
      metaTitle: "متخصص سئو و مشاور سئو | سئو داخلی و معماری سایت — عرفان هیتا",
      metaDescription:
        "مشاوره و ممیزی فنی سئو، سئو داخلی، معماری ۲۱ ستونی سایت، کنترل کنیبالیزیشن و سیستم خودکارسازی سرپتکت اثر عرفان هیتا برای رشد پایدار ارگانیک.",
      eyebrow: "جستجو و معماری رشد",
      h1: "سئو تکنیکال بر پایه داده کرال و مهندسی وب.",
      lead: "سئو برای من با کد و ساختار شروع می‌شود، نه با شعارهای تکراری. پیش از تولید محتوا، درخت والد و فرزند آدرس‌ها را طراحی می‌کنم، خروجی سورس خام را با DOM رندرشده مقایسه می‌کنم و تداخل صفحات را در سیستم سرپتکت از بین می‌برم.",
      portraitAlt: "عرفان هیتا در بخش سئو و معماری رشد",
      primaryCta: { label: "بررسی سیستم سرپتکت ←", href: "/fa/projects/serptect/" },
      secondaryCta: { label: "درخواست ممیزی معماری سایت", href: "/fa/contact/" },
      productsHeading: "معرفی سیستم اختصاصی سئو",
      productsSub: "ابتدا ساختار محصول و محیط کاربری واقعی آن را ببینید",
      specializationsHeading: "شاخه‌های تخصصی سئو",
      specializationsSub: "سه مسیر متمرکز و عملیاتی",
      specializations: [
        {
          tag: "۰۱ · کرال و رندرینگ",
          title: "ممیزی سئو تکنیکال",
          href: "/fa/seo/technical-audit/",
          summary:
            "بررسی دقیق سورس خام HTML در برابر DOM رندرشده، پاک‌سازی زنجیره ریدایرکت‌ها، کنترل صفحات ایندکس‌نشده و پیاده‌سازی داده‌های ساختاریافته.",
          tags: ["سورس خام و DOM", "زنجیره ریدایرکت", "بودجه کرال", "اسکیما و GEO"],
        },
        {
          tag: "۰۲ · قصد جستجو و ساختار",
          title: "معماری ۲۱ ستونی وب‌سایت",
          href: "/fa/seo/website-architecture/",
          summary:
            "چیدمان چندلایه صفحات بر اساس شواهد واقعی SERP و تفکیک قصد کاربر، همراه با حفظ اعتبار لینک‌ها و ترافیک صفحات قدیمی.",
          tags: ["معماری ۲۱ ستونی", "کنترل کنیبالیزیشن", "حفظ یا ادغام URL", "Hreflang"],
        },
        {
          tag: "۰۳ · پایتون و پایپ‌لاین",
          title: "اتوماسیون سئو و سرپتکت",
          href: "/fa/seo/automation/",
          summary:
            "توسعه کرالرهای پایتونی، تحلیل‌گرهای سرچ کنسول و پنل‌های سریع FastAPI در مواقعی که ابزارهای آماده دقت کافی ندارند.",
          tags: ["Python", "FastAPI", "Playwright", "تحلیل سرچ کنسول"],
        },
      ],
      noteEyebrow: "اصل کاری",
      noteTitle: "داده واقعی سرچ کنسول، نه عددسازی تخیلی.",
      noteBody:
        "در تمام گزارش‌ها، میان داده‌های واقعی Google Search Console و فرضیه‌های تحلیلی مرز روشن می‌گذارم و پیش از حذف، ادغام یا ریدایرکت هر صفحه قدیمی، تمام ارزش بک‌لینک و ترافیک آن را بررسی می‌کنم.",
      bottomCta: { label: "مشاهده مطالعات موردی ←", href: "/fa/case-studies/" },
      otherPillarCta: { label: "ورود به بخش برنامه‌نویسی", href: "/fa/developer/" },
    },
    dev: {
      pillar: "dev",
      metaTitle: "توسعه‌دهنده نرم‌افزار | طراحی اپلیکیشن و کاتلین — عرفان هیتا",
      metaDescription:
        "طراحی و ساخت اپلیکیشن موبایل و دسکتاپ با کاتلین مالتی‌پلتفرم، اندروید نیتیو Jetpack Compose و فلاتر آفلاین با کد تمیز اثر عرفان هیتا.",
      eyebrow: "مهندسی و محصولات",
      h1: "توسعه نرم‌افزار برای موبایل، دسکتاپ و کاربری روزمره.",
      lead: "از بازی‌های گروهی نیتیو با Jetpack Compose و سنسور ژیروسکوپ گرفته تا اپلیکیشن‌های آفلاین فلاتر و مدیر فایل رمزنگاری‌شده با Kotlin Multiplatform را از صفر طراحی و منتشر می‌کنم.",
      portraitAlt: "عرفان هیتا در بخش توسعه نرم‌افزار",
      primaryCta: { label: "مشاهده محصولات منتشرشده ←", href: "/fa/projects/" },
      secondaryCta: { label: "گفتگو درباره پروژه نرم‌افزاری", href: "/fa/contact/" },
      productsHeading: "محصولات منتشرشده و منبع‌باز",
      productsSub: "اسکرین‌شات‌های واقعی و وضعیت روشن انتشار",
      specializationsHeading: "حوزه‌های مهندسی نرم‌افزار",
      specializationsSub: "ساختار تمیز، سرعت بالا و عملکرد آفلاین",
      specializations: [
        {
          tag: "۰۱ · موبایل و دسکتاپ",
          title: "برنامه‌نویسی فلاتر و چندسکویی",
          href: "/fa/developer/flutter-cross-platform/",
          summary:
            "پیاده‌سازی اپلیکیشن‌های روان فارسی و انگلیسی با معماری BLoC، دیتابیس‌های محلی Hive و Room، کاتلین مالتی‌پلتفرم و رابط کاربری Jetpack Compose.",
          tags: ["Kotlin Multiplatform", "Flutter + BLoC", "Jetpack Compose", "طراحی دوزبانه RTL"],
        },
        {
          tag: "۰۲ · هسته سیستم و اتوماسیون",
          title: "معماری نرم‌افزار، رمزنگاری و بک‌اند",
          href: "/fa/developer/architecture-backend-ai/",
          summary:
            "طراحی مرز ماژول‌های پایدار، رمزنگاری سمت کلاینت، سرویس‌های پایتون و FastAPI و ابزارهای هوشمند مبتنی بر تست خودکار.",
          tags: ["AES-256-GCM", "FastAPI", "معماری ماژولار", "تست خودکار"],
        },
      ],
      noteEyebrow: "استاندارد انتشار",
      noteTitle: "اجرای واقعی روی گوشی و شفافیت کامل در کد.",
      noteBody:
        "پروژه‌های منبع‌باز مثل آرژیوا با کد کامل و مستندات معماری زیر مجوز Apache 2.0 در گیت‌هاب قرار دارند. در محصولات تجاری مثل رتا نوت و ببری خان، رابط کاربری واقعی را می‌بینید و مستقیماً به کافه‌بازار و مایکت هدایت می‌شوید.",
      bottomCta: { label: "بررسی رابط وب سرپتکت ←", href: "/fa/projects/serptect/" },
      otherPillarCta: { label: "ورود به بخش سئو", href: "/fa/seo/" },
    },
  },
};

export const SPECIALIZATIONS: Record<Lang, Record<SpecializationPageData["key"], SpecializationPageData>> = {
  en: {
    "technical-audit": {
      key: "technical-audit",
      pillar: "seo",
      metaTitle: "Technical SEO Audit — View Source, Crawl & Indexing — Erfan Hita",
      metaDescription:
        "Deep technical SEO audits comparing View Source vs rendered DOM, fixing redirect chains, crawl waste, canonicals, and schema markup.",
      path: "/seo/technical-audit/",
      altPath: "/fa/seo/technical-audit/",
      parentHref: "/seo/",
      parentLabel: "SEO",
      crumb: "Technical SEO Audit",
      eyebrow: "Technical SEO · Crawl & Indexing",
      h1: "Find what blocks search engines between server response and rendered DOM.",
      lead: "A clean visual website can still hide soft 404s, broken canonical tags, client-only links, and multi-hop redirects. I inspect raw server responses alongside browser rendering so search bots index the exact pages that generate value.",
      primaryCta: { label: "Inspect SerpTect Audit Engine →", href: "/projects/serptect/" },
      secondaryCta: { label: "Request an Audit", href: "/contact/" },
      blocks: [
        {
          eyebrow: "01 · Rendering Gap",
          heading: "View Source vs Rendered DOM Verification",
          body: "Inspect HTTP status codes, raw HTML headings, canonical tags, and internal anchors before JavaScript runs, then compare against live Chromium DOM output.",
          tags: ["HTTP Headers", "Canonical Rules", "Playwright Diff"],
        },
        {
          eyebrow: "02 · Equity Flow",
          heading: "Redirect Chain & Crawl Waste Cleanup",
          body: "Trace multi-hop 301/302 chains, parameterized duplicate URLs, and faceted archive traps back to one clean rule per problem.",
          tags: ["Redirect Chains", "Crawl Budget", "Robots & Sitemap"],
        },
      ],
      relatedEyebrow: "Tooling",
      relatedTitle: "Run checks cleanly with SerpTect",
      relatedBody:
        "Every technical audit workflow runs reproducibly inside SerpTect without fragile manual spreadsheet joins.",
      relatedPrimary: { label: "View SerpTect Architecture →", href: "/projects/serptect/" },
      backLabel: "Back to SEO Pillar",
    },
    "website-architecture": {
      key: "website-architecture",
      pillar: "seo",
      metaTitle: "Website Architecture SEO & 21-Field URL Mapping — Erfan Hita",
      metaDescription:
        "Multi-level parent/child website architecture, search intent separation, cannibalization prevention, and bilingual hreflang structure.",
      path: "/seo/website-architecture/",
      altPath: "/fa/seo/website-architecture/",
      parentHref: "/seo/",
      parentLabel: "SEO",
      crumb: "Website Architecture",
      eyebrow: "Website Architecture · 21-Field Method",
      h1: "Multi-level URL hierarchies backed by SERP evidence.",
      lead: "Good architecture solves two problems at once: users immediately grasp where they are, and search engines never wonder which of three overlapping pages should rank for the same query.",
      primaryCta: { label: "See 21-Field Mapping in SerpTect →", href: "/projects/serptect/" },
      secondaryCta: { label: "Plan Site Architecture", href: "/contact/" },
      blocks: [
        {
          eyebrow: "01 · Separation Rules",
          heading: "Category, Brand, Location & Modifier Clarity",
          body: "Decisions to create a new page or fold a modifier into an existing hub depend on live SERP proof—never on arbitrary volume thresholds alone.",
          tags: ["SERP Evidence First", "Intent Clustering", "Parent / Child Tree"],
        },
        {
          eyebrow: "02 · Existing Equity",
          heading: "KEEP, MERGE, SPLIT & Redirect Discipline",
          body: "No existing URL is deleted or merged blindly. Every legacy page passes Search Console, backlink, and revenue checks before any action is locked.",
          tags: ["Equity Preservation", "Zero Cannibalization", "EN + /fa/ Hreflang"],
        },
      ],
      relatedEyebrow: "Live Example",
      relatedTitle: "Built on the same 34-page standard",
      relatedBody:
        "This website itself runs on an explicit 34-page bilingual blueprint verified by automated cannibalization and hreflang checks.",
      relatedPrimary: { label: "Inspect SerpTect →", href: "/projects/serptect/" },
      backLabel: "Back to SEO Pillar",
    },
    automation: {
      key: "automation",
      pillar: "seo",
      metaTitle: "SEO Automation with Python, FastAPI & Playwright — Erfan Hita",
      metaDescription:
        "Custom Python SEO pipelines, Search Console reporting automation, headless checks, and the SerpTect FastAPI system.",
      path: "/seo/automation/",
      altPath: "/fa/seo/automation/",
      parentHref: "/seo/",
      parentLabel: "SEO",
      crumb: "SEO Automation",
      eyebrow: "SEO Automation · Engineering",
      h1: "Turn repeating SEO audits into deterministic software.",
      lead: "When a check matters on every deployment—broken hreflang pairs, canonical drift, redirect loops, or stale meta tags—I write Python scripts and CI checks rather than hoping manual spot-checks catch them.",
      primaryCta: { label: "Explore SerpTect System →", href: "/projects/serptect/" },
      secondaryCta: { label: "Discuss Custom Tooling", href: "/contact/" },
      blocks: [
        {
          eyebrow: "01 · Custom Pipelines",
          heading: "Crawl Verification & Telemetry Normalization",
          body: "Ingest Search Console exports, merge URL variants cleanly, validate structured data, and flag post-deploy regressions automatically.",
          tags: ["Python", "Playwright", "SQLite", "FastAPI"],
        },
        {
          eyebrow: "02 · Internal Control Plane",
          heading: "95-Route Local Workspace",
          body: "SerpTect turns standalone command-line scripts into a structured visual workflow with strict tenant isolation and audit trails.",
          tags: ["Tenant Isolation", "315 Tests", "MCP Integration"],
        },
      ],
      relatedEyebrow: "Flagship Tool",
      relatedTitle: "Inside SerpTect",
      relatedBody: "See real Web UI screens and module counts from the production automation workspace.",
      relatedPrimary: { label: "Open SerpTect Page →", href: "/projects/serptect/" },
      backLabel: "Back to SEO Pillar",
    },
    "flutter-cross-platform": {
      key: "flutter-cross-platform",
      pillar: "dev",
      metaTitle: "Flutter, Kotlin Multiplatform & Android Engineering — Erfan Hita",
      metaDescription:
        "Cross-platform Flutter apps, Kotlin Multiplatform desktop and mobile builds, Jetpack Compose UI, and shipped store releases.",
      path: "/developer/flutter-cross-platform/",
      altPath: "/fa/developer/flutter-cross-platform/",
      parentHref: "/developer/",
      parentLabel: "Developer",
      crumb: "Flutter & Cross-Platform",
      eyebrow: "Mobile & Desktop · Shipped Builds",
      h1: "Apps designed for smooth gesture feel and offline trust.",
      lead: "Shared codebases only help users when they feel natural on every screen. Whether building Kotlin Multiplatform desktop/Android tools or native Jetpack Compose and Flutter apps, I tune typography, local storage, and frame timing carefully.",
      primaryCta: { label: "See RATA Note Screenshots →", href: "/projects/rata-note/" },
      secondaryCta: { label: "See Babri Khan →", href: "/projects/babri-khan/" },
      blocks: [
        {
          eyebrow: "01 · Shipped Product",
          heading: "Flutter + BLoC + Hive Offline Precision",
          body: "RATA Note boots directly into local encrypted Hive data without server round-trips, combining rich editing, bilingual RTL/LTR support, and a Pomodoro timer.",
          tags: ["Flutter v1.5.0", "BLoC", "Hive", "Jalali / Gregorian"],
        },
        {
          eyebrow: "02 · Native Craft",
          heading: "Kotlin Multiplatform & Jetpack Compose",
          body: "From ARZHIVA across Android and three desktop OS targets to Babri Khan's hardware-sensor gameplay on Android, Kotlin carries both shared business logic and crisp declarative UI.",
          tags: ["KMP + Compose", "TDLib", "Gyroscope", "AudioTrack"],
        },
      ],
      relatedEyebrow: "Open Source",
      relatedTitle: "Inspect ARZHIVA on 4 Operating Systems",
      relatedBody: "Audit the 839-file Kotlin Multiplatform repository and architecture decision records.",
      relatedPrimary: { label: "Open ARZHIVA Page →", href: "/projects/arzhiva/" },
      backLabel: "Back to Developer Pillar",
    },
    "architecture-backend-ai": {
      key: "architecture-backend-ai",
      pillar: "dev",
      metaTitle: "Software Architecture, Encryption & Tooling — Erfan Hita",
      metaDescription:
        "Modular software boundaries, client-side AES-256-GCM encryption, Python FastAPI systems, and automated test suites by Erfan Hita.",
      path: "/developer/architecture-backend-ai/",
      altPath: "/fa/developer/architecture-backend-ai/",
      parentHref: "/developer/",
      parentLabel: "Developer",
      crumb: "Architecture & Backend",
      eyebrow: "Architecture · Core Systems",
      h1: "Clear module boundaries and verifiable state.",
      lead: "Good architecture lets you swap transport layers, storage engines, or UI frameworks without breaking core logic. I document key boundaries explicitly and prove behavior with fast unit tests.",
      primaryCta: { label: "Inspect ARZHIVA Architecture →", href: "/projects/arzhiva/" },
      secondaryCta: { label: "Inspect SerpTect System →", href: "/projects/serptect/" },
      blocks: [
        {
          eyebrow: "01 · Data & Crypto",
          heading: "Client-Side Encryption & Deterministic Local Indexes",
          body: "ARZHIVA separates chunk encryption, TDLib remote transport, Room indexing, and desktop WebDAV exposure behind strict interfaces covered by 100 unit tests.",
          tags: ["AES-256-GCM", "4 ADRs", "Room DB", "WebDAV"],
        },
        {
          eyebrow: "02 · Python Control Planes",
          heading: "FastAPI Backends & Automated Verification",
          body: "SerpTect organizes 226 Python modules and 95 API routes with clean SQLite repositories and a 315-test pytest suite.",
          tags: ["FastAPI", "SQLite", "315 Tests", "CI/CD Gates"],
        },
      ],
      relatedEyebrow: "Collaboration",
      relatedTitle: "Need clear technical architecture?",
      relatedBody: "Reach out directly to discuss an app build, audit tooling, or multi-platform system.",
      relatedPrimary: { label: "Get in Touch →", href: "/contact/" },
      backLabel: "Back to Developer Pillar",
    },
  },
  fa: {
    "technical-audit": {
      key: "technical-audit",
      pillar: "seo",
      metaTitle: "سئو تکنیکال و آنالیز سئو | چک‌لیست سئو فنی — عرفان هیتا",
      metaDescription:
        "تحلیل عمیق سورس خام و DOM رندرشده، اصلاح زنجیره ریدایرکت‌ها، بهینه‌سازی بودجه کرال و پیاده‌سازی اسکیما توسط عرفان هیتا.",
      path: "/fa/seo/technical-audit/",
      altPath: "/seo/technical-audit/",
      parentHref: "/fa/seo/",
      parentLabel: "سئو",
      crumb: "سئو تکنیکال",
      eyebrow: "سئو تکنیکال · کرال و ایندکس",
      h1: "کشف دقیق موانع بین پاسخ سرور و صفحه رندرشده.",
      lead: "یک سایت زیبا ممکن است در کد اولیه دچار خطاهای کنونیکال، لینک‌های نامرئی در HTML و حلقه‌های ریدایرکت باشد. ممیزی من هر دو لایه سرور و مرورگر را هم‌زمان می‌سنجد.",
      primaryCta: { label: "مشاهده پنل ممیزی سرپتکت ←", href: "/fa/projects/serptect/" },
      secondaryCta: { label: "درخواست ممیزی سایت", href: "/fa/contact/" },
      blocks: [
        {
          eyebrow: "۰۱ · شکاف رندرینگ",
          heading: "مقایسه سورس خام HTML با خروجی Playwright",
          body: "کد وضعیت، تگ‌های کنونیکال، متا ربات‌ها و لینک‌های داخلی پیش و پس از اجرای جاوااسکریپت بررسی می‌شوند.",
          tags: ["سورس خام و DOM", "کنونیکال", "Playwright"],
        },
        {
          eyebrow: "۰۲ · مسیر خزنده",
          heading: "اصلاح زنجیره ریدایرکت و هدررفت بودجه کرال",
          body: "شناسایی هاپ‌های اضافه ریدایرکت، پارامترهای تکراری و صفحات کم‌ارزش با یک راهکار مشخص برای هر خطا.",
          tags: ["زنجیره ریدایرکت", "بودجه کرال", "Sitemap و Robots"],
        },
      ],
      relatedEyebrow: "ابزار اختصاصی",
      relatedTitle: "تکرارپذیر درون سرپتکت",
      relatedBody: "تمامی چک‌لیست‌های ممیزی فنی درون محیط کنترل‌شده سرپتکت ذخیره و پایش می‌شوند.",
      relatedPrimary: { label: "بررسی سیستم سرپتکت ←", href: "/fa/projects/serptect/" },
      backLabel: "بازگشت به صفحه سئو",
    },
    "website-architecture": {
      key: "website-architecture",
      pillar: "seo",
      metaTitle: "تحقیق کلمات کلیدی و معماری سایت | کیورد ریسرچ — عرفان هیتا",
      metaDescription:
        "تحقیق کلمات کلیدی و کیورد ریسرچ داده‌محور، طراحی ساختار درختی چندسطحی، جلوگیری از کنیبالیزیشن، حفظ اعتبار URLهای قدیمی و معماری دوزبانه hreflang.",
      path: "/fa/seo/website-architecture/",
      altPath: "/seo/website-architecture/",
      parentHref: "/fa/seo/",
      parentLabel: "سئو",
      crumb: "معماری سایت",
      eyebrow: "معماری سایت · استاندارد ۲۱ ستونی",
      h1: "ساختار چندسطحی URL بر اساس شواهد واقعی گوگل.",
      lead: "معماری درست دو نتیجه هم‌زمان دارد: کاربر مسیر خود را سریع پیدا می‌کند و موتور جستجو بین دو صفحه مشابه دچار سردرگمی نمی‌شود.",
      primaryCta: { label: "مشاهده نقشه ۲۱ ستونی در سرپتکت ←", href: "/fa/projects/serptect/" },
      secondaryCta: { label: "طراحی معماری سایت", href: "/fa/contact/" },
      blocks: [
        {
          eyebrow: "۰۱ · محورهای تفکیک",
          heading: "جداسازی دسته‌بندی، برند، موقعیت و ویژگی‌ها",
          body: "تصمیم برای ساخت صفحه مستقل یا ادغام در صفحه مادر بر اساس شواهد زنده SERP گرفته می‌شود، نه حدس و گمان.",
          tags: ["شواهد SERP", "درخت والد و فرزند", "کنترل کنیبالیزیشن"],
        },
        {
          eyebrow: "۰۲ · حفظ اعتبار قبلی",
          heading: "تصمیم دقیق برای نگهداشت، ادغام یا انتقال",
          body: "هیچ آدرس قدیمی بدون بررسی ترافیک سرچ کنسول و بک‌لینک‌ها حذف یا ادغام نمی‌شود.",
          tags: ["حفظ ارزش سئو", "ریدایرکت ۳۰۱", "ساختار دوزبانه"],
        },
      ],
      relatedEyebrow: "نمونه زنده",
      relatedTitle: "همین وب‌سایت با نقشه ۳۴ صفحه‌ای",
      relatedBody: "ساختار همین سایت نیز طبق همین نقشه ۳۴ صفحه‌ای دوزبانه و بدون تداخل کلمات کلیدی پیاده شده است.",
      relatedPrimary: { label: "معرفی سرپتکت ←", href: "/fa/projects/serptect/" },
      backLabel: "بازگشت به صفحه سئو",
    },
    automation: {
      key: "automation",
      pillar: "seo",
      metaTitle: "ابزار سئو و اتوماسیون سئو | سیستم‌های پایتونی — عرفان هیتا",
      metaDescription:
        "طراحی ابزارهای سئو و اتوماسیون سئو با پایتون، کرالرهای اختصاصی، گزارش‌های سرچ کنسول، تست‌های رندر و پنل FastAPI سرپتکت اثر عرفان هیتا.",
      path: "/fa/seo/automation/",
      altPath: "/seo/automation/",
      parentHref: "/fa/seo/",
      parentLabel: "سئو",
      crumb: "ابزار سئو",
      eyebrow: "اتوماسیون سئو · مهندسی",
      h1: "تبدیل بررسی‌های تکراری سئو به ابزار قابل‌اعتماد.",
      lead: "کارهایی مثل کنترل لینک‌های hreflang، پیدا کردن تگ noindex اتفاقی یا بررسی سلامت کنونیکال بعد از هر دیپلوی را به جای کنترل چشمی، با اسکریپت‌های پایتون انجام می‌دهم.",
      primaryCta: { label: "آشنایی با سرپتکت ←", href: "/fa/projects/serptect/" },
      secondaryCta: { label: "سفارش ابزار سئو", href: "/fa/contact/" },
      blocks: [
        {
          eyebrow: "۰۱ · پایپ‌لاین داده",
          heading: "کرال و تحلیل دقیق سرچ کنسول",
          body: "یکپارچه‌سازی خروجی‌های سرچ کنسول، تمیزسازی آدرس‌های با و بدون اسلش و کشف سریع افت صفحات.",
          tags: ["Python", "Playwright", "SQLite", "FastAPI"],
        },
        {
          eyebrow: "۰۲ · میز کار وب",
          heading: "۹۵ مسیر عملیاتی در یک پنل محلی",
          body: "سرپتکت اسکریپت‌های پراکنده را در قالب یک رابط کاربری تمیز و ایزوله به هم متصل می‌کند.",
          tags: ["۳۱۵ تست", "تفکیک پروژه", "MCP"],
        },
      ],
      relatedEyebrow: "سیستم اصلی",
      relatedTitle: "درون سرپتکت چه خبر است؟",
      relatedBody: "تصاویر واقعی محیط کار و آمار ماژول‌های سرپتکت را ببینید.",
      relatedPrimary: { label: "صفحه محصول سرپتکت ←", href: "/fa/projects/serptect/" },
      backLabel: "بازگشت به صفحه سئو",
    },
    "flutter-cross-platform": {
      key: "flutter-cross-platform",
      pillar: "dev",
      metaTitle: "برنامه‌نویسی فلاتر و اپلیکیشن موبایل | چندسکویی — عرفان هیتا",
      metaDescription:
        "توسعه اپلیکیشن‌های فلاتر با BLoC و Hive، نرم‌افزارهای کاتلین مالتی‌پلتفرم و بازی‌های اندرویدی با Jetpack Compose.",
      path: "/fa/developer/flutter-cross-platform/",
      altPath: "/developer/flutter-cross-platform/",
      parentHref: "/fa/developer/",
      parentLabel: "برنامه‌نویسی",
      crumb: "برنامه‌نویسی فلاتر",
      eyebrow: "موبایل و دسکتاپ · محصولات واقعی",
      h1: "اپلیکیشن‌هایی برای کار روان، آفلاین و تجربه دقیق فارسی.",
      lead: "کد مشترک زمانی ارزش دارد که کاربر روی گوشی و دسکتاپ هیچ افت سرعتی حس نکند. از فلاتر و Jetpack Compose تا Kotlin Multiplatform، تمرکز من روی حس تایپ، ذخیره‌سازی سریع و طراحی بومی دوزبانه است.",
      primaryCta: { label: "تصاویر واقعی رتا نوت ←", href: "/fa/projects/rata-note/" },
      secondaryCta: { label: "صفحه بازی ببری خان", href: "/fa/projects/babri-khan/" },
      blocks: [
        {
          eyebrow: "۰۱ · محصول منتشرشده",
          heading: "فلاتر، BLoC و سرعت آفلاین Hive",
          body: "رتا نوت بدون نیاز به اینترنت و ثبت‌نام باز می‌شود و ویرایشگر پیشرفته متن را با تقویم شمسی و میلادی ترکیب می‌کند.",
          tags: ["Flutter v1.5.0", "BLoC", "Hive", "تقویم شمسی"],
        },
        {
          eyebrow: "۰۲ · نیتیو و چندسکویی",
          heading: "کاتلین مالتی‌پلتفرم و Jetpack Compose",
          body: "از آرژیوا روی اندروید و دسکتاپ تا استفاده از سنسور ژیروسکوپ و موتور صدا در ببری خان، کد کاتلین هسته پایدار هر دو سیستم است.",
          tags: ["KMP + Compose", "TDLib", "ژیروسکوپ", "AudioTrack"],
        },
      ],
      relatedEyebrow: "منبع‌باز",
      relatedTitle: "آرژیوا روی چهار سیستم‌عامل",
      relatedBody: "ساختار کامل کاتلین مالتی‌پلتفرم و چهار سند تصمیم معماری را در صفحه آرژیوا ببینید.",
      relatedPrimary: { label: "مشاهده صفحه آرژیوا ←", href: "/fa/projects/arzhiva/" },
      backLabel: "بازگشت به بخش برنامه‌نویسی",
    },
    "architecture-backend-ai": {
      key: "architecture-backend-ai",
      pillar: "dev",
      metaTitle: "معماری نرم‌افزار و مهندسی نرم‌افزار | دیتابیس و سرور — عرفان هیتا",
      metaDescription:
        "اصول مهندسی و معماری نرم‌افزار، طراحی دیتابیس، رمزنگاری AES-256-GCM، سرویس‌های FastAPI، مدیریت سرور لینوکس و تست خودکار اثر عرفان هیتا.",
      path: "/fa/developer/architecture-backend-ai/",
      altPath: "/developer/architecture-backend-ai/",
      parentHref: "/fa/developer/",
      parentLabel: "برنامه‌نویسی",
      crumb: "معماری نرم‌افزار",
      eyebrow: "معماری · هسته سیستم",
      h1: "مرزبندی شفاف ماژول‌ها و پایداری قابل‌آزمون.",
      lead: "معماری خوب اجازه می‌دهد لایه شبکه یا ذخیره‌سازی تغییر کند بی‌آنکه هسته برنامه آسیب ببیند. تصمیم‌های کلیدی را مستند می‌کنم و رفتار کد را با تست واحد تایید می‌کنم.",
      primaryCta: { label: "بررسی معماری آرژیوا ←", href: "/fa/projects/arzhiva/" },
      secondaryCta: { label: "بررسی سیستم سرپتکت ←", href: "/fa/projects/serptect/" },
      blocks: [
        {
          eyebrow: "۰۱ · داده و امنیت",
          heading: "رمزنگاری سمت کاربر و ایندکس محلی",
          body: "آرژیوا بخش رمزنگاری قطعات فایل، ارتباط TDLib، دیتابیس Room و سرویس WebDAV را با مرزهای مشخص و ۱۰۰ تست خودکار جدا کرده است.",
          tags: ["AES-256-GCM", "۴ سند ADR", "Room DB", "WebDAV"],
        },
        {
          eyebrow: "۰۲ · بک‌اند پایتون",
          heading: "پلتفرم FastAPI و پایپ‌لاین تست",
          body: "سرپتکت با ۲۲۶ ماژول پایتون، ۹۵ مسیر وب و ۳۱۵ تست خودکار ساختار پروژه‌های فنی را پایدار نگه می‌دارد.",
          tags: ["FastAPI", "SQLite", "۳۱۵ تست", "تست خودکار"],
        },
      ],
      relatedEyebrow: "همکاری",
      relatedTitle: "نیاز به طراحی معماری یا ابزار اختصاصی دارید؟",
      relatedBody: "برای ساخت اپلیکیشن یا طراحی سیستم سئو تکنیکال مستقیماً پیام بدهید.",
      relatedPrimary: { label: "تماس مستقیم ←", href: "/fa/contact/" },
      backLabel: "بازگشت به بخش برنامه‌نویسی",
    },
  },
};

export const CASE_STUDIES: Record<Lang, { metaTitle: string; metaDescription: string; h1: string; lead: string; items: CaseStudyEntry[] }> = {
  en: {
    metaTitle: "Technical SEO & Software Case Studies — Erfan Hita",
    metaDescription:
      "Real engineering case studies from erfanhita.com: SERP collision identity audit, 34-page bilingual architecture, SerpTect & ARZHIVA system builds.",
    h1: "Verified Engineering & SEO Case Studies",
    lead: "Every case study here documents actual technical decisions executed on live products—never fabricated client percentages.",
    items: [
      {
        eyebrow: "Identity & Brand SERP · Live Project",
        title: "Resolving a Name Collision Before Writing Code on erfanhita.com",
        summary:
          "Phase 1 SERP inspection showed that Erfan's legal name collided with heavily indexed medical/personal entities on Google. Locking the domain, GitHub handle, and bilingual brand entity to 'Erfan Hita' ('عرفان هیتا') created a clean zero-collision SERP target across English and Persian.",
        findings: [
          "Exact 1:1 alignment between brand entity, erfanhita.com, and github.com/erfanhita",
          "34-page reciprocal EN + /fa/ architecture verified with zero cannibalization",
          "Strict pre-launch noindex + ArvanCloud CDN setup for dual Iran and global reliability",
        ],
        linkLabel: "Read Full SerpTect Architecture →",
        linkHref: "/projects/serptect/",
        pillar: "seo",
      },
      {
        eyebrow: "Multi-Platform Crypto Architecture · Open Source",
        title: "Scaling ARZHIVA to 839 Kotlin Files & 4 OS Targets Without Duplicating Core Logic",
        summary:
          "By isolating chunk encryption (AES-256-GCM), TDLib orchestration, and Room indexing inside shared Kotlin Multiplatform source sets—and recording four key tradeoffs as ADRs—the app ships cleanly on Android, Windows, Linux, and macOS.",
        findings: [
          "100 passing unit tests covering core crypto and storage pipelines",
          "Zero-knowledge transport guarantees files never touch servers unencrypted",
          "Desktop WebDAV bridge built over shared mobile core",
        ],
        linkLabel: "Inspect ARZHIVA Breakdown →",
        linkHref: "/projects/arzhiva/",
        pillar: "dev",
      },
    ],
  },
  fa: {
    metaTitle: "نمونه کار سئو و مطالعات موردی مهندسی نرم‌افزار — عرفان هیتا",
    metaDescription:
      "گزارش واقعی از پروژه‌های اجراشده توسط عرفان هیتا: حل تداخل هویت برندی در SERP گوگل، معماری ۳۴ صفحه‌ای دوزبانه و ساختار فنی آرژیوا و سرپتکت.",
    h1: "مطالعات موردی واقعی در سئو و نرم‌افزار",
    lead: "این گزارش‌ها بر اساس تصمیم‌های فنی واقعی در پروژه‌های خود من نوشته شده‌اند؛ بدون اعداد ساختگی یا درصدهای تبلیغاتی.",
    items: [
      {
        eyebrow: "سئو هویت برند · پروژه زنده",
        title: "رفع تداخل نام در گوگل و طراحی معماری ۳۴ صفحه‌ای erfanhita.com",
        summary:
          "در بررسی اولیه صفحه نتایج گوگل مشخص شد نام شناسنامه‌ای من با نتایج غیرمرتبط تداخل سنگین دارد. با قفل کردن نام یکپارچه «عرفان هیتا» روی دامنه، گیت‌هاب و ساختار ۳۴ صفحه‌ای دوزبانه، مسیر برندسازی و سئو از پایه بدون کنیبالیزیشن بسته شد.",
        findings: [
          "انطباق ۱ به ۱ نام برند، دامنه erfanhita.com و پروفایل گیت‌هاب",
          "طراحی ۳۴ صفحه هم‌ارز فارسی و انگلیسی با تگ‌های دقیق hreflang",
          "استقرار روی GitHub Pages و CDN ابرآروان برای دسترسی پایدار از ایران و جهان",
        ],
        linkLabel: "مشاهده سیستم سرپتکت ←",
        linkHref: "/fa/projects/serptect/",
        pillar: "seo",
      },
      {
        eyebrow: "معماری چندسکویی · منبع‌باز",
        title: "نگهداشت ۸۳۹ فایل کاتلین و اجرای آرژیوا روی ۴ سیستم‌عامل با یک هسته مشترک",
        summary:
          "با جدا کردن لایه رمزنگاری AES-256-GCM، ارتباط TDLib و ایندکس Room در سورس مشترک Kotlin Multiplatform، یک کدبیس واحد هم اندروید و هم نسخه‌های دسکتاپ ویندوز، لینوکس و مک را پشتیبانی می‌کند.",
        findings: [
          "۱۰۰ تست خودکار موفق برای تایید منطق رمزنگاری و ذخیره‌سازی",
          "ثبت ۴ تصمیم معماری (ADR) درون مخزن منبع‌باز",
          "پشتیبانی از دسترسی WebDAV در دسکتاپ روی هسته مشترک",
        ],
        linkLabel: "بررسی صفحه آرژیوا ←",
        linkHref: "/fa/projects/arzhiva/",
        pillar: "dev",
      },
    ],
  },
};

export const BLOG_COPY: Record<Lang, { metaTitle: string; metaDescription: string; h1: string; lead: string; slots: ArticleSlot[] }> = {
  en: {
    metaTitle: "Blog — Technical SEO & Software Engineering Notes — Erfan Hita",
    metaDescription:
      "Upcoming engineering notes and deep technical articles on crawling, 21-field URL architecture, Kotlin Multiplatform, and Flutter by Erfan Hita.",
    h1: "Engineering & SEO Notes",
    lead: "I publish one deep technical write-up every 4–6 weeks once foundation product releases ship—each grounded in actual code, real crawls, and honest benchmarks.",
    slots: [
      {
        pillar: "seo",
        eyebrow: "Planned Essay · Technical SEO",
        title: "Designing a 21-Field Bilingual Site Blueprint Without Cannibalization",
        summary:
          "Why flat keyword sheets fail on dual-language sites, and how SerpTect models parent-child ownership before touching templates.",
        status: "In Preparation",
        href: "/projects/serptect/",
        linkLabel: "Inspect SerpTect While Waiting →",
      },
      {
        pillar: "dev",
        eyebrow: "Planned Essay · Multi-Platform",
        title: "Practical TDLib Chunk Encryption Inside Kotlin Multiplatform",
        summary:
          "Notes from writing 839 Kotlin files and 4 ADRs for ARZHIVA across Android, Windows, Linux, and macOS.",
        status: "In Preparation",
        href: "/projects/arzhiva/",
        linkLabel: "Inspect ARZHIVA Breakdown →",
      },
    ],
  },
  fa: {
    metaTitle: "مقالات سئو تکنیکال و مهندسی نرم‌افزار — عرفان هیتا",
    metaDescription:
      "یادداشت‌های فنی عرفان هیتا درباره سئو تکنیکال، معماری ۲۱ ستونی سایت، کاتلین مالتی‌پلتفرم و تجربه انتشار در بازار و مایکت.",
    h1: "یادداشت‌های فنی سئو و مهندسی نرم‌افزار",
    lead: "هر ۴ تا ۶ هفته یک مقاله عمیق بر پایه تجربه‌های واقعی کدنویسی و بررسی فنی سایت‌ها اینجا منتشر می‌شود؛ بدون بازنویسی مطالب تکراری.",
    slots: [
      {
        pillar: "seo",
        eyebrow: "مقاله در دست تدوین · سئو تکنیکال",
        title: "چطور یک نقشه سایت دوزبانه را بدون تداخل کلمات کلیدی معماری کنیم",
        summary:
          "بررسی دقیق خطاهای رایج در سایت‌های دوزبانه فارسی و انگلیسی و شیوه چیدمان ۲۱ ستونی صفحات در سرپتکت.",
        status: "در حال آماده‌سازی",
        href: "/fa/projects/serptect/",
        linkLabel: "مشاهده سیستم سرپتکت ←",
      },
      {
        pillar: "dev",
        eyebrow: "مقاله در دست تدوین · نرم‌افزار",
        title: "چالش‌های واقعی پیاده‌سازی TDLib و رمزنگاری فایل در Kotlin Multiplatform",
        summary:
          "مرور تصمیم‌های معماری و تست‌های پروژه ۸۳۹ فایلی آرژیوا روی موبایل و سه سیستم‌عامل دسکتاپ.",
        status: "در حال آماده‌سازی",
        href: "/fa/projects/arzhiva/",
        linkLabel: "بررسی پروژه آرژیوا ←",
      },
    ],
  },
};

export const ABOUT_COPY: Record<Lang, { metaTitle: string; metaDescription: string; eyebrow: string; h1: string; lead: string; bioHeading: string; bioBody1: string; bioBody2: string; principlesHeading: string; principles: Array<{ title: string; text: string }> }> = {
  en: {
    metaTitle: "About Erfan Hita — Technical SEO Specialist & Software Engineer",
    metaDescription:
      "About Erfan Hita (عرفان هیتا): 50% technical SEO architecture and 50% multi-platform software engineering, based on verifiable shipped tools and products.",
    eyebrow: "About · Erfan Hita",
    h1: "Two halves of the same technical craft.",
    lead: "I work right at the intersection where search architecture meets application engineering—building software that runs reliably on users' devices and websites structured clearly for search engines.",
    bioHeading: "How both sides reinforce each other",
    bioBody1:
      "Understanding compilers, state management, HTTP routing, and browser rendering changes how you audit websites. Instead of handing developers vague SEO checklists, I trace exact bottlenecks in template code, hydration boundaries, canonical rules, and redirect logic.",
    bioBody2:
      "Conversely, running SERP analysis and technical audits shapes how I design digital products—from SerpTect in Python/FastAPI to ARZHIVA in Kotlin Multiplatform, RATA Note in Flutter, and Babri Khan in native Jetpack Compose.",
    principlesHeading: "Operating Standards",
    principles: [
      {
        title: "Honest Status Labels",
        text: "Every project clearly shows whether it is Open Source (ARZHIVA), Public Repo (SerpTect), or Released Closed-Source (RATA Note & Babri Khan).",
      },
      {
        title: "Verifiable Code & Real UI",
        text: "I publish real interface screenshots and accurate line/test counts—never inflated resume buzzwords or mockup dashboards.",
      },
      {
        title: "Zero Cannibalization",
        text: "This site practices the same 34-page bilingual architecture and pre-launch noindex discipline that SerpTect enforces on client projects.",
      },
    ],
  },
  fa: {
    metaTitle: "درباره عرفان هیتا — متخصص سئو تکنیکال و برنامه‌نویس",
    metaDescription:
      "آشنایی با عرفان هیتا: ترکیب سئو تکنیکال و معماری وب با توسعه اپلیکیشن‌های موبایل و دسکتاپ؛ بر پایه محصولات منتشرشده و کدهای واقعی.",
    eyebrow: "درباره من · عرفان هیتا",
    h1: "دو نیمه از یک نگاه مهندسی واحد.",
    lead: "کار من دقیقاً در نقطه اتصال معماری جستجو و مهندسی نرم‌افزار قرار دارد؛ یعنی هم نرم‌افزارهای سریع برای کاربر می‌سازم و هم ساختار وب‌سایت را برای موتورهای جستجو شفاف نگه می‌دارم.",
    bioHeading: "چطور این دو مسیر همدیگر را کامل می‌کنند",
    bioBody1:
      "وقتی خودت کد بنویسی، سئو دیگر حدس زدن نیست. به‌جای نوشتن توصیه‌های مبهم، مشکل را مستقیماً در کد قالب، تفاوت سورس اولیه و DOM رندرشده، ساختار کنونیکال و ریدایرکت‌ها پیدا می‌کنم.",
    bioBody2:
      "از طرف دیگر، عادت تحلیل دقیق داده و رفتار کاربر در گوگل کمک کرده محصولاتی مثل سرپتکت در پایتون، آرژیوا در کاتلین مالتی‌پلتفرم، رتا نوت در فلاتر و بازی ببری خان در Jetpack Compose را مرتب و قابل‌اتکا بسازم.",
    principlesHeading: "اصول کاری من",
    principles: [
      {
        title: "شفافیت کامل در وضعیت پروژه‌ها",
        text: "وضعیت هر سیستم دقیقاً ثبت می‌شود: منبع‌باز با مجوز Apache 2.0 برای آرژیوا، کد عمومی برای سرپتکت و نسخه منتشرشده با سورس خصوصی برای رتا نوت و ببری خان.",
      },
      {
        title: "اسکرین‌شات واقعی و آمار مستند",
        text: "هر عدد، ماژول و تصویر داخل این سایت مستقیماً از پروژه واقعی و خروجی بیلدهای اصلی استخراج شده است.",
      },
      {
        title: "تست‌شده روی سایت خودم",
        text: "ساختار ۳۴ صفحه‌ای همین وب‌سایت با قوانین ۲۱ ستونی سرپتکت چیده شده و تا لحظه تایید نهایی با noindex محافظت می‌شود.",
      },
    ],
  },
};

export interface DirectChannel {
  id: "telegram" | "linkedin" | "email" | "github";
  title: string;
  handle: string;
  subtitle: string;
  href: string;
  external: boolean;
}

export const CONTACT_COPY: Record<Lang, { metaTitle: string; metaDescription: string; eyebrow: string; h1: string; lead: string; nameLabel: string; emailLabel: string; topicLabel: string; topics: string[]; messageLabel: string; submitLabel: string; directHeading: string; directDesc: string; emailAddress: string; githubUrl: string; linkedinUrl: string; telegramUrl: string; channels: DirectChannel[] }> = {
  en: {
    metaTitle: "Contact Erfan Hita — Technical SEO & Software Collaboration",
    metaDescription:
      "Contact Erfan Hita for technical SEO audits, 21-field website architecture, Kotlin Multiplatform, or Flutter software engineering.",
    eyebrow: "Contact · Direct",
    h1: "Start a technical conversation.",
    lead: "For technical SEO audits, site architecture mapping, or software builds in Kotlin Multiplatform and Flutter, send a clear brief below or reach out directly.",
    nameLabel: "Your Name",
    emailLabel: "Email Address",
    topicLabel: "Focus Area",
    topics: [
      "Technical SEO Audit & Architecture",
      "Custom SEO Automation / SerpTect",
      "Kotlin Multiplatform / Android / Flutter Build",
      "Product Collaboration / General Question",
    ],
    messageLabel: "Project Context & Goals",
    submitLabel: "Prepare Message →",
    directHeading: "Direct Channels",
    directDesc:
      "This static form validates locally and opens your prepared email draft without third-party tracking scripts—or message me directly on Telegram or LinkedIn.",
    emailAddress: SOCIAL_PROFILES.email,
    githubUrl: SOCIAL_PROFILES.github,
    linkedinUrl: SOCIAL_PROFILES.linkedin,
    telegramUrl: SOCIAL_PROFILES.telegram,
    channels: [
      {
        id: "telegram",
        title: "Telegram",
        handle: "@Erfan_Hita",
        subtitle: "Fastest reply for direct inquiries & quick scoping",
        href: SOCIAL_PROFILES.telegram,
        external: true,
      },
      {
        id: "linkedin",
        title: "LinkedIn",
        handle: "linkedin.com/in/erfan-hita",
        subtitle: "Professional profile, background & collaboration",
        href: SOCIAL_PROFILES.linkedin,
        external: true,
      },
      {
        id: "email",
        title: "Direct Email",
        handle: SOCIAL_PROFILES.email,
        subtitle: "Detailed project briefs & audit requests",
        href: `mailto:${SOCIAL_PROFILES.email}`,
        external: false,
      },
      {
        id: "github",
        title: "GitHub",
        handle: "github.com/erfanhita",
        subtitle: "Public repositories & open-source engineering",
        href: SOCIAL_PROFILES.github,
        external: true,
      },
    ],
  },
  fa: {
    metaTitle: "تماس با عرفان هیتا — مشاوره سئو تکنیکال و توسعه نرم‌افزار",
    metaDescription:
      "ارتباط مستقیم با عرفان هیتا برای ممیزی سئو تکنیکال، طراحی معماری سایت، توسعه اپلیکیشن کاتلین و فلاتر یا همکاری فنی.",
    eyebrow: "تماس مستقیم",
    h1: "گفتگو درباره پروژه یا ممیزی فنی.",
    lead: "برای بررسی ساختار سئو تکنیکال سایت، طراحی معماری ۲۱ ستونی یا همکاری در ساخت اپلیکیشن‌های کاتلین و فلاتر، جزئیات زیر را ارسال کنید یا از راه‌های مستقیم پیام بدهید.",
    nameLabel: "نام شما",
    emailLabel: "ایمیل پاسخ‌گو",
    topicLabel: "موضوع همکاری",
    topics: [
      "ممیزی سئو تکنیکال و معماری سایت",
      "اتوماسیون سئو و سیستم سرپتکت",
      "توسعه اپلیکیشن فلاتر یا کاتلین مالتی‌پلتفرم",
      "سایر پرسش‌ها و همکاری فنی",
    ],
    messageLabel: "توضیح کوتاه درباره نیاز پروژه",
    submitLabel: "آماده‌سازی پیام ←",
    directHeading: "راه‌های ارتباط مستقیم",
    directDesc:
      "این فرم استاتیک اطلاعات را روی مرورگر خودتان آماده می‌کند و می‌توانید بدون واسطه از طریق تلگرام، لینکدین یا ایمیل پیام بدهید.",
    emailAddress: SOCIAL_PROFILES.email,
    githubUrl: SOCIAL_PROFILES.github,
    linkedinUrl: SOCIAL_PROFILES.linkedin,
    telegramUrl: SOCIAL_PROFILES.telegram,
    channels: [
      {
        id: "telegram",
        title: "تلگرام",
        handle: "@Erfan_Hita",
        subtitle: "سریع‌ترین مسیر برای پیام مستقیم و هماهنگی اولیه",
        href: SOCIAL_PROFILES.telegram,
        external: true,
      },
      {
        id: "linkedin",
        title: "لینکدین",
        handle: "linkedin.com/in/erfan-hita",
        subtitle: "پروفایل حرفه‌ای، سوابق و ارتباط کاری",
        href: SOCIAL_PROFILES.linkedin,
        external: true,
      },
      {
        id: "email",
        title: "ایمیل مستقیم",
        handle: SOCIAL_PROFILES.email,
        subtitle: "ارسال جزئیات فنی پروژه و درخواست ممیزی",
        href: `mailto:${SOCIAL_PROFILES.email}`,
        external: false,
      },
      {
        id: "github",
        title: "گیت‌هاب",
        handle: "github.com/erfanhita",
        subtitle: "کدهای عمومی و پروژه‌های منبع‌باز",
        href: SOCIAL_PROFILES.github,
        external: true,
      },
    ],
  },
};
