export type ParagraphChunk = string | { label: string; href: string };

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: ParagraphChunk[][];
  bullets?: string[];
  codeBlock?: {
    caption: string;
    code: string;
  };
  table?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
}

export interface ArticleFaqItem {
  q: string;
  a: string;
}

export interface FullArticleData {
  slug: string;
  lang: "en" | "fa";
  pillar: "seo" | "dev";
  path: string;
  altPath: string;
  metaTitle: string;
  metaDescription: string;
  breadcrumbLabel: string;
  eyebrow: string;
  h1: string;
  lead: string;
  publishedDate: string;
  updatedDate: string;
  readingTime: string;
  tldrHeading: string;
  tldrPoints: string[];
  sections: ArticleSection[];
  faq: ArticleFaqItem[];
  nextLinks: Array<{ label: string; href: string }>;
}

export const FULL_ARTICLES: Record<
  "view-source-vs-rendered-dom-audit" | "what-is-flutter-and-when-to-use-it",
  FullArticleData
> = {
  "view-source-vs-rendered-dom-audit": {
    slug: "view-source-vs-rendered-dom-audit",
    lang: "en",
    pillar: "seo",
    path: "/blog/view-source-vs-rendered-dom-audit/",
    altPath: "/fa/blog/",
    metaTitle: "View Source vs Rendered DOM in Technical SEO Audits",
    metaDescription:
      "How inspecting raw HTML against Playwright-rendered DOM exposes missing canonicals, delayed hydration links, and silent indexability traps.",
    breadcrumbLabel: "View Source vs DOM",
    eyebrow: "Technical SEO · Rendering & Auditing",
    h1: "What View Source and Rendered DOM Reveal in Technical SEO Audits",
    lead: "Inspecting live Elements inside Chrome DevTools shows JavaScript-mutated DOM after scripts run, which hides missing markup from the raw server response. Comparing View Source against headless Playwright snapshots inside a technical SEO audit exposes broken canonicals, hidden anchors, and clipped metadata before crawlers drop pages.",
    publishedDate: "2026-12-12",
    updatedDate: "2026-12-12",
    readingTime: "6 min read",
    tldrHeading: "Direct Summary",
    tldrPoints: [
      "View Source reflects exact HTTP response bytes returned at status 200 before any JavaScript runs.",
      "Rendered DOM shows the final Chromium tree after hydration scripts, router effects, and API calls complete.",
      "Delayed canonical tags, click-only cards missing <a href> attributes, and mismatched alternates break crawling quietly.",
      "SerpTect compares both layers across 226 Python modules and catches 585 px title overflows before publishing.",
    ],
    sections: [
      {
        id: "first-response",
        heading: "What Crawlers Actually Receive on the First HTTP Request",
        paragraphs: [
          [
            "Raw HTTP clients fetch plain markup straight from your origin or CDN edge at byte zero. Check any URL with curl or standard browser View Source (Ctrl+U) first. Inspect raw HTML.",
          ],
          [
            "For example, suppose an e-commerce template requests category links through an async JavaScript call that resolves after 400 ms on fast fiber connections yet times out on congested mobile networks. Your laptop renders every anchor cleanly inside DevTools Elements because desktop Chromium finishes that second call.",
          ],
          [
            "Wait budgets tighten during real indexing runs. A plain HTTP crawler parses only the raw HTML returned in the initial status 200 response body, and even render-capable bots queue JavaScript execution separately—leaving delayed pagination links undiscovered at byte zero with 0 outlinks.",
          ],
        ],
        codeBlock: {
          caption: "Baseline HTTP check before opening Chrome Elements",
          code: "curl -sL https://erfanhita.com/seo/ | grep -E '(<title>|canonical|hreflang|<h1)'",
        },
        table: {
          caption: "Comparing initial HTTP View Source against Playwright rendered DOM",
          headers: ["Audit Layer", "HTTP View Source (curl / Scrapy)", "Rendered DOM (DevTools / Playwright)", "Silent Failure Risk"],
          rows: [
            ["Meta & Canonical", "Must ship inside initial <head> bytes", "May update later through effect hooks", "Homepage canonical collapses child routes"],
            ["hreflang Alternates", "Parsed directly from origin markup", "Missed if injected client-side", "Broken bilingual URL mapping"],
            ["Internal Anchors", "Needs real <a href> attributes", "Often wired only via click listeners", "Orphan destinations with 0 inbound links"],
            ["JSON-LD Schema", "Extracted immediately at HTTP 200", "Delayed behind client hydration bundles", "Missing Product, Service, or FAQPage schema"],
            ["Pixel & Copy Audit", "Checks character counts in source HTML", "Measures 580 px title and 920 px limits", "Clipped snippets or layout overlap on mobile"],
          ],
        },
      },
      {
        id: "high-risk-failures",
        heading: "High-Risk Failures: Canonicals, Hreflang, and Delayed Internal Anchors",
        paragraphs: [
          [
            "Three recurring template bugs show up whenever engineering teams inspect React, Vue, or mixed hydration builds using Playwright alongside plain HTTP crawlers. Audit these three upfront.",
          ],
          [
            "First, check client-side canonical overrides. Say you deploy one fallback HTML shell containing <link rel=\"canonical\" href=\"/\"> while client routing swaps href after mount. Bots scoring initial server HTML read every deep product page as a duplicate of your homepage with 0 errors logged on HTTP 200.",
          ],
          [
            "Second, audit standalone pages inside bilingual templates. When you publish an English guide without a matching translation, adding an alternate hreflang pointing at unrelated /fa/ pages confuses crawlers. In our ",
            { label: "Technical SEO Audit Methodology", href: "/seo/technical-audit/" },
            ", single-language posts emit self-referencing canonicals with 0 mismatched alternate tags. Clean rules prevent index waste.",
          ],
          [
            "Third, inspect interactive cards and buttons lacking native <a href> targets. Take a split showcase routed purely through JavaScript click handlers: human visitors glide between screens easily, while automated extractors log 0 internal links until semantic anchor elements wrap every destination.",
          ],
        ],
      },
      {
        id: "serptect-diffing",
        heading: "How SerpTect Automates Dual-Layer Crawl Diffs",
        paragraphs: [
          [
            "Spot-checking View Source by hand across dozens of routes fails as templates evolve between releases. Automate that diff cleanly. You want reproducible checks on every deploy instead of manual guesswork.",
          ],
          [
            "Inside the ",
            { label: "SerpTect Crawling & Architecture Engine", href: "/projects/serptect/" },
            " spanning 226 Python modules, Scrapy fetches raw status codes, 301 and 302 redirect hops, self-canonical tags, and raw word counts. Alongside Scrapy, a Playwright worker renders pages in headless Chromium to check visual overflow, visible copy, and computed heading widths.",
          ],
          [
            "Before deploying erfanhita.com, that exact check audited all 34 paired routes defined in our ",
            { label: "21-field website architecture", href: "/seo/website-architecture/" },
            ". Run reports caught 585 px Persian titles exceeding the 580 px ceiling and detected an llms.txt parser rejection caused by a two-line blockquote header. Recorded metrics from that audit appear directly inside our ",
            { label: "engineering case studies", href: "/case-studies/" },
            ".",
          ],
        ],
        bullets: [
          "Fetch raw status 200 HTML via curl or Scrapy without client scripts running.",
          "Render the identical URL in headless Chromium via Playwright after networkidle completes.",
          "Compare canonical URLs, <h1> headings, JSON-LD types, and internal <a href> counts automatically.",
          "Check computed title width limits (580 px) and parse llms.txt syntax cleanly before launch.",
        ],
      },
      {
        id: "astro-static-baseline",
        heading: "Why Static-First Astro Builds Avoid Hydration SEO Debt",
        paragraphs: [
          [
            "Sending 250 KiB of runtime JavaScript to paint plain headings and editorial paragraphs creates avoidable fragility. Ship plain HTML first.",
          ],
          [
            "Astro compiles all 36 routes on this portfolio in 976 ms, inlines core CSS directly, and keeps cold mobile transfers at 459 KiB across 18 requests. Navigation anchors, Schema.org entities, and FAQ sections live directly inside static server markup.",
          ],
          [
            "That means View Source and DevTools match identically at millisecond zero. Interactive GSAP motion enhances transitions without hiding content, canonical links, or structured metadata behind hydration timers.",
          ],
        ],
      },
    ],
    faq: [
      {
        q: "Does Chrome DevTools Inspect show the same HTML that Googlebot sees first?",
        a: "No. Chrome DevTools Elements shows the live DOM after JavaScript execution, whereas View Source and HTTP crawlers first read raw markup sent by the server before scripts run.",
      },
      {
        q: "How do I check if a page hides internal links inside JavaScript click handlers?",
        a: "Disable JavaScript or run curl on the URL and inspect raw <a href> tags. Any card relying only on click handlers without semantic anchor URLs fails initial link discovery.",
      },
      {
        q: "When do you need Playwright alongside raw View Source checks?",
        a: "You need Playwright to catch client-injected overlays, responsive layout overflow across 375 px mobile and 1440 px desktop screens, and rendered pixel widths exceeding 580 px.",
      },
    ],
    nextLinks: [
      { label: "Technical SEO Pillar →", href: "/seo/" },
      { label: "Request an Architecture Audit →", href: "/contact/" },
    ],
  },

  "what-is-flutter-and-when-to-use-it": {
    slug: "what-is-flutter-and-when-to-use-it",
    lang: "fa",
    pillar: "dev",
    path: "/fa/blog/what-is-flutter-and-when-to-use-it/",
    altPath: "/blog/",
    metaTitle: "فلاتر چیست و چه زمانی انتخاب درستی است؟ (تجربه واقعی)",
    metaDescription:
      "فلاتر چیست؟ بررسی معماری BLoC و Hive در ساخت اپلیکیشن‌های آفلاین، مقایسه صادقانه با Kotlin Multiplatform و نکات اجرایی.",
    breadcrumbLabel: "فلاتر چیست",
    eyebrow: "توسعه نرم‌افزار · فلاتر و کراس‌پلتفرم",
    h1: "فلاتر چیست و کجا واقعاً از کاتلین مالتی‌پلتفرم بهتر عمل می‌کند؟",
    lead: "فلاتر (Flutter) یک فریم‌ورک متن‌باز از گوگل است که با زبان دارت (Dart) کار می‌کند و به توسعه‌دهنده اجازه می‌دهد از یک کد مشترک برای ساخت رابط کاربری اندروید، آی‌اواس، وب و دسکتاپ خروجی بگیرد. برای پاسخ دقیق به اینکه فلاتر کجا انتخاب درستی است، معماری آن را مستقیم کنار سه پروژه واقعی خود یعنی رتا نوت، آرژیوا و ببری خان مقایسه می‌کنم.",
    publishedDate: "2026-12-12",
    updatedDate: "2026-12-12",
    readingTime: "۷ دقیقه مطالعه",
    tldrHeading: "پاسخ کوتاه و کاربردی",
    tldrPoints: [
      "فلاتر تمام رابط کاربری را مستقیم با موتور گرافیکی Impeller و Skia رسم می‌کند و ظاهر برنامه در گوشی‌های قدیمی و جدید اندروید یکسان می‌ماند.",
      "در اپلیکیشن دوزبانه رتا نوت (v1.5.0+10)، ترکیب فلاتر با الگوی BLoC و دیتابیس محلی Hive امکان ثبت فوری و آفلاین یادداشت‌ها را با تقویم شمسی و میلادی فراهم کرده است.",
      "وقتی هدف پروژه اشتراک‌گذاری منطق رمزنگاری، فایل سیستم یا دسکتاپ روی ویندوز، لینوکس و مک باشد، کاتلین مالتی‌پلتفرم (Kotlin Multiplatform) مانند ساختار ۸۳۹ فایلی آرژیوا انعطاف بیشتری می‌دهد.",
    ],
    sections: [
      {
        id: "flutter-rendering",
        heading: "هسته رندر فلاتر و تفاوت آن با ویجت‌های نیتیو سیستم‌عامل",
        paragraphs: [
          [
            "فلاتر (Flutter) یک فریم‌ورک متن‌باز از گوگل برای ساخت اپلیکیشن‌های کراس‌پلتفرم با زبان دارت (Dart) است. تفاوت اصلی فلاتر با فریم‌ورک‌های قدیمی در روش نمایش صفحه دیده می‌شود. بسیاری از ابزارهای کراس‌پلتفرم قدیمی، دستورات را از طریق یک پل جاوااسکریپت به ویجت‌های نیتیو سیستم‌عامل (Native Widgets) می‌فرستادند، اما موتور گرافیکی Impeller و Skia در فلاتر تمام دکمه‌ها، فهرست‌ها و متن‌ها را مستقیم روی Canvas اختصاصی ترسیم می‌کند.",
          ],
          [
            "نتیجه این معماری در اپلیکیشن‌های فارسی و دوزبانه کاملاً ملموس است. وقتی کاربر زبان برنامه را میان چیدمان راست‌به‌چپ (RTL) فارسی و چپ‌به‌راست (LTR) انگلیسی تغییر می‌دهد، چیدمان دکمه‌ها و تراز متون میان گوشی‌های مختلف اندروید یکسان می‌ماند و از ظاهر پیش‌فرض سیستم‌عامل آسیب نمی‌بیند.",
          ],
        ],
      },
      {
        id: "flutter-vs-kmp",
        heading: "مقایسه عملی فلاتر با کاتلین مالتی‌پلتفرم بر اساس پروژه واقعی",
        paragraphs: [
          [
            "انتخاب ابزار نباید بر اساس تعصب یا تبلیغات انجام شود. در کدهای واقعی خود برای هر محصول، مسیر متفاوتی بر اساس نیاز سخت‌افزاری و پلتفرم انتخاب کرده‌ام. این انتخاب در ",
            { label: "تجربه واقعی ساخت رتا نوت با فلاتر", href: "/fa/projects/rata-note/" },
            " با نسخه v1.5.0+10، در ",
            { label: "پروژه منبع‌باز آرژیوا (ARZHIVA)", href: "/fa/projects/arzhiva/" },
            " با کاتلین مالتی‌پلتفرم (Kotlin Multiplatform) و در ",
            { label: "بازی اندرویدی ببری خان", href: "/fa/projects/babri-khan/" },
            " با کاتلین بومی و Jetpack Compose نسخه v1.2.0 آزموده شده است. مقایسه فنی این سه ساختار به این صورت است:",
          ],
        ],
        table: {
          caption: "مقایسه مهندسی فلاتر، کاتلین مالتی‌پلتفرم و اندروید نیتیو در سه محصول واقعی",
          headers: ["معیار فنی", "فلاتر (رتا نوت v1.5.0+10)", "کاتلین مالتی‌پلتفرم (آرژیوا v1.0.0)", "اندروید نیتیو (ببری خان v1.2.0)"],
          rows: [
            ["زبان و رابط کاربری", "Dart و رندر اختصاصی Flutter", "Kotlin و Compose Multiplatform", "Kotlin و Jetpack Compose"],
            ["هدف انتشار", "اندروید دوزبانه در کافه‌بازار و مایکت", "اندروید، ویندوز، لینوکس و مک", "گوشی و تبلت اندروید"],
            ["ذخیره‌سازی داده", "دیتابیس کم‌حجم و سریع Hive", "Room DB و رمزنگاری AES-256-GCM", "منبع داده محلی و بسته‌های موضوعی"],
            ["ارتباط با سیستم‌عامل", "Platform Channels", "دسترسی مستقیم به JNI و سرویس محلی WebDAV", "کنترل مستقیم ژیروسکوپ و موتور صوتی AudioTrack"],
            ["مزیت اصلی", "سرعت ساخت رابط کاربری و یکپارچگی RTL", "اشتراک‌گذاری منطق سنگین بین موبایل و دسکتاپ", "تأخیر پایین صدا، کنترل حسگر و حجم نصبی کمتر"],
          ],
        },
      },
      {
        id: "bloc-hive",
        heading: "مدیریت وضعیت با BLoC و نگهداری داده آفلاین در Hive",
        paragraphs: [
          [
            "در صفحه تخصصی ",
            { label: "برنامه‌نویسی فلاتر و کراس‌پلتفرم", href: "/fa/developer/flutter-cross-platform/" },
            " توضیح داده‌ام که مشکل بیشتر پروژه‌های موبایلی پس از بزرگ شدن کد، درهم‌تنیدگی رابط کاربری و منطق ذخیره داده است. برای جلوگیری از این مشکل در رتا نوت، از الگوی مدیریت وضعیت BLoC (Business Logic Component) همراه با دیتابیس محلی Hive (Key-Value) استفاده کردم.",
          ],
          [
            "الگوی BLoC رویدادهای کاربر مانند ویرایش متن در ویرایشگر Quill، تغییر وضعیت یادداشت به انجام‌شده یا شروع تایمر پومودورو (Pomodoro) را در جریان‌های جداگانه پردازش می‌کند و فقط وضعیت نهایی را به لایه نمایش می‌فرستد. دیتابیس Hive نیز داده‌ها را به‌صورت باینری روی حافظه داخلی گوشی ذخیره می‌کند و خواندن یادداشت‌ها بدون وابستگی به اینترنت انجام می‌شود. کاربر حتی پس از تغییر زبان برنامه از انگلیسی به فارسی، تبدیل تقویم میلادی به شمسی را در فهرست یادداشت‌ها به‌صورت فوری می‌بیند.",
          ],
        ],
        bullets: [
          "جدا ماندن منطق تجاری و تاریخ‌گذاری شمسی و میلادی از کدهای صفحه نمایش",
          "ذخیره‌سازی آفلاین یادداشت‌ها، فهرست کارها و خروجی PDF روی حافظه دستگاه بدون نیاز به سرور",
          "تغییر آنی جهت راست‌به‌چپ و چپ‌به‌راست هنگام جابه‌جایی زبان کاربر بین فارسی و انگلیسی",
          "امکان تست مستقل منطق حالت‌ها پیش از بیلد نسخه نهایی کافه‌بازار و مایکت",
        ],
      },
      {
        id: "when-to-choose",
        heading: "چه پروژه‌ای را با فلاتر بسازیم و چه زمانی سراغ گزینه دیگر برویم؟",
        paragraphs: [
          [
            "وقتی پروژه در کنار اندروید روی ویندوز، لینوکس و مک اجرا می‌شود و باید کد رمزنگاری یا ارتباط مستقیم با سرویس‌های محلی را به اشتراک بگذارد، کاتلین مالتی‌پلتفرم گزینه دقیق‌تری است. همچنین برای بازی‌ها و برنامه‌هایی که به کنترل لحظه‌ای حسگر ژیروسکوپ، صدای بدون تاخیر و حجم نصبی کم نیاز دارند، توسعه نیتیو با Jetpack Compose نتیجه بهتری می‌دهد.",
          ],
          [
            "پیش از تصمیم‌گیری در بخش ",
            { label: "توسعه نرم‌افزار", href: "/fa/developer/" },
            "، نوع تعامل برنامه با سخت‌افزار و پلتفرم‌های هدف را مشخص کنید. فلاتر زمانی نتیجه سریع‌تر و هزینه نگهداری کمتری به شما می‌دهد که شرایط زیر را در پروژه داشته باشید:",
          ],
        ],
        bullets: [
          "هدف اصلی پروژه انتشار هم‌زمان روی اندروید و آی‌اواس با رابط کاربری اختصاصی و یکسان است.",
          "اپلیکیشن به ابزارهای بهره‌وری، محتوا، فروشگاه یا مدیریت آفلاین داده تکیه دارد و نیازمند فرم‌ها و انیمیشن‌های روان است.",
          "پشتیبانی دقیق از تایپوگرافی فارسی، تقویم جلالی و جابه‌جایی سریع میان دو زبان اهمیت بالایی دارد.",
        ],
      },
    ],
    faq: [
      {
        q: "آیا فلاتر برای ساخت اپلیکیشن فارسی و دوزبانه انتخاب مطمئنی است؟",
        a: "بله، موتور رندر فلاتر چیدمان راست‌به‌چپ (RTL) و فونت‌های فارسی را یکپارچه ترسیم می‌کند و نسخه دوزبانه رتا نوت با تقویم شمسی و میلادی بدون ناهماهنگی روی گوشی‌های مختلف اندروید کار می‌کند.",
      },
      {
        q: "چه زمانی کاتلین مالتی‌پلتفرم به جای فلاتر منطقی‌تر است؟",
        a: "وقتی پروژه علاوه بر موبایل روی دسکتاپ اجرا می‌شود و به اشتراک‌گذاری کدهای سنگین رمزنگاری، ارتباط با کتابخانه‌های C و شبکه محلی مانند سرور WebDAV نیاز دارد، کاتلین مالتی‌پلتفرم انتخاب دقیق‌تری است.",
      },
      {
        q: "چرا در اپلیکیشن‌های آفلاین فلاتر از ترکیب BLoC و Hive استفاده می‌شود؟",
        a: "الگوی BLoC لایه منطق را از رابط کاربری جدا نگه می‌دارد و دیتابیس Hive اطلاعات کاربر را به‌صورت مستقیم و سریع روی حافظه محلی ذخیره می‌کند تا برنامه بدون اینترنت هم بدون تأخیر کار کند.",
      },
    ],
    nextLinks: [
      { label: "توسعه نرم‌افزار و معماری ←", href: "/fa/developer/" },
      { label: "تماس و مشاوره پروژه ←", href: "/fa/contact/" },
    ],
  },
};
