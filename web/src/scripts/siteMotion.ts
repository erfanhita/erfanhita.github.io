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

  /* 6. Mobile Floating Liquid Glass Thumb Dock visibility & sync */
  const dockWrap = document.querySelector<HTMLElement>(".mobile-dock-wrap");
  if (dockWrap) {
    const dockItems = Array.from(dockWrap.querySelectorAll<HTMLAnchorElement>(".dock-item"));
    const isHomeDock = mode === "home";
    const sectionEls = isHomeDock
      ? ["top", "why", "work", "contact"]
          .map((id) => document.getElementById(id))
          .filter((el): el is HTMLElement => el !== null)
      : [];

    let ticking = false;
    const syncDock = () => {
      const y = window.scrollY;
      dockWrap.classList.toggle("is-hidden-top", y < 110);
      if (isHomeDock && sectionEls.length) {
        const nearBottom = window.innerHeight + y >= document.documentElement.scrollHeight - 140;
        let cur = "top";
        if (nearBottom) cur = "contact";
        else if (y >= 110) {
          const marker = window.innerHeight * 0.45;
          sectionEls.forEach((s) => {
            if (s.getBoundingClientRect().top <= marker) cur = s.id;
          });
        }
        dockItems.forEach((a) => a.classList.toggle("is-active", a.dataset.dockTarget === cur));
      }
      ticking = false;
    };
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(syncDock);
          ticking = true;
        }
      },
      { passive: true, signal }
    );
    syncDock();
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
  const ctx = gsap.context(() => {
    /* Shared scroll progress rails */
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
            scrub: 0.35,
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
            scrub: 0.35,
          },
        }
      );
    }

    /* Crosshair registration rails rotate smoothly on every page that displays them */
    document.querySelectorAll<HTMLElement>(".crosshair").forEach((ch, idx) => {
      const rail = ch.closest(".crosshair-rail");
      if (!rail) return;
      gsap.to(ch, {
        rotation: idx % 2 === 0 ? 480 : -480,
        ease: "none",
        scrollTrigger: { trigger: rail, start: "top bottom", end: "bottom top", scrub: 1.15 },
      });
    });

    /* Subtle calm entrance on shared FAQ items */
    document.querySelectorAll<HTMLElement>(".faq-item").forEach((item, idx) => {
      gsap.fromTo(
        item,
        { y: 38 },
        {
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: item,
            start: "top 98%",
            end: "top 64%",
            scrub: 0.95,
          },
        }
      );
      if (idx === 0) void item;
    });

    /* ======================================================================
       PAGE FAMILY A: HOMEPAGE (Exact approved v10 + Paintbrush!)
       ====================================================================== */
    if (mode === "home") {
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out", clearProps: "transform" } });
      const h1Line = document.querySelector("[data-hero-mask] > span");
      if (h1Line) heroTl.from(h1Line, { y: 32, duration: 0.7 }, 0);
      heroTl.from("[data-hero-in]", { y: 18, duration: 0.58, stagger: 0.08 }, 0.05);
      heroTl.from("[data-door]", { y: 28, scale: 0.965, duration: 0.7, stagger: 0.1 }, 0.1);

      const heroTop = document.querySelector(".hero-top");
      if (heroTop) {
        gsap.fromTo(
          heroTop,
          { y: 0, scale: 1 },
          {
            y: -88,
            scale: 0.85,
            ease: "none",
            scrollTrigger: { trigger: ".hero", start: "top top", end: "75% top", scrub: 1.0 },
          }
        );
      }

      const dots = document.querySelector(".hero-dots");
      if (dots) {
        gsap.to(dots, {
          y: 230,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1.0 },
        });
      }

      document.querySelectorAll<HTMLElement>(".door").forEach((door) => {
        const peek = door.querySelector(".door-peek");
        const portrait = door.querySelector(".portrait-frame");
        if (peek) {
          gsap.fromTo(
            peek,
            { y: -18, scale: 0.95 },
            {
              y: 56,
              scale: 1.05,
              ease: "none",
              scrollTrigger: { trigger: door, start: "top 92%", end: "bottom top", scrub: 1.1 },
            }
          );
        }
        if (portrait) {
          gsap.fromTo(
            portrait,
            { y: 0 },
            {
              y: 58,
              ease: "none",
              scrollTrigger: { trigger: door, start: "top 25%", end: "bottom top", scrub: 1.1 },
            }
          );
        }
      });

      const mHead = document.querySelector(".manifesto-head h2");
      if (mHead) {
        gsap.fromTo(
          mHead,
          { y: 74, scale: 0.88 },
          {
            y: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: ".manifesto-head", start: "top 96%", end: "center 42%", scrub: 1.15 },
          }
        );
      }

      const workTitle = document.querySelector(".work-header .display-xl");
      if (workTitle) {
        gsap.fromTo(
          workTitle,
          { y: 76, scale: 0.84, x: dirSign * -54 },
          {
            y: 0,
            scale: 1,
            x: 0,
            ease: "none",
            scrollTrigger: { trigger: ".work-header", start: "top 96%", end: "top 34%", scrub: 1.15 },
          }
        );
      }

      const fDesktop = document.querySelector(".mat-device--desktop");
      const fPhone = document.querySelector(".mat-device--phone");
      if (fDesktop) {
        gsap.fromTo(
          fDesktop,
          { y: 52, scale: 0.91 },
          {
            y: -42,
            scale: 1.03,
            ease: "none",
            scrollTrigger: { trigger: ".work-mat--arzhiva", start: "top 96%", end: "bottom 12%", scrub: 1.2 },
          }
        );
      }
      if (fPhone) {
        gsap.fromTo(
          fPhone,
          { y: 92, rotation: isRtl ? -6 : 6 },
          {
            y: -78,
            rotation: isRtl ? 3 : -3,
            ease: "none",
            scrollTrigger: { trigger: ".work-mat--arzhiva", start: "top 96%", end: "bottom 12%", scrub: 1.25 },
          }
        );
      }

      document.querySelectorAll<HTMLElement>(".mat-frame img").forEach((img) => {
        const mat = img.closest(".work-mat");
        if (!mat) return;
        gsap.fromTo(
          img,
          { scale: 0.9, y: 40 },
          {
            scale: 1.03,
            y: -36,
            ease: "none",
            scrollTrigger: { trigger: mat, start: "top 96%", end: "bottom 8%", scrub: 1.15 },
          }
        );
      });

      const isNarrow = window.innerWidth <= 880;
      document.querySelectorAll<HTMLElement>(".service-row").forEach((row, idx) => {
        const side = idx % 2 === 0 ? -1 : 1;
        gsap.fromTo(
          row,
          { x: dirSign * side * (isNarrow ? 26 : 88) },
          {
            x: 0,
            ease: "none",
            scrollTrigger: { trigger: row, start: "top 97%", end: "top 48%", scrub: 1.05 },
          }
        );
        const rule = row.querySelector(".row-rule");
        if (rule) {
          gsap.fromTo(
            rule,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: { trigger: row, start: "top 95%", end: "top 44%", scrub: 1.05 },
            }
          );
        }
      });

      document.querySelectorAll<HTMLElement>(".note-card").forEach((card) => {
        gsap.fromTo(
          card,
          { y: 68, scale: 0.92 },
          {
            y: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: card, start: "top 97%", end: "top 46%", scrub: 1.1 },
          }
        );
      });

      const halo = document.querySelector(".void-halo");
      if (halo) {
        gsap.fromTo(
          halo,
          { scale: 0.44, opacity: 0.22, rotation: -54 },
          {
            scale: 1.1,
            opacity: 1,
            rotation: 36,
            ease: "none",
            scrollTrigger: { trigger: ".void-pin-track", start: "top 96%", end: "top 8%", scrub: 1.15 },
          }
        );
      }
      const voidPortrait = document.querySelector(".void-portrait-wrap");
      if (voidPortrait) {
        gsap.fromTo(
          voidPortrait,
          { y: 84, scale: 0.89 },
          {
            y: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: ".void-pin-track", start: "top 96%", end: "top 12%", scrub: 1.15 },
          }
        );
      }
      const closingTitle = document.querySelector(".closing-title");
      if (closingTitle) {
        gsap.fromTo(
          closingTitle,
          { y: 62, scale: 0.88 },
          {
            y: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: ".void-pin-track", start: "top 92%", end: "top 10%", scrub: 1.15 },
          }
        );
      }

      mm.add("(min-width: 881px)", () => {
        const startDoor = document.querySelector('[data-door-side="start"]');
        const endDoor = document.querySelector('[data-door-side="end"]');
        if (startDoor) {
          gsap.fromTo(
            startDoor,
            { x: 0, scale: 1 },
            {
              x: -dirSign * 128,
              y: 42,
              scale: 0.93,
              ease: "none",
              scrollTrigger: { trigger: ".hero", start: "12% top", end: "bottom top", scrub: 1.1 },
            }
          );
        }
        if (endDoor) {
          gsap.fromTo(
            endDoor,
            { x: 0, scale: 1 },
            {
              x: dirSign * 128,
              y: 42,
              scale: 0.93,
              ease: "none",
              scrollTrigger: { trigger: ".hero", start: "12% top", end: "bottom top", scrub: 1.1 },
            }
          );
        }

        const deck = document.querySelector(".deck-grid");
        const c0 = document.querySelector('[data-deck="0"]');
        const c1 = document.querySelector('[data-deck="1"]');
        const c2 = document.querySelector('[data-deck="2"]');
        if (deck && c0 && c1 && c2) {
          gsap.fromTo(
            c0,
            { x: dirSign * 310, rotation: dirSign * 15, y: 104, scale: 0.88 },
            {
              x: 0,
              rotation: 0,
              y: 0,
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: deck, start: "top 96%", end: "top 28%", scrub: 1.25 },
            }
          );
          gsap.fromTo(
            c1,
            { y: 128, scale: 0.84 },
            {
              y: 0,
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: deck, start: "top 96%", end: "top 28%", scrub: 1.25 },
            }
          );
          gsap.fromTo(
            c2,
            { x: -dirSign * 310, rotation: -dirSign * 15, y: 104, scale: 0.88 },
            {
              x: 0,
              rotation: 0,
              y: 0,
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: deck, start: "top 96%", end: "top 28%", scrub: 1.25 },
            }
          );
        }

        const cards = Array.from(document.querySelectorAll(".work-card"));
        if (cards.length === 4) {
          gsap.fromTo(
            cards.slice(0, 2),
            { y: 92, scale: 0.95 },
            {
              y: 0,
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: cards[0], start: "top 96%", end: "top 34%", scrub: 1.15 },
            }
          );
          gsap.fromTo(
            cards.slice(2, 4),
            { y: 92, scale: 0.95 },
            {
              y: 0,
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: cards[2], start: "top 96%", end: "top 34%", scrub: 1.15 },
            }
          );
        }

        document.querySelectorAll<HTMLElement>("[data-orbit]").forEach((el) => {
          const [sx, sy] = (el.dataset.orbit || "1,1").split(",").map(Number);
          gsap.fromTo(
            el,
            { x: sx * 148, y: sy * -76 },
            {
              x: 0,
              y: 0,
              ease: "none",
              scrollTrigger: { trigger: ".void-pin-track", start: "top 95%", end: "top 10%", scrub: 1.15 },
            }
          );
        });
      });

      mm.add("(max-width: 880px)", () => {
        document.querySelectorAll<HTMLElement>(".door").forEach((door, idx) => {
          const dir = idx === 0 ? -1 : 1;
          gsap.fromTo(
            door,
            { scale: 1, x: 0 },
            {
              scale: 0.91,
              x: dir * 34,
              ease: "none",
              scrollTrigger: { trigger: door, start: "top 20%", end: "bottom top", scrub: 1.05 },
            }
          );
        });
        document.querySelectorAll<HTMLElement>(".play-card").forEach((card, idx) => {
          const side = idx % 2 === 0 ? -1 : 1;
          gsap.fromTo(
            card,
            { x: side * 72, y: 68, rotation: side * 8, scale: 0.88 },
            {
              x: 0,
              y: 0,
              rotation: 0,
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: card, start: "top 97%", end: "top 38%", scrub: 1.1 },
            }
          );
        });
        document.querySelectorAll<HTMLElement>(".work-card").forEach((card, idx) => {
          const side = idx % 2 === 0 ? -1 : 1;
          gsap.fromTo(
            card,
            { y: 84, rotationX: 10, rotation: side * 4 },
            {
              y: 0,
              rotationX: 0,
              rotation: 0,
              ease: "none",
              scrollTrigger: { trigger: card, start: "top 97%", end: "top 36%", scrub: 1.1 },
            }
          );
        });
        document.querySelectorAll<HTMLElement>("[data-orbit]").forEach((el, idx) => {
          const side = idx % 2 === 0 ? -1 : 1;
          gsap.fromTo(
            el,
            { x: side * 28, y: 56 },
            {
              x: 0,
              y: 0,
              ease: "none",
              scrollTrigger: { trigger: ".void-pin-track", start: "top 92%", end: "top 12%", scrub: 1.1 },
            }
          );
        });
      });

      if (fine) {
        document.querySelectorAll<HTMLElement>("[data-door]").forEach((card) => {
          const yTo = gsap.quickTo(card, "y", { duration: 0.35, ease: "power3.out" });
          card.addEventListener(
            "pointermove",
            (e) => {
              const r = card.getBoundingClientRect();
              card.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
              card.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
              yTo(-5);
            },
            { signal }
          );
          card.addEventListener("pointerleave", () => yTo(0), { signal });
        });

        const orbiters = Array.from(document.querySelectorAll<HTMLElement>("[data-orbit]")).map((el) => {
          const parts = (el.dataset.orbit || "1,1").split(",").map(Number);
          return {
            sx: parts[0] || 1,
            sy: parts[1] || 1,
            xTo: gsap.quickTo(el, "x", { duration: 0.65, ease: "power3.out" }),
            yTo: gsap.quickTo(el, "y", { duration: 0.65, ease: "power3.out" }),
          };
        });
        const voidStage = document.querySelector<HTMLElement>(".void-stage");
        if (voidStage && orbiters.length) {
          voidStage.addEventListener(
            "pointermove",
            (e) => {
              const r = voidStage.getBoundingClientRect();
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
            () => orbiters.forEach((o) => { o.xTo(0); o.yTo(0); }),
            { signal }
          );
        }
      }

      /* Paintbrush Ribbon + Sticky Word-by-Word Signature (Deferred until scroll/near-viewport!) */
      let homeCancelled = false;
      let homeLoaded = false;
      const homeCleanups: Array<() => void> = [];
      let homeIo: IntersectionObserver | null = null;
      const loadHomeMotion = () => {
        if (homeLoaded || homeCancelled || signal.aborted) return;
        homeLoaded = true;
        if (homeIo) {
          homeIo.disconnect();
          homeIo = null;
        }
        void import("./homeMotion").then(({ initHomePaintbrushRibbon, initHomeStickySignature }) => {
          if (homeCancelled || signal.aborted) return;
          homeCleanups.push(initHomePaintbrushRibbon(isRtl, signal));
          homeCleanups.push(initHomeStickySignature(isRtl));
        });
      };
      registerCleanup(() => {
        homeCancelled = true;
        if (homeIo) {
          homeIo.disconnect();
          homeIo = null;
        }
        homeCleanups.forEach((fn) => fn());
      });
      if (window.scrollY > 40) {
        loadHomeMotion();
      } else {
        window.addEventListener("scroll", loadHomeMotion, { passive: true, once: true, signal });
        window.addEventListener("touchmove", loadHomeMotion, { passive: true, once: true, signal });
        const ribScope = document.querySelector<HTMLElement>("[data-ribbon-scope]");
        if (ribScope && "IntersectionObserver" in window) {
          homeIo = new IntersectionObserver(
            (entries) => {
              if (entries.some((e) => e.isIntersecting)) loadHomeMotion();
            },
            { rootMargin: "220px 0px" }
          );
          homeIo.observe(ribScope);
        }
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
        gsap.from(stage, { y: 24, scale: 0.985, duration: 0.65, ease: "power3.out", clearProps: "transform" });
      }
      if (portrait && stage) {
        gsap.fromTo(
          portrait,
          { y: -26 },
          {
            y: 68,
            ease: "none",
            scrollTrigger: { trigger: stage, start: "top 18%", end: "bottom top", scrub: 1.15 },
          }
        );
      }

      document.querySelectorAll<HTMLElement>(".showcase-card").forEach((card, idx) => {
        const img = card.querySelector(".showcase-media img");
        gsap.fromTo(
          card,
          { y: 82, scale: 0.94 },
          {
            y: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: card, start: "top 97%", end: "top 40%", scrub: 1.15 },
          }
        );
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.09, y: idx % 2 === 0 ? 34 : -30 },
            {
              scale: 1,
              y: idx % 2 === 0 ? -34 : 30,
              ease: "none",
              scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: 1.2 },
            }
          );
        }
      });

      document.querySelectorAll<HTMLElement>(".editorial-split").forEach((row, idx) => {
        const rule = row.querySelector(".chapter-rule");
        if (rule) {
          gsap.fromTo(
            rule,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: { trigger: row, start: "top 95%", end: "top 42%", scrub: 1.1 },
            }
          );
        }
        gsap.fromTo(
          row,
          { x: dirSign * (idx % 2 === 0 ? -1 : 1) * (window.innerWidth <= 880 ? 24 : 58) },
          {
            x: 0,
            ease: "none",
            scrollTrigger: { trigger: row, start: "top 97%", end: "top 46%", scrub: 1.1 },
          }
        );
      });

      document.querySelectorAll<HTMLElement>(".spec-checklist li").forEach((li) => {
        gsap.fromTo(
          li,
          { x: dirSign * -44 },
          {
            x: 0,
            ease: "none",
            scrollTrigger: { trigger: li, start: "top 97%", end: "top 54%", scrub: 0.95 },
          }
        );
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
          { y: 54, rotateX: 9, transformPerspective: 1000 },
          {
            y: -38,
            rotateX: 0,
            ease: "none",
            scrollTrigger: { trigger: ".product-hero", start: "top 24%", end: "bottom top", scrub: 1.15 },
          }
        );
      }

      const heroBanner = document.querySelector(".product-hero .banner-frame img");
      if (heroBanner) {
        gsap.fromTo(
          heroBanner,
          { scale: 1.12, y: -24 },
          {
            scale: 1,
            y: 42,
            ease: "none",
            scrollTrigger: { trigger: ".product-hero", start: "top top", end: "bottom top", scrub: 1.15 },
          }
        );
      }

      /* Opposite-velocity twin phones (Rata) */
      const phones = Array.from(document.querySelectorAll<HTMLElement>(".hero-phones-pair .phone-frame"));
      if (phones.length === 2) {
        gsap.fromTo(
          phones[0],
          { y: 48 },
          {
            y: -64,
            ease: "none",
            scrollTrigger: { trigger: ".product-hero", start: "top top", end: "bottom top", scrub: 1.2 },
          }
        );
        gsap.fromTo(
          phones[1],
          { y: -38 },
          {
            y: 74,
            ease: "none",
            scrollTrigger: { trigger: ".product-hero", start: "top top", end: "bottom top", scrub: 1.2 },
          }
        );
      }

      /* ARZHIVA diagram stroke-draw reveal */
      document.querySelectorAll<SVGGeometryElement>(".diagram-box svg line").forEach((ln) => {
        const len = ln.getTotalLength();
        gsap.fromTo(
          ln,
          { strokeDasharray: len, strokeDashoffset: len },
          { strokeDashoffset: 0, duration: 1.15, ease: "power2.out", delay: 0.18 }
        );
      });

      /* Send Nearby dual-device counter-drift */
      const nbDesk = document.querySelector(".nearby-stage .browser-frame");
      const nbPhone = document.querySelector(".nearby-stage .nearby-mobile-figure");
      if (nbDesk) {
        gsap.fromTo(
          nbDesk,
          { y: 62, scale: 0.93 },
          {
            y: -48,
            scale: 1.03,
            ease: "none",
            scrollTrigger: { trigger: ".nearby-stage", start: "top 95%", end: "bottom 12%", scrub: 1.2 },
          }
        );
      }
      if (nbPhone) {
        gsap.fromTo(
          nbPhone,
          { y: 96, rotation: isRtl ? -5.5 : 5.5 },
          {
            y: -58,
            rotation: isRtl ? 3 : -3,
            ease: "none",
            scrollTrigger: { trigger: ".nearby-stage", start: "top 95%", end: "bottom 12%", scrub: 1.25 },
          }
        );
      }

      /* Download cards subtle fan stagger */
      document.querySelectorAll<HTMLElement>(".download-card").forEach((card, idx) => {
        gsap.fromTo(
          card,
          { y: 52 + (idx % 2) * 24, scale: 0.93 },
          {
            y: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: card, start: "top 98%", end: "top 48%", scrub: 1.1 },
          }
        );
      });

      /* Feature tiles balanced rise */
      const projNarrow = window.innerWidth <= 880;
      document.querySelectorAll<HTMLElement>(".feature-card").forEach((card, idx) => {
        gsap.fromTo(
          card,
          { y: 64, x: dirSign * (idx % 2 === 0 ? -1 : 1) * (projNarrow ? 18 : 34) },
          {
            y: 0,
            x: 0,
            ease: "none",
            scrollTrigger: { trigger: card, start: "top 97%", end: "top 48%", scrub: 1.1 },
          }
        );
      });

      /* Gallery screenshot subtle breathing inside rounded frames */
      document
        .querySelectorAll<HTMLElement>(".desktop-gallery figure, .phone-gallery figure")
        .forEach((fig, idx) => {
          gsap.fromTo(
            fig,
            { y: 66 + (idx % 3) * 18 },
            {
              y: 0,
              ease: "none",
              scrollTrigger: { trigger: fig, start: "top 97%", end: "top 44%", scrub: 1.15 },
            }
          );
        });

      /* Quick Start step scale-settle */
      document.querySelectorAll<HTMLElement>(".quickstart-step").forEach((step, idx) => {
        gsap.fromTo(
          step,
          { y: 56, scale: 0.93 },
          {
            y: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: step,
              start: `top ${97 - idx * 2}%`,
              end: "top 46%",
              scrub: 1.05,
            },
          }
        );
      });
    }

    /* ======================================================================
       PAGE FAMILY D: SPECIALIZATIONS (/seo/*, /developer/*)
       Editorial chapter rules draw horizontally + crisp deliverable tick glide
       ====================================================================== */
    if (mode === "spec") {
      const heroCopy = document.querySelector(".product-hero .archive-hero-grid > div");
      if (heroCopy) {
        gsap.from(heroCopy, { y: 30, duration: 0.78, ease: "power3.out", clearProps: "transform" });
      }
      document.querySelectorAll<HTMLElement>(".editorial-split").forEach((row) => {
        const rule = row.querySelector(".chapter-rule");
        if (rule) {
          gsap.fromTo(
            rule,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: { trigger: row, start: "top 95%", end: "top 42%", scrub: 1.1 },
            }
          );
        }
        const bodyCol = row.querySelector<HTMLElement>(":scope > div:last-child");
        if (bodyCol) {
          gsap.fromTo(
            bodyCol,
            { y: 58 },
            {
              y: 0,
              ease: "none",
              scrollTrigger: { trigger: row, start: "top 97%", end: "top 44%", scrub: 1.1 },
            }
          );
        }
      });
      document.querySelectorAll<HTMLElement>(".spec-checklist li").forEach((li) => {
        gsap.fromTo(
          li,
          { x: dirSign * -46 },
          {
            x: 0,
            ease: "none",
            scrollTrigger: { trigger: li, start: "top 97%", end: "top 54%", scrub: 0.95 },
          }
        );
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
          { y: 40 },
          {
            y: -40,
            ease: "none",
            scrollTrigger: { trigger: ".product-hero", start: "top top", end: "bottom top", scrub: 1.15 },
          }
        );
      }

      const archNarrow = window.innerWidth <= 880;
      document
        .querySelectorAll<HTMLElement>(".showcase-card, .article-featured-card, .upcoming-card")
        .forEach((card, idx) => {
          const side = idx % 2 === 0 ? -1 : 1;
          gsap.fromTo(
            card,
            { y: 72, x: dirSign * side * (archNarrow ? 18 : 34) },
            {
              y: 0,
              x: 0,
              ease: "none",
              scrollTrigger: { trigger: card, start: "top 97%", end: "top 44%", scrub: 1.15 },
            }
          );
        });

      document.querySelectorAll<HTMLElement>(".editorial-split").forEach((row) => {
        const rule = row.querySelector(".chapter-rule");
        if (rule) {
          gsap.fromTo(
            rule,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: { trigger: row, start: "top 95%", end: "top 42%", scrub: 1.1 },
            }
          );
        }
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
            scrollTrigger: { trigger: prose, start: "top 20%", end: "bottom 75%", scrub: 0.35 },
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
        gsap.fromTo(
          el,
          { y: 42 },
          {
            y: 0,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 97%", end: "top 52%", scrub: 1.0 },
          }
        );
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
          { y: -26, scale: 0.95 },
          {
            y: 64,
            scale: 1.04,
            ease: "none",
            scrollTrigger: { trigger: ".pillar-hero", start: "top 18%", end: "bottom top", scrub: 1.15 },
          }
        );
      }
      mm.add("(min-width: 861px)", () => {
        const cards = Array.from(document.querySelectorAll<HTMLElement>(".showcase-grid > li"));
        if (cards.length === 3) {
          gsap.fromTo(
            cards[0],
            { y: 74, x: dirSign * 42, rotation: dirSign * 5 },
            { y: 0, x: 0, rotation: 0, ease: "none", scrollTrigger: { trigger: cards[0], start: "top 97%", end: "top 42%", scrub: 1.2 } }
          );
          gsap.fromTo(
            cards[1],
            { y: 96 },
            { y: 0, ease: "none", scrollTrigger: { trigger: cards[1], start: "top 97%", end: "top 42%", scrub: 1.2 } }
          );
          gsap.fromTo(
            cards[2],
            { y: 74, x: -dirSign * 42, rotation: -dirSign * 5 },
            { y: 0, x: 0, rotation: 0, ease: "none", scrollTrigger: { trigger: cards[2], start: "top 97%", end: "top 42%", scrub: 1.2 } }
          );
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

