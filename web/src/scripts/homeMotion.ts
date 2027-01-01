import { ScrollTrigger } from "gsap/ScrollTrigger";

interface CurveSample {
  s: number;
  x: number;
  y: number;
  maxY: number;
  ang: number;
}

interface SampledCurve {
  d: string;
  totalLen: number;
  samples: CurveSample[];
}

function buildCatmullRomCurve(
  pts: Array<[number, number]>,
  tension = 0.54,
  stepsPerSeg = 14,
  collectSamples = true
): SampledCurve {
  if (pts.length < 2) return { d: "", totalLen: 0, samples: [] };
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  let totalLen = 0;
  let maxY = pts[0][1];
  const samples: CurveSample[] = [];

  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    const c1x = p1[0] + ((p2[0] - p0[0]) / 6) * tension * 2;
    const c1y = p1[1] + ((p2[1] - p0[1]) / 6) * tension * 2;
    const c2x = p2[0] - ((p3[0] - p1[0]) / 6) * tension * 2;
    const c2y = p2[1] - ((p3[1] - p1[1]) / 6) * tension * 2;

    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;

    let prevX = p1[0];
    let prevY = p1[1];
    if (collectSamples && i === 0) {
      const dx0 = 3 * (c1x - p1[0]);
      const dy0 = 3 * (c1y - p1[1]);
      const ang0 = (Math.atan2(dy0, dx0) * 180) / Math.PI - 45;
      samples.push({ s: 0, x: prevX, y: prevY, maxY, ang: ang0 });
    }

    for (let step = 1; step <= stepsPerSeg; step++) {
      const t = step / stepsPerSeg;
      const u = 1 - t;
      const u2 = u * u;
      const t2 = t * t;
      const x = u2 * u * p1[0] + 3 * u2 * t * c1x + 3 * u * t2 * c2x + t2 * t * p2[0];
      const y = u2 * u * p1[1] + 3 * u2 * t * c1y + 3 * u * t2 * c2y + t2 * t * p2[1];
      totalLen += Math.hypot(x - prevX, y - prevY);
      if (y > maxY) maxY = y;
      if (collectSamples) {
        const dx = 3 * u2 * (c1x - p1[0]) + 6 * u * t * (c2x - c1x) + 3 * t2 * (p2[0] - c2x);
        const dy = 3 * u2 * (c1y - p1[1]) + 6 * u * t * (c2y - c1y) + 3 * t2 * (p2[1] - c2y);
        const ang = (Math.atan2(dy, dx) * 180) / Math.PI - 45;
        samples.push({ s: totalLen, x, y, maxY, ang });
      }
      prevX = x;
      prevY = y;
    }
  }

  return { d, totalLen, samples };
}

function cubicBezierLength(
  x0: number,
  y0: number,
  cx1: number,
  cy1: number,
  cx2: number,
  cy2: number,
  x1: number,
  y1: number,
  steps = 16
): number {
  let len = 0;
  let px = x0;
  let py = y0;
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const u = 1 - t;
    const u2 = u * u;
    const t2 = t * t;
    const x = u2 * u * x0 + 3 * u2 * t * cx1 + 3 * u * t2 * cx2 + t2 * t * x1;
    const y = u2 * u * y0 + 3 * u2 * t * cy1 + 3 * u * t2 * cy2 + t2 * t * y1;
    len += Math.hypot(x - px, y - py);
    px = x;
    py = y;
  }
  return len;
}

function buildOffsetCurve(
  basePts: Array<[number, number]>,
  dist: number,
  wobbleAmp = 0
): SampledCurve {
  const shifted: Array<[number, number]> = basePts.map((pt, i) => {
    const prev = basePts[Math.max(0, i - 1)];
    const next = basePts[Math.min(basePts.length - 1, i + 1)];
    const tx = next[0] - prev[0];
    const ty = next[1] - prev[1];
    const len = Math.hypot(tx, ty) || 1;
    const nx = -ty / len;
    const ny = tx / len;
    const wob = wobbleAmp ? Math.sin(i * 1.9) * wobbleAmp : 0;
    return [pt[0] + nx * (dist + wob), pt[1] + ny * (dist + wob)];
  });
  return buildCatmullRomCurve(shifted, 0.54, 10, false);
}

function sampleAtLength(samples: CurveSample[], targetS: number): { x: number; y: number; ang: number } | null {
  const len = samples.length;
  if (!len) return null;
  if (targetS <= samples[0].s) return samples[0];
  const last = samples[len - 1];
  if (targetS >= last.s) return last;
  let lo = 0;
  let hi = len - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (samples[mid].s < targetS) lo = mid + 1;
    else hi = mid;
  }
  const a = samples[Math.max(0, lo - 1)];
  const b = samples[lo];
  const span = b.s - a.s;
  const t = span > 0.01 ? (targetS - a.s) / span : 0;
  // Shortest-arc angle interpolation to avoid wraparound jitter across +-180deg
  let da = b.ang - a.ang;
  if (da > 180) da -= 360;
  else if (da < -180) da += 360;
  return {
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
    ang: a.ang + da * t,
  };
}

