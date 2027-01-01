import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

let activeCleanup: (() => void) | null = null;

export function destroyPageMotion(): void {
  if (activeCleanup) {
    activeCleanup();
    activeCleanup = null;
  }
}

export function initPageMotion(): void {
  destroyPageMotion();

  const ac = new AbortController();
  const { signal } = ac;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const isRtl = document.documentElement.dir === "rtl";
  const dirSign = isRtl ? -1 : 1;
  const mainEl = document.querySelector<HTMLElement>("main[data-page-motion]");
  const mode = mainEl?.dataset.pageMotion || "default";

  const cleanups: Array<() => void> = [];
  const registerCleanup = (fn: () => void) => cleanups.push(fn);

  /* 1. Liquid Glass fingertip press ripple (all pages) */
  if (!reduced) {
    document.querySelectorAll<HTMLElement>("[data-glass-press]").forEach((el) => {
      el.addEventListener(
        "pointerdown",
        (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          el.style.setProperty("--rx", `${e.clientX - r.left}px`);
          el.style.setProperty("--ry", `${e.clientY - r.top}px`);
          el.classList.remove("is-rippling");
          void el.offsetWidth;
          el.classList.add("is-rippling");
          window.setTimeout(() => el.classList.remove("is-rippling"), 460);
        },
        { signal }
      );
    });
  }

  /* 2. 3-Card Stacked Floating Drawer (all pages) */
  const openBtn = document.querySelector<HTMLElement>("[data-menu-open]");
  const closeBtn = document.querySelector<HTMLElement>("[data-menu-close]");
  const drawer = document.getElementById("lusion-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  const outsideRegions = [
    document.querySelector<HTMLElement>(".lusion-header"),
    document.querySelector<HTMLElement>("main"),
    document.querySelector<HTMLElement>(".site-footer"),
  ].filter((el): el is HTMLElement => el !== null);

  if (openBtn && drawer && backdrop) {
    const setOpen = (on: boolean, restoreFocus = false) => {
      const wasOpen = drawer.classList.contains("open");
      drawer.classList.toggle("open", on);
      backdrop.classList.toggle("open", on);
      drawer.setAttribute("aria-hidden", String(!on));
      openBtn.setAttribute("aria-expanded", String(on));
      outsideRegions.forEach((el) => {
        el.inert = on;
      });
      if (on && closeBtn) closeBtn.focus();
      else if (!on && wasOpen && restoreFocus) openBtn.focus();
    };
    openBtn.addEventListener("click", () => setOpen(true), { signal });
    closeBtn?.addEventListener("click", () => setOpen(false, true), { signal });
    backdrop.addEventListener("click", () => setOpen(false, true), { signal });
    drawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => setOpen(false, false), { signal });
    });
    document.addEventListener(
      "keydown",
      (e) => {
        if (!drawer.classList.contains("open")) return;
        if (e.key === "Escape") {
          e.preventDefault();
          setOpen(false, true);
          return;
        }
        if (e.key === "Tab") {
          const focusables = Array.from(
            drawer.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
            )
          );
          if (!focusables.length) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      },
      { signal }
    );
    registerCleanup(() => {
      outsideRegions.forEach((el) => {
        el.inert = false;
      });
    });
  }

  /* 3. Email copy triggers (drawer + homepage void + anywhere else) */
  const copyMsg = document.getElementById("copy-msg");
  let copyTimer: number | undefined;
  document.querySelectorAll<HTMLButtonElement>("[data-copy-trigger]").forEach((btn) => {
    const defaultText = btn.textContent || "";
    btn.addEventListener(
      "click",
      async () => {
        const email = btn.dataset.email || "erfan.hita@gmail.com";
        try {
          await navigator.clipboard.writeText(email);
        } catch {
          // Clipboard fallback ignored if blocked by permissions
        }
        btn.classList.add("is-copied");
        const ok = btn.dataset.ok || "Copied";
        if (copyMsg) copyMsg.textContent = ok;
        if (btn.classList.contains("drawer-copy-btn")) btn.textContent = ok;
        window.clearTimeout(copyTimer);
        copyTimer = window.setTimeout(() => {
          btn.classList.remove("is-copied");
          if (copyMsg) copyMsg.textContent = "";
          if (btn.classList.contains("drawer-copy-btn")) btn.textContent = defaultText;
        }, 2400);
      },
      { signal }
    );
  });
  registerCleanup(() => {
    if (copyTimer) window.clearTimeout(copyTimer);
  });

  /* 4. Back-to-top pill */
  document.querySelector<HTMLElement>("[data-scroll-top]")?.addEventListener(
    "click",
    () => window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }),
    { signal }
  );

  /* 5. Interactive Screen Switchers + Adaptive Mat Mode (Homepage Rata Dark ↔ Light) */
  document.querySelectorAll<HTMLElement>("[data-switcher-root]").forEach((root) => {
    const img = root.querySelector<HTMLImageElement>("[data-switch-target]");
    const mat = root.querySelector<HTMLElement>(".work-mat");
    const btns = Array.from(root.querySelectorAll<HTMLButtonElement>(".seg-btn"));
    if (!img || !btns.length) return;

    btns.forEach((btn) => {
      btn.addEventListener(
        "click",
        () => {
          btns.forEach((b) => {
            const on = b === btn;
            b.classList.toggle("is-active", on);
            b.setAttribute("aria-selected", String(on));
          });
          if (btn.dataset.mat && mat) {
            mat.setAttribute("data-mat-mode", btn.dataset.mat);
          }
          const nextSrc = btn.dataset.src;
          const nextAlt = btn.dataset.alt || img.alt;
          if (!nextSrc || img.getAttribute("src") === nextSrc) return;
          if (!reduced) {
            img.classList.add("is-swapping");
            window.setTimeout(() => {
              img.removeAttribute("srcset");
              img.src = nextSrc;
              img.alt = nextAlt;
              img.classList.remove("is-swapping");
            }, 150);
          } else {
            img.removeAttribute("srcset");
            img.src = nextSrc;
            img.alt = nextAlt;
          }
        },
        { signal }
      );
    });
  });

  /* 5b. Interactive Service Page Widgets (Business-Type Showcase + SEO/Coding Boundary) */
  document.querySelectorAll<HTMLElement>("[data-biz-showcase]").forEach((showcase) => {
    const tabs = Array.from(showcase.querySelectorAll<HTMLButtonElement>("[data-biz-tab]"));
    const panels = Array.from(showcase.querySelectorAll<HTMLElement>("[data-biz-panel]"));
    tabs.forEach((tab) => {
      tab.addEventListener(
        "click",
        () => {
          const target = tab.dataset.bizTab || "corporate";
          showcase.dataset.bizActive = target;
          tabs.forEach((b) => {
            const on = b === tab;
            b.classList.toggle("is-active", on);
            b.setAttribute("aria-selected", String(on));
          });
          panels.forEach((p) => {
            p.classList.toggle("is-active", p.dataset.bizPanel === target);
          });
        },
        { signal }
      );
    });
  });

  document.querySelectorAll<HTMLElement>("[data-boundary-board]").forEach((board) => {
    const tabs = Array.from(board.querySelectorAll<HTMLButtonElement>("[data-boundary-tab]"));
    const panels = Array.from(board.querySelectorAll<HTMLElement>("[data-boundary-panel]"));
    tabs.forEach((tab) => {
      tab.addEventListener(
        "click",
        () => {
          const target = tab.dataset.boundaryTab || "has-dev";
          board.dataset.devState = target;
          tabs.forEach((b) => {
            const on = b === tab;
            b.classList.toggle("is-active", on);
            b.setAttribute("aria-selected", String(on));
          });
          panels.forEach((p) => {
            p.classList.toggle("is-active", p.dataset.boundaryPanel === target);
          });
        },
        { signal }
      );
    });
  });

  /* 5c. Plain-Persian Monthly Report & SerpTect 3-Tab Proof Switcher */
  document.querySelectorAll<HTMLElement>("[data-report-proof]").forEach((proof) => {
    const tabs = Array.from(proof.querySelectorAll<HTMLButtonElement>("[data-report-tab]"));
    const panels = Array.from(proof.querySelectorAll<HTMLElement>("[data-report-panel]"));
    tabs.forEach((tab) => {
      tab.addEventListener(
        "click",
        () => {
          const target = tab.dataset.reportTab || "monthly-log";
          tabs.forEach((b) => {
            const on = b === tab;
            b.classList.toggle("is-active", on);
            b.setAttribute("aria-selected", String(on));
          });
          panels.forEach((p) => {
            p.classList.toggle("is-active", p.dataset.reportPanel === target);
          });
          ScrollTrigger.refresh();
        },
        { signal }
      );
    });
  });

  /* 5d. Zero-Friction In-Page Quick Audit Form (Telegram + No-VPN Email + 1-Click Copy) */
  document.querySelectorAll<HTMLElement>("[data-quick-audit]").forEach((box) => {
    const form = box.querySelector<HTMLFormElement>("[data-qa-form]");
    const urlInput = box.querySelector<HTMLInputElement>('input[name="siteUrl"]');
    const chips = Array.from(box.querySelectorAll<HTMLButtonElement>("[data-qa-type]"));
    const status = box.querySelector<HTMLElement>("[data-qa-status]");
    const email = box.dataset.email || "erfan.hita@gmail.com";
    if (!form || !urlInput) return;

    let selectedType = "";

    chips.forEach((chip) => {
      chip.addEventListener(
        "click",
        () => {
          const next = chip.dataset.qaType || "";
          const isSame = selectedType === next;
          selectedType = isSame ? "" : next;
          chips.forEach((c) => {
            const on = !isSame && c === chip;
            c.classList.toggle("is-selected", on);
            c.setAttribute("aria-pressed", String(on));
          });
        },
        { signal }
      );
    });

    urlInput.addEventListener(
      "input",
      () => {
        urlInput.removeAttribute("aria-invalid");
        if (status) {
          status.textContent = "";
          status.classList.remove("is-err", "is-ok");
        }
      },
      { signal }
    );

    const setStatus = (msg: string, isErr: boolean) => {
      if (!status) return;
      status.textContent = msg;
      status.classList.toggle("is-err", isErr);
      status.classList.toggle("is-ok", !isErr);
    };

    const getValidatedUrl = (): string | null => {
      const raw = urlInput.value.trim();
      const cleaned = raw.replace(/\s+/g, "");
      if (!cleaned || cleaned.length < 4 || !cleaned.includes(".")) {
        urlInput.setAttribute("aria-invalid", "true");
        urlInput.focus();
        setStatus("لطفاً آدرس دامنه سایت خود را وارد کنید (مثلاً example.ir).", true);
        return null;
      }
      return cleaned;
    };

    const buildMessage = (site: string) => {
      const base = `سلام عرفان، درخواست برآورد هزینه و سفارش خدمات سئو دارم.\nآدرس سایتم: ${site}`;
      return selectedType ? `${base}\nنوع سایت: ${selectedType}` : base;
    };

    const handleAction = async (action: string) => {
      const site = getValidatedUrl();
      if (!site) return;
      const msg = buildMessage(site);

      if (action === "telegram") {
        const tgUrl = `https://t.me/Erfan_Hita?text=${encodeURIComponent(msg)}`;
        setStatus("در حال باز کردن پیام آماده شما در تلگرام...", false);
        window.open(tgUrl, "_blank", "noopener,noreferrer");
      } else if (action === "email") {
        const subj = encodeURIComponent(`درخواست برآورد هزینه سئو — ${site}`);
        const body = encodeURIComponent(msg);
        setStatus(`در حال باز کردن پیش‌نویس ایمیل به ${email}...`, false);
        window.location.href = `mailto:${email}?subject=${subj}&body=${body}`;
      } else if (action === "copy") {
        const copyText = `ایمیل: ${email}\n\n${msg}`;
        try {
          await navigator.clipboard.writeText(copyText);
          setStatus(`متن آماده و ایمیل (${email}) کپی شد.`, false);
        } catch {
          setStatus(`ایمیل مستقیم: ${email} — می‌توانید متن را مستقیم ارسال کنید.`, false);
        }
      }
    };

    form.addEventListener(
      "submit",
      (e) => {
        e.preventDefault();
        void handleAction("telegram");
      },
      { signal }
    );

    box.querySelectorAll<HTMLButtonElement>("[data-qa-action]").forEach((btn) => {
      const act = btn.dataset.qaAction || "";
      if (act === "telegram") return;
      btn.addEventListener(
        "click",
        () => {
          void handleAction(act);
        },
        { signal }
      );
    });
  });

  /* 5e. Progressive Disclosure FAQ Toggle */
  document.querySelectorAll<HTMLButtonElement>("[data-faq-toggle]").forEach((btn) => {
    const band = btn.closest("section");
    const group = band?.querySelector<HTMLElement>("[data-faq-group]");
    if (!group) return;
    btn.addEventListener(
      "click",
      () => {
        const nextExpanded = group.dataset.expanded !== "1";
        group.dataset.expanded = nextExpanded ? "1" : "0";
        btn.setAttribute("aria-expanded", String(nextExpanded));
        btn.textContent = nextExpanded
          ? btn.dataset.labelLess || "بستن پرسش‌های تکمیلی"
          : btn.dataset.labelMore || "مشاهده پرسش‌های بیشتر";
        ScrollTrigger.refresh();
      },
      { signal }
    );
  });

  /* 5f. Interactive 2-Tab Live-Painted Comparison (Google Ads | SEO) */
  const SIM_SCENARIOS: Record<
    string,
    {
      primaryD: string;
      washD: string;
      secondaryD: string;
      secondaryStroke: string;
      secondaryDash: string;
      secondaryOpacity: string;
      primaryStroke: string;
      washFill: string;
      riskOpacity: string;
      cutoffStroke: string;
      cutoffOpacity: string;
      midDot: { cx: string; cy: string; fill: string; stroke: string; sw: string };
      endDot: { cx: string; cy: string; fill: string; pulseFill: string };
      legPrimary: string;
      legPrimarySwatch: string;
      legSec: string;
      legSecSwatch: string;
      callout: string;
      calloutTone: string;
    }
  > = {
    "ads-only": {
      primaryD: "M 80 194 L 118 76 L 460 76 L 484 196 L 784 198",
      washD: "M 80 194 L 118 76 L 460 76 L 484 196 L 784 198 L 784 206 L 80 206 Z",
      secondaryD: "M 80 196 L 468 190 L 784 188",
      secondaryStroke: "#FCA5A5",
      secondaryDash: "4 6",
      secondaryOpacity: "0.52",
      primaryStroke: "url(#simWarnGrad)",
      washFill: "url(#simWarnWash)",
      riskOpacity: "1",
      cutoffStroke: "rgba(248,113,113,0.78)",
      cutoffOpacity: "1",
      midDot: { cx: "468", cy: "76", fill: "#F87171", stroke: "#151310", sw: "2" },
      endDot: { cx: "784", cy: "198", fill: "#EF4444", pulseFill: "rgba(248,113,113,0.36)" },
      legPrimary: "ورودی وابسته به پرداخت مداوم",
      legPrimarySwatch: "linear-gradient(90deg, #7fc2da 52%, #f87171 58%, #ef4444 100%)",
      legSec: "پایه ضعیف سئو (بدون جایگاه طبیعی)",
      legSecSwatch: "#fca5a5",
      callout: "ماه ۴: قطع بودجه ← احتمال سقوط آمار",
      calloutTone: "warn",
    },
    seo: {
      primaryD: "M 80 196 C 180 192, 270 176, 360 142 C 460 104, 600 58, 784 34",
      washD:
        "M 80 196 C 180 192, 270 176, 360 142 C 460 104, 600 58, 784 34 L 784 206 L 80 206 Z",
      secondaryD: "M 80 204 L 784 204",
      secondaryStroke: "rgba(245,223,176,0.36)",
      secondaryDash: "3 7",
      secondaryOpacity: "0.48",
      primaryStroke: "url(#simGoldGrad)",
      washFill: "url(#simGoldWash)",
      riskOpacity: "0",
      cutoffStroke: "rgba(216,179,114,0.34)",
      cutoffOpacity: "0.55",
      midDot: { cx: "468", cy: "102", fill: "#151310", stroke: "#D8B372", sw: "3" },
      endDot: { cx: "784", cy: "34", fill: "#F5DFB0", pulseFill: "rgba(216,179,114,0.34)" },
      legPrimary: "ورودی مستقل و کم‌هزینه‌تر سئو",
      legPrimarySwatch: "linear-gradient(90deg, #a88442, #f5dfb0)",
      legSec: "هزینه بابت هر کلیک: صفر",
      legSecSwatch: "rgba(245,223,176,0.48)",
      callout: "ماه ۳ تا ۶: هزینه جذب مشتری کاهشی و پایدار",
      calloutTone: "gold",
    },
  };

  document.querySelectorAll<HTMLElement>("[data-sim-stage]").forEach((stage) => {
    const tabs = Array.from(stage.querySelectorAll<HTMLButtonElement>("[data-sim-tab]"));
    const panels = Array.from(stage.querySelectorAll<HTMLElement>("[data-sim-panel]"));
    const primary = stage.querySelector<SVGPathElement>("[data-sim-primary]");
    const primaryGlow = stage.querySelector<SVGPathElement>("[data-sim-primary-glow]");
    const wash = stage.querySelector<SVGPathElement>("[data-sim-wash]");
    const secondary = stage.querySelector<SVGPathElement>("[data-sim-secondary]");
    const riskZone = stage.querySelector<SVGRectElement>("[data-sim-risk-zone]");
    const cutoff = stage.querySelector<SVGLineElement>("[data-sim-cutoff]");
    const midDot = stage.querySelector<SVGCircleElement>("[data-sim-mid-dot]");
    const endDot = stage.querySelector<SVGCircleElement>("[data-sim-end-dot]");
    const endPulse = stage.querySelector<SVGCircleElement>("[data-sim-end-pulse]");
    const nib = stage.querySelector<SVGGElement>("[data-sim-nib]");
    const legPrimary = stage.querySelector<HTMLElement>("[data-sim-leg-primary]");
    const legSec = stage.querySelector<HTMLElement>("[data-sim-leg-sec]");
    const swatchPrimary = stage.querySelector<HTMLElement>("[data-sim-swatch-primary]");
    const swatchSec = stage.querySelector<HTMLElement>("[data-sim-swatch-sec]");
    const callout = stage.querySelector<HTMLElement>("[data-sim-callout]");
    if (!primary || !primaryGlow || !wash || !secondary || !nib) return;

    let currentId = stage.dataset.simScenario || "ads-only";
    let rafId = 0;
    let simSamples: Array<{ x: number; y: number; ang: number }> = [];
    let simNibVisible = false;
    let simNibBase = 1.22;

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const setNibVisible = (on: boolean) => {
      if (simNibVisible === on) return;
      simNibVisible = on;
      nib.classList.toggle("is-visible", on);
    };

    const placeNib = (x: number, y: number, ang: number, sc = 1) => {
      nib.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${ang.toFixed(1)}deg) scale(${(simNibBase * sc).toFixed(3)})`;
      setNibVisible(true);
    };

    const runPaint = (durationMs: number) => {
      cancelAnimationFrame(rafId);
      const len = primary.getTotalLength();
      const glowLen = primaryGlow.getTotalLength();
      primary.style.strokeDasharray = `${len}`;
      primaryGlow.style.strokeDasharray = `${glowLen}`;

      if (reduced || durationMs <= 0) {
        primary.style.strokeDashoffset = "0";
        primaryGlow.style.strokeDashoffset = "0";
        wash.style.opacity = "1";
        if (midDot) midDot.style.opacity = "1";
        if (endDot) endDot.style.opacity = "1";
        if (endPulse) endPulse.style.opacity = "1";
        setNibVisible(false);
        return;
      }

      simNibBase = window.innerWidth <= 760 ? 1.06 : 1.22;
      const N = 64;
      const raw: Array<{ x: number; y: number }> = [];
      for (let i = 0; i <= N; i++) {
        const pt = primary.getPointAtLength((i / N) * len);
        raw.push({ x: pt.x, y: pt.y });
      }
      simSamples = raw.map((cur, i) => {
        const nxt = raw[Math.min(N, i + 1)];
        const ang = (Math.atan2(nxt.y - cur.y, nxt.x - cur.x) * 180) / Math.PI - 45;
        return { x: cur.x, y: cur.y, ang };
      });

      primary.style.strokeDashoffset = `${len}`;
      primaryGlow.style.strokeDashoffset = `${glowLen}`;
      wash.style.opacity = "0";
      if (midDot) midDot.style.opacity = "0";
      if (endDot) endDot.style.opacity = "0";
      if (endPulse) endPulse.style.opacity = "0";

      const start = performance.now();
      const step = (now: number) => {
        const rawT = Math.min(1, (now - start) / durationMs);
        const p = easeInOutCubic(rawT);
        primary.style.strokeDashoffset = `${len * (1 - p)}`;
        primaryGlow.style.strokeDashoffset = `${glowLen * (1 - p)}`;
        wash.style.opacity = `${Math.max(0, Math.min(1, (p - 0.14) / 0.72)).toFixed(3)}`;
        if (midDot) midDot.style.opacity = p > 0.56 ? "1" : "0";
        if (endDot) endDot.style.opacity = p > 0.94 ? "1" : "0";
        if (endPulse) endPulse.style.opacity = p > 0.94 ? "1" : "0";

        if (rawT > 0.01 && rawT < 0.985 && simSamples.length > 1) {
          const idxF = p * (simSamples.length - 1);
          const i0 = Math.min(simSamples.length - 2, Math.floor(idxF));
          const f = idxF - i0;
          const a = simSamples[i0];
          const b = simSamples[i0 + 1];
          placeNib(
            a.x + (b.x - a.x) * f,
            a.y + (b.y - a.y) * f,
            a.ang + (b.ang - a.ang) * f,
            rawT > 0.9 ? 1 - (rawT - 0.9) * 2.5 : 1
          );
        } else {
          setNibVisible(false);
        }

        if (rawT < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          setNibVisible(false);
        }
      };
      rafId = requestAnimationFrame(step);
    };

    const applyScenario = (id: string, animate: boolean, durationMs = 1050) => {
      const cfg = SIM_SCENARIOS[id] || SIM_SCENARIOS["ads-only"];
      currentId = id in SIM_SCENARIOS ? id : "ads-only";
      stage.dataset.simScenario = currentId;

      tabs.forEach((b) => {
        const on = b.dataset.simTab === currentId;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", String(on));
      });
      panels.forEach((p) => {
        p.classList.toggle("is-active", p.dataset.simPanel === currentId);
      });

      primary.setAttribute("d", cfg.primaryD);
      primary.setAttribute("stroke", cfg.primaryStroke);
      primaryGlow.setAttribute("d", cfg.primaryD);
      primaryGlow.setAttribute("stroke", cfg.primaryStroke);
      wash.setAttribute("d", cfg.washD);
      wash.setAttribute("fill", cfg.washFill);

      secondary.setAttribute("d", cfg.secondaryD);
      secondary.setAttribute("stroke", cfg.secondaryStroke);
      secondary.setAttribute("stroke-dasharray", cfg.secondaryDash);
      secondary.style.opacity = cfg.secondaryOpacity;

      if (riskZone) riskZone.style.opacity = cfg.riskOpacity;
      if (cutoff) {
        cutoff.setAttribute("stroke", cfg.cutoffStroke);
        cutoff.style.opacity = cfg.cutoffOpacity;
      }
      if (midDot) {
        midDot.setAttribute("cx", cfg.midDot.cx);
        midDot.setAttribute("cy", cfg.midDot.cy);
        midDot.setAttribute("fill", cfg.midDot.fill);
        midDot.setAttribute("stroke", cfg.midDot.stroke);
        midDot.setAttribute("stroke-width", cfg.midDot.sw);
      }
      if (endDot) {
        endDot.setAttribute("cx", cfg.endDot.cx);
        endDot.setAttribute("cy", cfg.endDot.cy);
        endDot.setAttribute("fill", cfg.endDot.fill);
      }
      if (endPulse) {
        endPulse.setAttribute("cx", cfg.endDot.cx);
        endPulse.setAttribute("cy", cfg.endDot.cy);
        endPulse.setAttribute("fill", cfg.endDot.pulseFill);
      }
      if (legPrimary) legPrimary.textContent = cfg.legPrimary;
      if (swatchPrimary) swatchPrimary.style.background = cfg.legPrimarySwatch;
      if (legSec) legSec.textContent = cfg.legSec;
      if (swatchSec) swatchSec.style.background = cfg.legSecSwatch;
      if (callout) {
        callout.textContent = cfg.callout;
        callout.dataset.tone = cfg.calloutTone;
      }

      runPaint(animate ? durationMs : 0);
    };

    tabs.forEach((tab) => {
      tab.addEventListener(
        "click",
        () => applyScenario(tab.dataset.simTab || "ads-only", true, 1000),
        { signal }
      );
    });

    applyScenario(currentId, false);

    let io: IntersectionObserver | null = null;
    if (!reduced && "IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            io?.disconnect();
            applyScenario(currentId, true, 1550);
          }
        },
        { threshold: 0.25 }
      );
      io.observe(stage);
    }

    registerCleanup(() => {
      cancelAnimationFrame(rafId);
      io?.disconnect();
    });
  });

  /* 6. Mobile Floating Liquid Glass Thumb Dock visibility & sync (mobile-only, zero forced layout!) */
  const dockWrap = document.querySelector<HTMLElement>(".mobile-dock-wrap");
  if (dockWrap) {
    const mobileMq = window.matchMedia("(max-width: 720px)");
    const dockItems = Array.from(dockWrap.querySelectorAll<HTMLAnchorElement>(".dock-item"));
    const isHomeDock = mode === "home";
    const sectionEls = isHomeDock
      ? ["top", "why", "work", "contact"]
          .map((id) => document.getElementById(id))
          .filter((el): el is HTMLElement => el !== null)
      : [];

    const innerBridge = document.querySelector<HTMLElement>(".inner-bridge");
    const midCta = document.querySelector<HTMLElement>(".svc-mid-cta");
    const paintTrack = document.querySelector<HTMLElement>("[data-paint-track]");
    const isCtaDock = dockWrap.classList.contains("mobile-dock-wrap--cta");

    let bridgeInView = false;
    let midInView = false;
    let paintInView = false;
    let activeSectionId = "top";
    let dockIo: IntersectionObserver | null = null;
    let secIo: IntersectionObserver | null = null;
    let ticking = false;

    const syncDock = () => {
      ticking = false;
      if (!mobileMq.matches) return;
      const y = window.scrollY;
      const hideTop = isCtaDock ? y < 320 || bridgeInView || midInView || paintInView : y < 110;
      dockWrap.classList.toggle("is-hidden-top", hideTop);
      if (isHomeDock && dockItems.length) {
        const cur = y < 110 ? "top" : activeSectionId;
        dockItems.forEach((a) => a.classList.toggle("is-active", a.dataset.dockTarget === cur));
      }
    };

    const setupObservers = () => {
      dockIo?.disconnect();
      secIo?.disconnect();
      dockIo = null;
      secIo = null;
      if (!mobileMq.matches || !("IntersectionObserver" in window)) return;
      const watched = [innerBridge, midCta, paintTrack].filter((el): el is HTMLElement => el !== null);
      if (watched.length) {
        dockIo = new IntersectionObserver(
          (entries) => {
            entries.forEach((e) => {
              if (e.target === innerBridge) bridgeInView = e.isIntersecting;
              else if (e.target === midCta) midInView = e.isIntersecting;
              else if (e.target === paintTrack) paintInView = e.isIntersecting;
            });
            syncDock();
          },
          { threshold: 0.05 }
        );
        watched.forEach((el) => dockIo!.observe(el));
      }
      if (isHomeDock && sectionEls.length) {
        secIo = new IntersectionObserver(
          (entries) => {
            entries.forEach((e) => {
              if (e.isIntersecting && (e.target as HTMLElement).id) {
                activeSectionId = (e.target as HTMLElement).id;
              }
            });
            syncDock();
          },
          { rootMargin: "-35% 0px -45% 0px", threshold: 0 }
        );
        sectionEls.forEach((el) => secIo!.observe(el));
      }
      syncDock();
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!mobileMq.matches || ticking) return;
        ticking = true;
        window.requestAnimationFrame(syncDock);
      },
      { passive: true, signal }
    );
    mobileMq.addEventListener("change", setupObservers, { signal });
    setupObservers();
    registerCleanup(() => {
      dockIo?.disconnect();
      secIo?.disconnect();
    });
  }

  /* 7. Reduced Motion Guard */
  if (reduced) {
    document.querySelectorAll<HTMLElement>(".sig-word").forEach((w) => {
      w.style.clipPath = "inset(0 0 0 0)";
    });
    const hint = document.querySelector<HTMLElement>(".sig-hint");
    if (hint) hint.style.display = "none";
    activeCleanup = () => {
      ac.abort();
      cleanups.forEach((fn) => fn());
    };
    return;
  }

  /* 8. GSAP Context + MatchMedia (Clean automatic revert on Astro SPA navigation!) */
  const mm = gsap.matchMedia();
  const revealOnce = (
    target: gsap.TweenTarget,
    fromVars: gsap.TweenVars,
    trigger: Element,
    duration = 0.46
  ) => {
    gsap.from(target, {
      ...fromVars,
      duration,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger: { trigger, start: "top 92%", once: true },
    });
  };
  const ctx = gsap.context(() => {
    /* Shared scroll progress rails (instant 0ms scrub so scrollbar feels locked to scroll!) */
    const edgeThumb = document.querySelector(".edge-thumb");
    if (edgeThumb) {
      gsap.fromTo(
        edgeThumb,
        { scaleY: 0.08 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        }
      );
    }
    const mobileBar = document.querySelector(".mobile-progress-bar");
    if (mobileBar) {
      gsap.fromTo(
        mobileBar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        }
      );
    }

    /* Crosshair registration rails stay crisp & static (zero continuous scroll overhead) */

    /* Subtle calm entrance on shared FAQ items (on inner pages immediately; homepage defers below-fold!) */
    if (mode !== "home") {
      document.querySelectorAll<HTMLElement>(".faq-item").forEach((item) => {
        revealOnce(item, { y: 18 }, item, 0.42);
      });
    }

    /* ======================================================================
       PAGE FAMILY A: HOMEPAGE (Exact approved v10 + Paintbrush!)
       ====================================================================== */
    if (mode === "home") {
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out", clearProps: "transform" } });
      const h1Line = document.querySelector("[data-hero-mask] > span");
      if (h1Line) heroTl.from(h1Line, { y: 26, duration: 0.6 }, 0);
      heroTl.from("[data-hero-in]", { y: 16, duration: 0.5, stagger: 0.07 }, 0.04);
      heroTl.from("[data-door]", { y: 22, scale: 0.97, duration: 0.6, stagger: 0.08 }, 0.08);

      let homeBelowFoldLoaded = false;
      let homeBelowCtx: gsap.Context | null = null;
      let homeBelowMm: gsap.MatchMedia | null = null;

      const initHomeBelowFoldTriggers = () => {
        if (homeBelowFoldLoaded || signal.aborted) return;
        homeBelowFoldLoaded = true;
        homeBelowMm = gsap.matchMedia();
        homeBelowCtx = gsap.context(() => {
          document.querySelectorAll<HTMLElement>(".faq-item").forEach((item) => {
            revealOnce(item, { y: 18 }, item, 0.42);
          });

          const mHead = document.querySelector(".manifesto-head h2");
          if (mHead) revealOnce(mHead, { y: 24 }, mHead, 0.46);

          const workTitle = document.querySelector(".work-header .display-xl");
          if (workTitle) revealOnce(workTitle, { y: 24, x: dirSign * -18 }, workTitle, 0.46);

          const fPhone = document.querySelector(".mat-device--phone");
          if (fPhone) {
            gsap.fromTo(
              fPhone,
              { y: 28, rotation: isRtl ? -3.5 : 3.5 },
              {
                y: -24,
                rotation: isRtl ? 1.5 : -1.5,
                ease: "none",
                scrollTrigger: { trigger: ".work-mat--arzhiva", start: "top 95%", end: "bottom 15%", scrub: 0.18 },
              }
            );
          }

          const isNarrow = window.innerWidth <= 880;
          document.querySelectorAll<HTMLElement>(".service-row").forEach((row, idx) => {
            const side = idx % 2 === 0 ? -1 : 1;
            revealOnce(row, { x: dirSign * side * (isNarrow ? 14 : 28) }, row, 0.44);
            const rule = row.querySelector(".row-rule");
            if (rule) revealOnce(rule, { scaleX: 0 }, row, 0.48);
          });

          document.querySelectorAll<HTMLElement>(".note-card").forEach((card) => {
            revealOnce(card, { y: 24 }, card, 0.44);
          });

          const voidTrack = document.querySelector(".void-pin-track");
          const voidPortrait = document.querySelector(".void-portrait-wrap");
          if (voidPortrait && voidTrack) revealOnce(voidPortrait, { y: 32, scale: 0.96 }, voidTrack, 0.55);
          const closingTitle = document.querySelector(".closing-title");
          if (closingTitle && voidTrack) revealOnce(closingTitle, { y: 24 }, voidTrack, 0.5);

          homeBelowMm!.add("(min-width: 881px)", () => {
            const deck = document.querySelector(".deck-grid");
            const c0 = document.querySelector('[data-deck="0"]');
            const c1 = document.querySelector('[data-deck="1"]');
            const c2 = document.querySelector('[data-deck="2"]');
            if (deck && c0 && c1 && c2) {
              revealOnce(c0, { x: dirSign * 64, rotation: dirSign * 4, y: 28 }, deck, 0.52);
              revealOnce(c1, { y: 36 }, deck, 0.52);
              revealOnce(c2, { x: -dirSign * 64, rotation: -dirSign * 4, y: 28 }, deck, 0.52);
            }

            const cards = Array.from(document.querySelectorAll(".work-card"));
            if (cards.length === 4) {
              revealOnce(cards.slice(0, 2), { y: 28 }, cards[0], 0.48);
              revealOnce(cards.slice(2, 4), { y: 28 }, cards[2], 0.48);
            }
          });

          homeBelowMm!.add("(max-width: 880px)", () => {
            document.querySelectorAll<HTMLElement>(".play-card").forEach((card, idx) => {
              const side = idx % 2 === 0 ? -1 : 1;
              revealOnce(card, { x: side * 20, y: 20 }, card, 0.44);
            });
            document.querySelectorAll<HTMLElement>(".work-card").forEach((card) => {
              revealOnce(card, { y: 26 }, card, 0.44);
            });
          });
        });
      };

      registerCleanup(() => {
        homeBelowCtx?.revert();
        homeBelowMm?.revert();
      });

      if (fine) {
        document.querySelectorAll<HTMLElement>("[data-door]").forEach((card) => {
          const yTo = gsap.quickTo(card, "y", { duration: 0.3, ease: "power3.out" });
          let rect: DOMRect | null = null;
          card.addEventListener("pointerenter", () => { rect = card.getBoundingClientRect(); }, { signal });
          card.addEventListener(
            "pointermove",
            (e) => {
              const r = rect || (rect = card.getBoundingClientRect());
              card.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
              card.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
              yTo(-5);
            },
            { signal }
          );
          card.addEventListener("pointerleave", () => { rect = null; yTo(0); }, { signal });
        });

        const orbiters = Array.from(document.querySelectorAll<HTMLElement>("[data-orbit]")).map((el) => {
          const parts = (el.dataset.orbit || "1,1").split(",").map(Number);
          return {
            sx: parts[0] || 1,
            sy: parts[1] || 1,
            xTo: gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" }),
            yTo: gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" }),
          };
        });
        const voidStage = document.querySelector<HTMLElement>(".void-stage");
        if (voidStage && orbiters.length) {
          let vRect: DOMRect | null = null;
          voidStage.addEventListener("pointerenter", () => { vRect = voidStage.getBoundingClientRect(); }, { signal });
          voidStage.addEventListener(
            "pointermove",
            (e) => {
              const r = vRect || (vRect = voidStage.getBoundingClientRect());
              const nx = (e.clientX - r.left) / r.width - 0.5;
              const ny = (e.clientY - r.top) / r.height - 0.5;
              orbiters.forEach((o) => {
                o.xTo(nx * 28 * o.sx);
                o.yTo(ny * 20 * o.sy);
              });
            },
            { signal }
          );
          voidStage.addEventListener(
            "pointerleave",
            () => { vRect = null; orbiters.forEach((o) => { o.xTo(0); o.yTo(0); }); },
            { signal }
          );
        }
      }

      /* Paintbrush Ribbon + Sticky Word-by-Word Signature (Strictly deferred until real scroll/interaction!) */
      let homeCancelled = false;
      let ribbonLoaded = false;
      let signatureLoaded = false;
      const homeCleanups: Array<() => void> = [];
      let sigIo: IntersectionObserver | null = null;
      let homeModPromise: Promise<typeof import("./homeMotion")> | null = null;

      const getHomeMotionMod = () => {
        if (!homeModPromise) homeModPromise = import("./homeMotion");
        return homeModPromise;
      };

      const loadSignature = () => {
        if (signatureLoaded || homeCancelled || signal.aborted) return;
        signatureLoaded = true;
        if (sigIo) {
          sigIo.disconnect();
          sigIo = null;
        }
        void getHomeMotionMod().then(({ initHomeStickySignature }) => {
          if (homeCancelled || signal.aborted) return;
          homeCleanups.push(initHomeStickySignature(isRtl));
        });
      };

      const loadRibbon = () => {
        initHomeBelowFoldTriggers();
        if (ribbonLoaded || homeCancelled || signal.aborted) return;
        ribbonLoaded = true;
        void getHomeMotionMod().then(({ initHomePaintbrushRibbon }) => {
          if (homeCancelled || signal.aborted) return;
          homeCleanups.push(initHomePaintbrushRibbon(isRtl, signal));
          // Initialize sticky signature lazily only when user scrolls within 900px of #contact
          const voidTrackEl = document.querySelector<HTMLElement>("[data-void-pin-track]");
          if (voidTrackEl && "IntersectionObserver" in window) {
            sigIo = new IntersectionObserver(
              (entries) => {
                if (entries.some((e) => e.isIntersecting)) loadSignature();
              },
              { rootMargin: "900px 0px" }
            );
            sigIo.observe(voidTrackEl);
          } else {
            loadSignature();
          }
        });
      };

      registerCleanup(() => {
        homeCancelled = true;
        if (sigIo) {
          sigIo.disconnect();
          sigIo = null;
        }
        homeCleanups.forEach((fn) => fn());
      });

      if (window.scrollY > 10 || (window.location.hash && window.location.hash !== "#top")) {
        loadRibbon();
        if (window.location.hash === "#contact") loadSignature();
      } else {
        const onKeyScroll = (e: KeyboardEvent) => {
          if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === "End" || e.key === " ") {
            loadRibbon();
          }
        };
        window.addEventListener("scroll", loadRibbon, { passive: true, once: true, signal });
        window.addEventListener("wheel", loadRibbon, { passive: true, once: true, signal });
        window.addEventListener("touchmove", loadRibbon, { passive: true, once: true, signal });
        window.addEventListener("keydown", onKeyScroll, { passive: true, signal });
      }
    }

    /* ======================================================================
       PAGE FAMILY B: PILLAR HUBS (/seo/, /developer/)
       Atmospheric stage + portrait counter-drift + showcase zoom + gliding rows
       ====================================================================== */
    if (mode === "pillar") {
      const stage = document.querySelector(".pillar-stage");
      const portrait = document.querySelector(".thinker-frame");
      if (stage) {
        gsap.from(stage, { y: 24, scale: 0.985, duration: 0.55, ease: "power3.out", clearProps: "transform" });
      }
      if (portrait && stage) {
        gsap.fromTo(
          portrait,
          { y: -18 },
          {
            y: 44,
            ease: "none",
            scrollTrigger: { trigger: stage, start: "top 18%", end: "bottom top", scrub: 0.2 },
          }
        );
      }

      const isNarrowPillar = window.innerWidth <= 880;

      document.querySelectorAll<HTMLElement>(".hub-scope-card").forEach((card) => {
        revealOnce(card, { y: 20 }, card, 0.44);
      });

      document.querySelectorAll<HTMLElement>(".showcase-card").forEach((card, idx) => {
        const img = card.querySelector(".showcase-media img");
        revealOnce(card, { y: 26 }, card, 0.48);
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.04, y: idx % 2 === 0 ? 18 : -16 },
            {
              scale: 1,
              y: idx % 2 === 0 ? -18 : 16,
              ease: "none",
              scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: 0.2 },
            }
          );
        }
      });

      document.querySelectorAll<HTMLElement>(".editorial-split").forEach((row, idx) => {
        const rule = row.querySelector(".chapter-rule");
        if (rule) revealOnce(rule, { scaleX: 0 }, row, 0.5);
        revealOnce(row, isNarrowPillar ? { y: 18 } : { x: dirSign * (idx % 2 === 0 ? -1 : 1) * 28 }, row, 0.46);
      });

      document.querySelectorAll<HTMLElement>(".spec-checklist li").forEach((li) => {
        revealOnce(li, isNarrowPillar ? { y: 14 } : { x: dirSign * -22 }, li, 0.4);
      });
    }

    /* ======================================================================
       PAGE FAMILY C: PRODUCT SHOWCASES (/projects/serptect, arzhiva, rata, babri-khan)
       Kind-distinct hero choreography + Send Nearby split + Download fan
       ====================================================================== */
    if (mode === "project") {
      const heroBrowser = document.querySelector(".product-hero .browser-frame");
      if (heroBrowser) {
        gsap.fromTo(
          heroBrowser,
          { y: 36, rotateX: 6, transformPerspective: 1000 },
          {
            y: -26,
            rotateX: 0,
            ease: "none",
            scrollTrigger: { trigger: ".product-hero", start: "top 24%", end: "bottom top", scrub: 0.2 },
          }
        );
      }

      const heroBanner = document.querySelector(".product-hero .banner-frame img");
      if (heroBanner) {
        gsap.fromTo(
          heroBanner,
          { scale: 1.08, y: -16 },
          {
            scale: 1,
            y: 28,
            ease: "none",
            scrollTrigger: { trigger: ".product-hero", start: "top top", end: "bottom top", scrub: 0.2 },
          }
        );
      }

      /* Opposite-velocity twin phones (Rata) */
      const phones = Array.from(document.querySelectorAll<HTMLElement>(".hero-phones-pair .phone-frame"));
      if (phones.length === 2) {
        gsap.fromTo(
          phones[0],
          { y: 32 },
          {
            y: -44,
            ease: "none",
            scrollTrigger: { trigger: ".product-hero", start: "top top", end: "bottom top", scrub: 0.2 },
          }
        );
        gsap.fromTo(
          phones[1],
          { y: -26 },
          {
            y: 48,
            ease: "none",
            scrollTrigger: { trigger: ".product-hero", start: "top top", end: "bottom top", scrub: 0.2 },
          }
        );
      }

      /* ARZHIVA diagram stroke-draw reveal */
      document.querySelectorAll<SVGGeometryElement>(".diagram-box svg line").forEach((ln) => {
        const len = ln.getTotalLength();
        gsap.fromTo(
          ln,
          { strokeDasharray: len, strokeDashoffset: len },
          { strokeDashoffset: 0, duration: 0.95, ease: "power2.out", delay: 0.14 }
        );
      });

      /* Send Nearby dual-device counter-drift */
      const nbDesk = document.querySelector(".nearby-stage .browser-frame");
      const nbPhone = document.querySelector(".nearby-stage .nearby-mobile-figure");
      if (nbDesk) {
        gsap.fromTo(
          nbDesk,
          { y: 40, scale: 0.95 },
          {
            y: -32,
            scale: 1.02,
            ease: "none",
            scrollTrigger: { trigger: ".nearby-stage", start: "top 95%", end: "bottom 12%", scrub: 0.22 },
          }
        );
      }
      if (nbPhone) {
        gsap.fromTo(
          nbPhone,
          { y: 64, rotation: isRtl ? -4.5 : 4.5 },
          {
            y: -40,
            rotation: isRtl ? 2.5 : -2.5,
            ease: "none",
            scrollTrigger: { trigger: ".nearby-stage", start: "top 95%", end: "bottom 12%", scrub: 0.22 },
          }
        );
      }

      /* Download cards subtle fan stagger */
      document.querySelectorAll<HTMLElement>(".download-card").forEach((card, idx) => {
        revealOnce(card, { y: 24 + (idx % 2) * 10, scale: 0.97 }, card, 0.45);
      });

      /* Feature tiles balanced rise */
      const projNarrow = window.innerWidth <= 880;
      document.querySelectorAll<HTMLElement>(".feature-card").forEach((card, idx) => {
        revealOnce(card, { y: 24, x: dirSign * (idx % 2 === 0 ? -1 : 1) * (projNarrow ? 12 : 20) }, card, 0.44);
      });

      /* Gallery screenshot subtle breathing inside rounded frames */
      document
        .querySelectorAll<HTMLElement>(".desktop-gallery figure, .phone-gallery figure")
        .forEach((fig) => {
          revealOnce(fig, { y: 26 }, fig, 0.46);
        });

      /* Quick Start step scale-settle */
      document.querySelectorAll<HTMLElement>(".quickstart-step").forEach((step) => {
        revealOnce(step, { y: 24, scale: 0.97 }, step, 0.44);
      });
    }

    /* ======================================================================
       PAGE FAMILY D: SPECIALIZATIONS (/seo/*, /developer/*)
       Editorial chapter rules draw horizontally + crisp deliverable tick glide
       ====================================================================== */
    if (mode === "spec") {
      const heroStage = document.querySelector<HTMLElement>("[data-svc-stage]");
      const heroPortrait = document.querySelector<HTMLElement>(".svc-hero-portrait");
      if (heroStage) {
        gsap.from(heroStage, { y: 20, scale: 0.985, duration: 0.55, ease: "power3.out", clearProps: "transform" });
        if (fine) {
          let sRect: DOMRect | null = null;
          heroStage.addEventListener("pointerenter", () => { sRect = heroStage.getBoundingClientRect(); }, { signal });
          heroStage.addEventListener(
            "pointermove",
            (e) => {
              const r = sRect || (sRect = heroStage.getBoundingClientRect());
              heroStage.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
              heroStage.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
            },
            { signal }
          );
          heroStage.addEventListener("pointerleave", () => { sRect = null; }, { signal });
        }
      }
      if (heroPortrait && heroStage) {
        gsap.fromTo(
          heroPortrait,
          { y: -14 },
          {
            y: 34,
            ease: "none",
            scrollTrigger: { trigger: heroStage, start: "top 18%", end: "bottom top", scrub: 0.2 },
          }
        );
      }

      const heroCopy = document.querySelector(".product-hero .archive-hero-grid > div");
      if (heroCopy) {
        gsap.from(heroCopy, { y: 24, duration: 0.6, ease: "power3.out", clearProps: "transform" });
      }

      /* Playing-Card Service Deck Staggered Scroll Entrance */
      document.querySelectorAll<HTMLElement>(".svc-deck-card").forEach((card) => {
        revealOnce(card, { y: 22 }, card, 0.44);
      });

      /* Subtle Parallax on Editorial Studio Photo inside Mat */
      document.querySelectorAll<HTMLElement>(".service-photo-mat img").forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.04, y: 12 },
          {
            scale: 1,
            y: -12,
            ease: "none",
            scrollTrigger: { trigger: img.closest(".service-photo-mat"), start: "top bottom", end: "bottom top", scrub: 0.2 },
          }
        );
      });

      /* Scroll-Filling Process Timeline Bronze Line */
      document.querySelectorAll<HTMLElement>("[data-svc-timeline]").forEach((tlWrap) => {
        const fill = tlWrap.querySelector<HTMLElement>(".svc-timeline-fill");
        if (fill) {
          gsap.fromTo(
            fill,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: { trigger: tlWrap, start: "top 72%", end: "bottom 62%", scrub: 0.15 },
            }
          );
        }
      });

      /* FA-22 Consulting Desk: Lightweight 60fps GPU Scroll Choreography */
      const csHero = document.querySelector<HTMLElement>(".cs-hero");
      if (csHero) {
        const csCopy = csHero.querySelector<HTMLElement>(".cs-hero-copy");
        const csDossier = csHero.querySelector<HTMLElement>(".cs-dossier-card");
        const csSteps = csHero.querySelectorAll<HTMLElement>(".cs-dossier-steps > li");

        if (csCopy) {
          gsap.from(csCopy, { y: 16, duration: 0.5, ease: "power3.out", clearProps: "transform" });
        }
        if (csSteps.length) {
          gsap.from(csSteps, {
            x: -dirSign * 14,
            duration: 0.44,
            stagger: 0.06,
            ease: "power3.out",
            clearProps: "transform",
          });
        }
        if (csDossier) {
          gsap.fromTo(
            csDossier,
            { y: -8, rotation: dirSign * -0.5 },
            {
              y: 24,
              rotation: dirSign * 0.9,
              ease: "none",
              scrollTrigger: { trigger: csHero, start: "top top", end: "bottom top", scrub: 0.2 },
            }
          );
        }

        document.querySelectorAll<HTMLElement>(".cs-triage-shell, .cs-folder, .cs-pricing-strip, .cs-tier-wrap, .cs-compare-wrap, .cs-book-card").forEach((el) => {
          revealOnce(el, { y: 20 }, el, 0.44);
        });

        document.querySelectorAll<HTMLElement>(".cs-ledger-row").forEach((row) => {
          revealOnce(row, { y: 18 }, row, 0.42);
        });

        // Scroll-spy active state for .cs-jump-strip
        const csJumpLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>(".cs-jump-strip a"));
        const csSections = csJumpLinks
          .map((a) => document.querySelector<HTMLElement>(a.getAttribute("href") || ""))
          .filter((s): s is HTMLElement => Boolean(s));
        csSections.forEach((sec) => {
          ScrollTrigger.create({
            trigger: sec,
            start: "top 40%",
            end: "bottom 40%",
            onToggle: (self) => {
              if (!self.isActive) return;
              const target = `#${sec.id}`;
              csJumpLinks.forEach((lnk) => lnk.classList.toggle("is-active", lnk.getAttribute("href") === target));
            },
          });
        });
      }

      document.querySelectorAll<HTMLElement>(".editorial-split").forEach((row) => {
        const rule = row.querySelector(".chapter-rule");
        if (rule) revealOnce(rule, { scaleX: 0 }, row, 0.5);
        const bodyCol = row.querySelector<HTMLElement>(":scope > div:last-child");
        if (bodyCol) revealOnce(bodyCol, { y: 24 }, row, 0.46);
      });
      const isNarrowSpec = window.innerWidth <= 880;
      document.querySelectorAll<HTMLElement>(".spec-checklist li").forEach((li) => {
        revealOnce(li, isNarrowSpec ? { y: 14 } : { x: dirSign * -22 }, li, 0.4);
      });
    }

    /* ======================================================================
       PAGE FAMILY E: ARCHIVES (/projects/, /case-studies/, /blog/)
       Alternating editorial card drift + horizontal hairline draws
       ====================================================================== */
    if (mode === "archive") {
      const aside = document.querySelector(".hero-aside-card");
      if (aside) {
        gsap.fromTo(
          aside,
          { y: 24 },
          {
            y: -24,
            ease: "none",
            scrollTrigger: { trigger: ".product-hero", start: "top top", end: "bottom top", scrub: 0.2 },
          }
        );
      }

      const archNarrow = window.innerWidth <= 880;
      document
        .querySelectorAll<HTMLElement>(".showcase-card, .article-featured-card, .upcoming-card")
        .forEach((card, idx) => {
          const side = idx % 2 === 0 ? -1 : 1;
          revealOnce(card, { y: 26, x: dirSign * side * (archNarrow ? 12 : 20) }, card, 0.46);
        });

      document.querySelectorAll<HTMLElement>(".editorial-split").forEach((row) => {
        const rule = row.querySelector(".chapter-rule");
        if (rule) revealOnce(rule, { scaleX: 0 }, row, 0.5);
      });
    }

    /* ======================================================================
       PAGE FAMILY F: ARTICLE READING ROOM (/blog/*, /fa/blog/*)
       Calm article progress bar + live active TOC highlight (zero distractions!)
       ====================================================================== */
    if (mode === "article") {
      const readBar = document.querySelector(".article-reading-progress > span");
      const prose = document.querySelector(".article-prose");
      if (readBar && prose) {
        gsap.fromTo(
          readBar,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: { trigger: prose, start: "top 20%", end: "bottom 75%", scrub: true },
          }
        );
      }

      const sections = Array.from(document.querySelectorAll<HTMLElement>(".article-section[id]"));
      const tocLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>(".article-toc a"));
      if (sections.length && tocLinks.length) {
        sections.forEach((sec) => {
          ScrollTrigger.create({
            trigger: sec,
            start: "top 38%",
            end: "bottom 38%",
            onToggle: (self) => {
              if (!self.isActive) return;
              const target = `#${sec.id}`;
              tocLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === target));
            },
          });
        });
      }

      document.querySelectorAll<HTMLElement>(".article-code, .spec-table-wrap").forEach((el) => {
        revealOnce(el, { y: 18 }, el, 0.42);
      });
    }

    /* ======================================================================
       PAGE FAMILY G: ABOUT & CONTACT
       Portrait mat drift + 3-card standards fan + calm form entrance
       ====================================================================== */
    if (mode === "about") {
      const portrait = document.querySelector(".thinker-frame");
      if (portrait) {
        gsap.fromTo(
          portrait,
          { y: -18, scale: 0.96 },
          {
            y: 44,
            scale: 1.03,
            ease: "none",
            scrollTrigger: { trigger: ".pillar-hero", start: "top 18%", end: "bottom top", scrub: 0.2 },
          }
        );
      }
      mm.add("(min-width: 861px)", () => {
        const cards = Array.from(document.querySelectorAll<HTMLElement>(".showcase-grid > li"));
        if (cards.length === 3) {
          revealOnce(cards[0], { y: 32, x: dirSign * 24, rotation: dirSign * 3 }, cards[0], 0.5);
          revealOnce(cards[1], { y: 40 }, cards[1], 0.5);
          revealOnce(cards[2], { y: 32, x: -dirSign * 24, rotation: -dirSign * 3 }, cards[2], 0.5);
        }
      });
    }

    if (mode === "contact") {
      const form = document.querySelector(".form-panel");
      const channels = Array.from(document.querySelectorAll<HTMLElement>(".channel-item"));
      if (form) {
        gsap.from(form, { y: 24, duration: 0.6, ease: "power3.out", clearProps: "transform" });
      }
      if (channels.length) {
        gsap.from(channels, { x: dirSign * 20, duration: 0.52, stagger: 0.07, ease: "power3.out", clearProps: "transform" });
      }
    }
  });

  registerCleanup(() => {
    mm.revert();
    ctx.revert();
  });

  activeCleanup = () => {
    ac.abort();
    cleanups.forEach((fn) => fn());
  };
}