function layoutBoxRelativeTo(el: HTMLElement | null, root: HTMLElement) {
  if (!el) return null;
  let left = 0;
  let top = 0;
  let cur: HTMLElement | null = el;
  while (cur && cur !== root) {
    left += cur.offsetLeft;
    top += cur.offsetTop;
    cur = cur.offsetParent as HTMLElement | null;
  }
  const w = el.offsetWidth;
  const h = el.offsetHeight;
  return { left, right: left + w, top, bottom: top + h, mid: top + h / 2, w, h };
}

export function initHomePaintbrushRibbon(isRtl: boolean, signal: AbortSignal): () => void {
  const scope = document.querySelector<HTMLElement>("[data-ribbon-scope]");
  if (!scope) return () => {};
  const svg = scope.querySelector<SVGSVGElement>(".scroll-ribbon");
  const mainPath = scope.querySelector<SVGPathElement>(".ribbon-path");
  const bristleA = scope.querySelector<SVGPathElement>(".ribbon-bristle-a");
  const bristleB = scope.querySelector<SVGPathElement>(".ribbon-bristle-b");
  const threadPath = scope.querySelector<SVGPathElement>(".ribbon-thread");
  const nib = scope.querySelector<SVGGElement>(".ribbon-nib");
  if (!svg || !mainPath || !threadPath || !nib) return () => {};

  let samples: CurveSample[] = [];
  let totalLen = 0;
  let bLenA = 0;
  let bLenB = 0;
  let threadLen = 0;
  let scopeTopDoc = 0;
  let lastW = 0;
  let lastH = 0;
  let curDrawn = 0;
  let targetDrawn = 0;
  let rafId: number | null = null;
  let resizeTimer: number | undefined;
  let alive = true;
  let cachedNibScale = 1.05;
  let nibVisible = false;

  const setNibVis = (on: boolean) => {
    if (nibVisible === on) return;
    nibVisible = on;
    nib!.classList.toggle("is-visible", on);
  };

  const rel = (sel: string) => layoutBoxRelativeTo(document.querySelector<HTMLElement>(sel), scope);

  function lenForY(yTarget: number): number {
    if (!samples.length) return 0;
    if (yTarget <= samples[0].maxY) return 0;
    const last = samples[samples.length - 1];
    if (yTarget >= last.maxY) return totalLen;
    let lo = 0;
    let hi = samples.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (samples[mid].maxY < yTarget) lo = mid + 1;
      else hi = mid;
    }
    const a = samples[Math.max(0, lo - 1)];
    const b = samples[lo];
    const span = b.maxY - a.maxY;
    const t = span > 0.01 ? (yTarget - a.maxY) / span : 0;
    return a.s + (b.s - a.s) * t;
  }

  let lastAppliedDrawn = -1;
  function applyDraw(drawn: number): void {
    const clamped = Math.max(0, Math.min(totalLen, drawn));
    if (lastAppliedDrawn >= 0 && Math.abs(clamped - lastAppliedDrawn) < 2) return;
    lastAppliedDrawn = clamped;
    mainPath!.style.strokeDashoffset = `${totalLen - clamped}`;
    const ratio = totalLen > 0 ? clamped / totalLen : 0;
    if (bristleA) bristleA.style.strokeDashoffset = `${bLenA * (1 - Math.max(0, ratio - 0.004))}`;
    if (bristleB) bristleB.style.strokeDashoffset = `${bLenB * (1 - Math.max(0, ratio - 0.008))}`;
    threadPath!.style.strokeDashoffset = `${threadLen * (1 - Math.max(0, ratio - 0.025))}`;

    if (clamped > 6 && clamped < totalLen - 16 && samples.length > 1) {
      const pt = sampleAtLength(samples, clamped);
      if (pt) {
        nib!.style.transform = `translate3d(${pt.x.toFixed(1)}px,${pt.y.toFixed(1)}px,0) rotate(${pt.ang.toFixed(1)}deg) scale(${cachedNibScale})`;
        setNibVis(true);
      }
    } else {
      setNibVis(false);
    }
  }

  function updateTarget(): void {
    const yInScope = window.scrollY + window.innerHeight * 0.64 - scopeTopDoc;
    targetDrawn = lenForY(yInScope);
  }

  function buildGeometry(force = false): void {
    if (!alive) return;
    const W = Math.round(scope!.clientWidth);
    const H = Math.round(scope!.scrollHeight);
    if (W < 100 || H < 300) return;
    if (!force && lastW > 0 && Math.abs(W - lastW) < 4 && Math.abs(H - lastH) < 20) return;

    const isMobile = W <= 880;
    const mx = (frac: number) => (isRtl ? W * (1 - frac) : W * frac);

    const mHead = rel(".manifesto-head") || { top: 60, bottom: 200, mid: 130, h: 140, left: 0, right: W, w: W };
    const deck = rel(".deck-grid") || { top: 240, bottom: 560, mid: 400, h: 320, left: 0, right: W, w: W };
    const workSec = rel("#work") || { top: 620, bottom: 1600, mid: 1110, h: 980, left: 0, right: W, w: W };
    const workHead = rel(".work-header") || { top: 720, bottom: 840, mid: 780, h: 120, left: 0, right: W, w: W };
    const cards = Array.from(document.querySelectorAll<HTMLElement>(".work-card"))
      .map((el) => layoutBoxRelativeTo(el, scope!))
      .filter((b): b is NonNullable<typeof b> => b !== null);
    const workMoreEl = document.querySelector<HTMLElement>(".work-more .outline-pill");
    const workMoreBox = layoutBoxRelativeTo(workMoreEl, scope!) || { top: workSec.bottom - 90, bottom: workSec.bottom - 40, mid: workSec.bottom - 65, h: 50, left: 0, right: W, w: W };
    const svcSec = rel("#services") || { top: workSec.bottom + 40, bottom: workSec.bottom + 650, mid: workSec.bottom + 345, h: 610, left: 0, right: W, w: W };
    const svcHead = rel("#services .sec-head") || { top: svcSec.top + 60, bottom: svcSec.top + 120, mid: svcSec.top + 90, h: 60, left: 0, right: W, w: W };
    const svcRows = rel(".service-rows") || { top: svcSec.top + 140, bottom: svcSec.top + 420, mid: svcSec.top + 280, h: 280, left: 0, right: W, w: W };
    const extraChips = rel(".extra-chips") || { top: svcRows.bottom + 28, bottom: svcRows.bottom + 82, mid: svcRows.bottom + 55, h: 54, left: 0, right: W, w: W };
    const articles = rel("#articles") || { top: extraChips.bottom + 64, bottom: extraChips.bottom + 360, mid: extraChips.bottom + 212, h: 296, left: 0, right: W, w: W };
    const articlesGrid = rel(".notes-grid") || { top: articles.top + 80, bottom: articles.bottom, mid: articles.top + 160, h: 160, left: 0, right: W, w: W };
    const faqBlock = rel("#faq") || { top: articlesGrid.bottom + 40, bottom: articlesGrid.bottom + 260, mid: articlesGrid.bottom + 150, h: 220, left: 0, right: W, w: W };

    const svcContainer = document.querySelector<HTMLElement>("#services .container");
    let endGutterX = mx(0.975);
    let startGutterX = mx(0.025);
    if (svcContainer) {
      const scCS = getComputedStyle(svcContainer);
      const padL = parseFloat(scCS.paddingLeft) || 18;
      const padR = parseFloat(scCS.paddingRight) || 18;
      const textLeft = svcContainer.offsetLeft + padL;
      const textRight = svcContainer.offsetLeft + svcContainer.offsetWidth - padR;
      const clampX = (x: number) => Math.max(5, Math.min(W - 5, x));
      if (isMobile) {
        endGutterX = isRtl ? 5 : W - 5;
        startGutterX = isRtl ? W - 5 : 5;
      } else {
        const leftMid = clampX(textLeft * 0.46);
        const rightMid = clampX(textRight + (W - textRight) * 0.54);
        endGutterX = isRtl ? leftMid : rightMid;
        startGutterX = isRtl ? rightMid : leftMid;
      }
    }
    const gapChipsArtY = (extraChips.bottom + articles.top) / 2;

    let pts: Array<[number, number]> = [];
    if (!isMobile) {
      const row1Bot = cards.length >= 2 ? Math.max(cards[0].bottom, cards[1].bottom) : workHead.bottom + 420;
      const row2Top = cards.length >= 4 ? Math.min(cards[2].top, cards[3].top) : row1Bot + 80;
      const row2Bot = cards.length >= 4 ? Math.max(cards[2].bottom, cards[3].bottom) : row2Top + 420;
      const gap12Y = (row1Bot + row2Top) / 2;
      const svcH = Math.max(120, svcRows.bottom - svcRows.top);
      const workTopGapY = cards[0] ? (workHead.bottom + cards[0].top) / 2 : workHead.bottom + 20;

      pts = [
        [mx(-0.04), mHead.top + 10],
        [mx(0.24), mHead.top + 124],
        [mx(0.56), mHead.top - 10],
        [mx(0.95), mHead.bottom + 26],
        [endGutterX, deck.mid + 20],
        [mx(0.76), deck.bottom + 56],
        [mx(0.26), deck.bottom + 34],
        [startGutterX, workSec.top + 42],
        [mx(0.28), workTopGapY],
        [mx(0.74), workTopGapY],
        [endGutterX, cards[0] ? cards[0].top + 68 : workHead.bottom + 120],
        [endGutterX, row1Bot - 16],
        [mx(0.76), gap12Y + 24],
        [mx(0.58), gap12Y + 34],
        [mx(0.46), gap12Y + 14],
        [mx(0.48), gap12Y - 54],
        [mx(0.57), gap12Y - 52],
        [mx(0.59), gap12Y + 8],
        [mx(0.38), gap12Y + 32],
        [startGutterX, row2Top + 66],
        [startGutterX, row2Bot - 18],
        [mx(0.24), workMoreBox.bottom + 24],
        [mx(0.5), workMoreBox.bottom + 28],
        [mx(0.76), workMoreBox.bottom + 20],
        [mx(0.84), svcSec.top + 22],
        [endGutterX, svcHead.top + 18],
        [isRtl ? Math.max(8, endGutterX * 0.45) : Math.min(W - 8, W - (W - endGutterX) * 0.45), svcRows.top + svcH * 0.28],
        [endGutterX, svcRows.top + svcH * 0.72],
        [endGutterX, extraChips.bottom + 14],
        [mx(0.64), gapChipsArtY],
        [mx(0.3), gapChipsArtY],
        [startGutterX, articles.top + 20],
        [startGutterX, articlesGrid.top + 90],
        [startGutterX, faqBlock.top + 80],
        [startGutterX, faqBlock.bottom - 10],
        [isRtl ? W - 26 : 26, H + 4],
      ];
    } else {
      const deckCards = Array.from(document.querySelectorAll<HTMLElement>(".play-card"))
        .map((el) => layoutBoxRelativeTo(el, scope!))
        .filter((b): b is NonNullable<typeof b> => b !== null);
      pts = [
        [startGutterX, mHead.bottom + 8],
        [mx(0.5), mHead.bottom + 18],
        [endGutterX, mHead.bottom + 10],
      ];
      deckCards.forEach((c, i) => {
        const edge = i % 2 === 0 ? endGutterX : startGutterX;
        const opp = i % 2 === 0 ? startGutterX : endGutterX;
        pts.push([edge, c.top + 36], [edge, c.bottom - 16], [opp, c.bottom + 18]);
      });
      pts.push([endGutterX, workSec.top + 34], [startGutterX, workHead.bottom + 16]);
      cards.forEach((c, i) => {
        const edge = i % 2 === 0 ? startGutterX : endGutterX;
        const opp = i % 2 === 0 ? endGutterX : startGutterX;
        pts.push([edge, c.top + 24], [edge, c.bottom - 14], [opp, c.bottom + 24]);
      });
      pts.push(
        [mx(0.5), workMoreBox.bottom + 18],
        [endGutterX, svcSec.top + 24],
        [endGutterX, svcRows.top + (svcRows.bottom - svcRows.top) * 0.5],
        [endGutterX, extraChips.bottom + 12],
        [mx(0.5), gapChipsArtY],
        [startGutterX, articles.top + 18],
        [startGutterX, articles.bottom + 22],
        [startGutterX, faqBlock.bottom + 8],
        [mx(0.1), H + 4]
      );
    }

    // Pure-JS Bezier arc-length + point sampling (0 SVG getPointAtLength / getTotalLength DOM calls!)
    const mainCurve = buildCatmullRomCurve(pts, 0.54, 12, true);
    const curveA = bristleA ? buildOffsetCurve(pts, isMobile ? 3.2 : 6, isMobile ? 1 : 2.1) : null;
    const curveB = bristleB ? buildOffsetCurve(pts, isMobile ? -3.4 : -6.2, isMobile ? 1.1 : 2.3) : null;
    const curveThread = buildOffsetCurve(pts, isMobile ? 6.5 : 13, 0);

    scopeTopDoc = scope!.getBoundingClientRect().top + window.scrollY;
    cachedNibScale = window.innerWidth <= 880 ? 0.78 : 1.05;

    // Batch all SVG DOM writes together after all layout reads (zero layout thrashing)
    svg!.setAttribute("viewBox", `0 0 ${W} ${H}`);
    mainPath!.setAttribute("d", mainCurve.d);
    if (bristleA && curveA) bristleA.setAttribute("d", curveA.d);
    if (bristleB && curveB) bristleB.setAttribute("d", curveB.d);
    threadPath!.setAttribute("d", curveThread.d);

    totalLen = mainCurve.totalLen;
    bLenA = curveA ? curveA.totalLen : 0;
    bLenB = curveB ? curveB.totalLen : 0;
    threadLen = curveThread.totalLen;
    samples = mainCurve.samples;

    mainPath!.style.strokeDasharray = `${totalLen}`;
    if (bristleA) bristleA.style.strokeDasharray = `${bLenA}`;
    if (bristleB) bristleB.style.strokeDasharray = `${bLenB}`;
    threadPath!.style.strokeDasharray = `${threadLen}`;

    lastW = W;
    lastH = H;
    lastAppliedDrawn = -1;
    updateTarget();
    curDrawn = targetDrawn;
    applyDraw(curDrawn);
  }

  function tick(): void {
    if (!alive) return;
    const diff = targetDrawn - curDrawn;
    if (Math.abs(diff) < 1.2) {
      curDrawn = targetDrawn;
      applyDraw(curDrawn);
      rafId = null;
      return;
    }
    curDrawn += diff * 0.24;
    applyDraw(curDrawn);
    rafId = window.requestAnimationFrame(tick);
  }

  buildGeometry(true);
  window.addEventListener(
    "scroll",
    () => {
      if (!totalLen) return;
      updateTarget();
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    },
    { passive: true, signal }
  );

  const ro = new ResizeObserver(() => {
    const r = scope.getBoundingClientRect();
    if (Math.abs(Math.round(r.width) - lastW) < 4 && Math.abs(Math.round(r.height) - lastH) < 24) return;
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      buildGeometry(true);
      ScrollTrigger.refresh();
    }, 150);
  });
  ro.observe(scope);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (!alive) return;
      window.setTimeout(() => buildGeometry(false), 80);
    });
  }

  return () => {
    alive = false;
    ro.disconnect();
    if (rafId) window.cancelAnimationFrame(rafId);
    if (resizeTimer) window.clearTimeout(resizeTimer);
  };
}

export function initHomeStickySignature(isRtl: boolean): () => void {
  const track = document.querySelector<HTMLElement>("[data-void-pin-track]");
  const stage = document.querySelector<HTMLElement>("[data-void-pin]");
  if (!track || !stage) return () => {};

  const svg = stage.querySelector<SVGSVGElement>(".void-brush-svg");
  const nibSvg = stage.querySelector<SVGSVGElement>(".void-nib-svg");
  const core = stage.querySelector<SVGPathElement>(".vb-core");
  const bA = stage.querySelector<SVGPathElement>(".vb-bristle-a");
  const bB = stage.querySelector<SVGPathElement>(".vb-bristle-b");
  const strokesGroup = stage.querySelector<SVGGElement>(".vb-word-strokes");
  const nib = stage.querySelector<SVGGElement>(".vb-nib");
  const hint = stage.querySelector<HTMLElement>(".sig-hint");
  const words = Array.from(stage.querySelectorAll<HTMLElement>(".sig-word"));
  if (!svg || !nibSvg || !core || !nib || !strokesGroup || !words.length) return () => {};

  const SVG_NS = "http://www.w3.org/2000/svg";
  let W = 0;
  let H = 0;
  let lastBuiltW = 0;
  let lastBuiltH = 0;
  let isMobile = false;
  let appLen = 0;
  let appLenA = 0;
  let appLenB = 0;
  let appSamples: CurveSample[] = [];
  let flourishPath: SVGPathElement | null = null;
  let flourishLen = 0;
  let flourishSamples: CurveSample[] = [];
  let st: ScrollTrigger | null = null;
  let lastProgress = 0;
  let resizeTimer: number | undefined;
  let alive = true;

  interface WordItem {
    el: HTMLElement;
    startX: number;
    endX: number;
    midY: number;
    underY: number;
    lineKey: number;
  }
  interface LineStrokeItem {
    firstIdx: number;
    lastIdx: number;
    wash: SVGPathElement;
    washLen: number;
    stroke: SVGPathElement;
    strokeLen: number;
  }
  let wordData: WordItem[] = [];
  let lineStrokes: LineStrokeItem[] = [];

  function placeNib(x: number, y: number, angDeg: number, scaleVal = 1): void {
    const s = (isMobile ? 0.85 : 1.1) * scaleVal;
    nib!.setAttribute(
      "transform",
      `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${angDeg.toFixed(1)}) scale(${s.toFixed(3)})`
    );
    nib!.classList.add("is-visible");
  }

  function renderProgress(p: number): void {
    lastProgress = p;
    const clamped = Math.max(0, Math.min(1, p));
    const APP_END = 0.24;
    const WORDS_END = 0.9;

    const appProg = Math.min(1, clamped / APP_END);
    core!.style.strokeDashoffset = `${appLen * (1 - appProg)}`;
    if (bA) bA.style.strokeDashoffset = `${appLenA * (1 - Math.max(0, appProg - 0.015))}`;
    if (bB) bB.style.strokeDashoffset = `${appLenB * (1 - Math.max(0, appProg - 0.03))}`;

    const n = wordData.length;
    const span = (WORDS_END - APP_END) / n;
    let activeNib: [number, number, number, number] | null = null;

    if (clamped < APP_END) {
      nibSvg!.classList.remove("is-front");
      if (clamped > 0.008 && appSamples.length > 1) {
        const pt = sampleAtLength(appSamples, Math.max(0.1, appProg * appLen));
        if (pt) activeNib = [pt.x, pt.y, pt.ang, 1];
      }
      wordData.forEach((wd) => {
        wd.el.style.clipPath = isRtl ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)";
        wd.el.classList.remove("is-wet");
      });
      lineStrokes.forEach((ls) => {
        ls.stroke.style.strokeDashoffset = `${ls.strokeLen}`;
        ls.wash.style.strokeDashoffset = `${ls.washLen}`;
      });
      if (flourishPath) flourishPath.style.strokeDashoffset = `${flourishLen}`;
    } else {
      nibSvg!.classList.add("is-front");
      wordData.forEach((wd, k) => {
        const wStart = APP_END + k * span;
        const local = Math.max(0, Math.min(1, (clamped - wStart) / span));
        if (local <= 0) {
          wd.el.style.clipPath = isRtl ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)";
          wd.el.classList.remove("is-wet");
        } else if (local >= 1) {
          wd.el.style.clipPath = "inset(0 0 0 0)";
          wd.el.classList.remove("is-wet");
        } else {
          const hopEnd = k === 0 ? 0.08 : 0.18;
          if (local < hopEnd && k > 0) {
            const ht = local / hopEnd;
            const prev = wordData[k - 1];
            const arcLift = prev.lineKey !== wd.lineKey ? 18 : 26;
            const hx = prev.endX + (wd.startX - prev.endX) * ht;
            const hy = prev.midY + (wd.midY - prev.midY) * ht - Math.sin(ht * Math.PI) * arcLift;
            activeNib = [hx, hy, isRtl ? 140 : -38, 1.06 + Math.sin(ht * Math.PI) * 0.12];
            wd.el.style.clipPath = isRtl ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)";
            wd.el.classList.remove("is-wet");
          } else {
            const pt = Math.max(0, Math.min(1, (local - hopEnd) / (1 - hopEnd)));
            const pct = ((1 - pt) * 100).toFixed(2);
            wd.el.style.clipPath = isRtl ? `inset(0 0 0 ${pct}%)` : `inset(0 ${pct}% 0 0)`;
            wd.el.classList.add("is-wet");
            const bx = wd.startX + (wd.endX - wd.startX) * pt;
            const by = wd.midY + Math.sin(pt * Math.PI * 2.5) * (isMobile ? 4.5 : 6.5);
            const ang = (isRtl ? 132 : -48) + Math.cos(pt * Math.PI * 2.5) * 12;
            activeNib = [bx, by, ang, 1.02];
          }
        }
      });

      lineStrokes.forEach((ls) => {
        const lStart = APP_END + ls.firstIdx * span;
        const lEnd = APP_END + (ls.lastIdx + 1) * span;
        const lp = Math.max(0, Math.min(1, (clamped - lStart) / Math.max(0.001, lEnd - lStart)));
        ls.stroke.style.strokeDashoffset = `${ls.strokeLen * (1 - lp)}`;
        ls.wash.style.strokeDashoffset = `${ls.washLen * (1 - Math.max(0, lp - 0.03))}`;
      });

      if (clamped >= WORDS_END && flourishPath) {
        const fp = Math.max(0, Math.min(1, (clamped - WORDS_END) / (1 - WORDS_END)));
        const drawT = Math.min(1, fp / 0.78);
        flourishPath.style.strokeDashoffset = `${flourishLen * (1 - drawT)}`;
        if (fp < 0.94 && flourishSamples.length > 1) {
          const fpt = sampleAtLength(flourishSamples, Math.max(0.1, drawT * flourishLen));
          if (fpt) activeNib = [fpt.x, fpt.y, fpt.ang, 1 - Math.max(0, (fp - 0.78) * 1.4)];
        }
      } else if (flourishPath) {
        flourishPath.style.strokeDashoffset = `${flourishLen}`;
      }
    }

    if (hint) hint.classList.toggle("is-done", clamped > 0.25);
    if (activeNib) placeNib(activeNib[0], activeNib[1], activeNib[2], activeNib[3]);
    else nib!.classList.remove("is-visible");
  }

  function measureAndBuild(force = false): void {
    if (!alive) return;
    const stR = stage!.getBoundingClientRect();
    const newW = Math.round(stR.width);
    const newH = Math.round(stR.height);
    if (newW < 100 || newH < 200) return;
    if (!force && lastBuiltW > 0 && Math.abs(newW - lastBuiltW) < 4 && Math.abs(newH - lastBuiltH) < 8) {
      return;
    }
    W = newW;
    H = newH;
    lastBuiltW = newW;
    lastBuiltH = newH;
    isMobile = W <= 780;

    const mx = (f: number) => (isRtl ? W * (1 - f) : W * f);
    const portrait = stage!.querySelector<HTMLElement>(".void-portrait-wrap");
    const copy = stage!.querySelector<HTMLElement>(".void-copy");
    const chipTL = stage!.querySelector<HTMLElement>(".orbit-chip--tl");
    const chipBL = stage!.querySelector<HTMLElement>(".orbit-chip--bl");

    const tlB = layoutBoxRelativeTo(chipTL, stage!);
    const blB = layoutBoxRelativeTo(chipBL, stage!);
    const pB = layoutBoxRelativeTo(portrait, stage!) || {
      left: W * 0.4,
      right: W * 0.6,
      top: 80,
      bottom: 320,
      mid: 200,
      w: 240,
      h: 240,
    };
    const cB = layoutBoxRelativeTo(copy, stage!) || {
      left: W * 0.2,
      right: W * 0.8,
      top: 350,
      bottom: 520,
      mid: 435,
      w: W * 0.6,
      h: 170,
    };

    wordData = words.map((el) => {
      const r = el.getBoundingClientRect();
      const left = r.left - stR.left;
      const right = r.right - stR.left;
      const top = r.top - stR.top;
      const bottom = r.bottom - stR.top;
      return {
        el,
        startX: isRtl ? right : left,
        endX: isRtl ? left : right,
        midY: top + r.height * 0.56,
        underY: bottom + 1,
        lineKey: Math.round(top / 16),
      };
    });

    const first = wordData[0];
    const lastWord = wordData[wordData.length - 1];
    const dir = isRtl ? -1 : 1;
    const wordGrad = svg!.querySelector<SVGLinearGradientElement>("#voidWordGrad");
    if (wordGrad && first && lastWord) {
      wordGrad.setAttribute("gradientUnits", "userSpaceOnUse");
      wordGrad.setAttribute("x1", first.startX.toFixed(1));
      wordGrad.setAttribute("y1", first.underY.toFixed(1));
      wordGrad.setAttribute("x2", lastWord.endX.toFixed(1));
      wordGrad.setAttribute("y2", lastWord.underY.toFixed(1));
    }
    let approachPts: Array<[number, number]>;
    if (isMobile) {
      const openMidX = isRtl ? pB.right + (W - pB.right) * 0.52 : pB.left * 0.48;
      const outerEdgeX = isRtl ? W - 11 : 11;
      approachPts = [
        [mx(0.12), -6],
        [openMidX, pB.top + 26],
        [outerEdgeX, pB.top + 104],
        [openMidX + dir * 10, pB.bottom - 16],
        [outerEdgeX, (cB.top + cB.bottom) / 2 - 26],
        [outerEdgeX, (cB.top + cB.bottom) / 2 + 60],
        [first.startX - dir * 12, first.midY - 2],
      ];
    } else {
      const leftBound = Math.min(tlB ? tlB.left : W, blB ? blB.left : W);
      const rightBound = Math.max(tlB ? tlB.right : 0, blB ? blB.right : 0);
      const safeX = isRtl ? Math.min(W - 36, rightBound + 58) : Math.max(36, leftBound - 58);
      const edgeX = isRtl ? W - 26 : 26;
      const laneA = isRtl
        ? Math.max(safeX, Math.min(edgeX - 40, safeX + 6))
        : Math.min(safeX, Math.max(edgeX + 40, safeX - 6));
      const tlMidY = tlB ? (tlB.top + tlB.bottom) / 2 : pB.top + pB.h * 0.22;
      const blMidY = blB ? (blB.top + blB.bottom) / 2 : pB.bottom - 56;
      approachPts = [
        [edgeX, -6],
        [edgeX, Math.max(90, tlMidY - 58)],
        [laneA, tlMidY + 56],
        [edgeX, blMidY + 18],
        [laneA, (cB.top + cB.bottom) / 2 + 16],
        [edgeX, first.midY - 72],
        [mx(0.16), first.midY - 8],
        [first.startX - dir * 24, first.midY],
      ];
    }

    const appCurve = buildCatmullRomCurve(approachPts, 0.54, 14, true);
    const appCurveA = bA ? buildOffsetCurve(approachPts, isMobile ? 3.2 : 6, isMobile ? 1 : 2) : null;
    const appCurveB = bB ? buildOffsetCurve(approachPts, isMobile ? -3.2 : -6, isMobile ? 1 : 2) : null;

    svg!.setAttribute("viewBox", `0 0 ${W} ${H}`);
    nibSvg!.setAttribute("viewBox", `0 0 ${W} ${H}`);
    core!.setAttribute("d", appCurve.d);
    if (bA && appCurveA) bA.setAttribute("d", appCurveA.d);
    if (bB && appCurveB) bB.setAttribute("d", appCurveB.d);

    appLen = appCurve.totalLen;
    appSamples = appCurve.samples;
    appLenA = appCurveA ? appCurveA.totalLen : 0;
    appLenB = appCurveB ? appCurveB.totalLen : 0;
    core!.style.strokeDasharray = `${appLen}`;
    if (bA) bA.style.strokeDasharray = `${appLenA}`;
    if (bB) bB.style.strokeDasharray = `${appLenB}`;

    strokesGroup!.innerHTML = "";
    lineStrokes = [];
    const groups: Array<{ firstIdx: number; lastIdx: number }> = [];
    wordData.forEach((wd, i) => {
      const prev = groups[groups.length - 1];
      if (!prev || wordData[prev.lastIdx].lineKey !== wd.lineKey) {
        groups.push({ firstIdx: i, lastIdx: i });
      } else {
        prev.lastIdx = i;
      }
    });
    const frag = document.createDocumentFragment();
    groups.forEach((grp, gi) => {
      const fw = wordData[grp.firstIdx];
      const lw = wordData[grp.lastIdx];
      const sx = fw.startX;
      const ex = lw.endX;
      const y = Math.max(fw.underY, lw.underY) + 1;
      const mx1 = sx + (ex - sx) * 0.34;
      const mx2 = sx + (ex - sx) * 0.68;
      const wave = (gi % 2 === 0 ? -1 : 1) * (isMobile ? 1.8 : 2.8);
      const y1 = y + wave;
      const y2 = y - wave * 0.7;
      const ey = y + 0.4;
      const dLine = `M ${sx.toFixed(1)} ${y.toFixed(1)} C ${mx1.toFixed(1)} ${y1.toFixed(1)}, ${mx2.toFixed(1)} ${y2.toFixed(1)}, ${ex.toFixed(1)} ${ey.toFixed(1)}`;
      const lineLen = cubicBezierLength(sx, y, mx1, y1, mx2, y2, ex, ey, 16);

      const wash = document.createElementNS(SVG_NS, "path");
      wash.setAttribute("class", "vb-word-wash");
      wash.setAttribute("d", dLine);
      wash.setAttribute("stroke-width", isMobile ? "9" : "12");
      wash.style.strokeDasharray = `${lineLen}`;
      frag.appendChild(wash);

      const stroke = document.createElementNS(SVG_NS, "path");
      stroke.setAttribute("class", "vb-word-stroke");
      stroke.setAttribute("d", dLine);
      stroke.setAttribute("stroke-width", isMobile ? "2.8" : "3.6");
      stroke.style.strokeDasharray = `${lineLen}`;
      frag.appendChild(stroke);

      lineStrokes.push({
        firstIdx: grp.firstIdx,
        lastIdx: grp.lastIdx,
        wash,
        washLen: lineLen,
        stroke,
        strokeLen: lineLen,
      });
    });

    const last = wordData[wordData.length - 1];
    const clampFX = (x: number) => Math.max(12, Math.min(W - 12, x));
    const fy = last.underY + 1.4;
    const fPts: Array<[number, number]> = [
      [clampFX(last.endX), fy],
      [clampFX(last.endX + dir * (isMobile ? 10 : 28)), fy - 2.5],
      [clampFX(last.endX + dir * (isMobile ? 15 : 46)), fy + 5],
      [clampFX(last.endX + dir * (isMobile ? 6 : 24)), fy + 12],
    ];
    const fCurve = buildCatmullRomCurve(fPts, 0.6, 12, true);
    flourishPath = document.createElementNS(SVG_NS, "path");
    flourishPath.setAttribute("class", "vb-word-stroke");
    flourishPath.setAttribute("d", fCurve.d);
    flourishPath.setAttribute("stroke-width", isMobile ? "2.6" : "3.4");
    flourishLen = fCurve.totalLen;
    flourishSamples = fCurve.samples;
    flourishPath.style.strokeDasharray = `${flourishLen}`;
    frag.appendChild(flourishPath);
    strokesGroup!.appendChild(frag);

    renderProgress(lastProgress);
  }

  measureAndBuild(true);
  st = ScrollTrigger.create({
    trigger: track,
    start: "top top",
    end: "bottom bottom",
    scrub: 0.22,
    invalidateOnRefresh: true,
    onRefresh: () => measureAndBuild(false),
    onUpdate: (self) => renderProgress(self.progress),
  });
  renderProgress(st.progress || 0);

  const onResize = () => {
    if (Math.abs(window.innerWidth - W) < 8) return;
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      measureAndBuild(true);
      ScrollTrigger.refresh();
    }, 180);
  };
  window.addEventListener("resize", onResize);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (!alive) return;
      window.setTimeout(() => measureAndBuild(false), 120);
    });
  }

  return () => {
    alive = false;
    if (st) st.kill();
    window.removeEventListener("resize", onResize);
    if (resizeTimer) window.clearTimeout(resizeTimer);
  };
}
