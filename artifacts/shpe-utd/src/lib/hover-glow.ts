/**
 * Site-wide hover lift + glow (ported from Michael's portfolio "hover personalities").
 *
 * Tags every interactive or card-like element with `cs-hfx` plus:
 *   - a size tier   (cs-hfx--card | cs-hfx--control | cs-hfx--icon | cs-hfx--text | cs-hfx--wide)
 *   - one of five glows built from the site's theme colors (--chart-1..5):
 *       ember (brand orange) · forest (brand green) · gold · lagoon (teal-blue) · peach
 *   - cs-hfx--contained when it sits flush inside a clipping container (carousels):
 *     it glows in place instead of lifting, so nothing gets cut off.
 * The animation itself lives in src/hover-glow.css. React re-renders are picked up by a
 * MutationObserver, so new pages and carousel slides are tagged automatically.
 */

type Glow = "ember" | "forest" | "gold" | "lagoon" | "peach";
const GLOWS: Glow[] = ["ember", "forest", "gold", "lagoon", "peach"];
const GLOW_HUE: Record<Glow, number> = { ember: 25, forest: 155, gold: 44, lagoon: 198, peach: 26 };

const TAG = "cs-hfx";
const SKIP = "[data-no-glow], input, textarea, select, option, label, [contenteditable]";

// Buttons and anything that looks like one, plus links (text links get a lighter effect).
const CONTROL_SELECTOR = 'button, [role="button"], a[href]';
// Card-like boxes: rounded containers that have a fill, a border, a shadow or padding.
const CARD_SELECTOR = [
  'div[class*="rounded-"]', 'article', 'li[class*="rounded"]', 'figure', 'img[class*="rounded"]',
].join(",");

function parseRgb(color: string): [number, number, number, number] | null {
  const m = color.match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const parts = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
  return [parts[0], parts[1], parts[2], parts.length > 3 ? parts[3] : 1];
}

function hsl([r, g, b]: [number, number, number, number]) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  const h = max === r ? ((g - b) / d + (g < b ? 6 : 0)) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: h * 60, s, l };
}

/** Glow that matches a saturated brand fill, e.g. an orange button glows orange. */
function glowForFill(color: string): Glow | null {
  const rgb = parseRgb(color);
  if (!rgb || rgb[3] < 0.5) return null;
  const { h, s, l } = hsl(rgb);
  if (s < 0.3 || l < 0.08 || l > 0.92) return null;
  if (h >= 15 && h < 36) return l > 0.62 ? "peach" : "ember";
  if (h >= 36 && h < 60) return "gold";
  if (h >= 120 && h < 175) return "forest";
  if (h >= 175 && h < 230) return "lagoon";
  return null;
}

/** First ancestor with a visible background: what the element sits on. */
function backdrop(el: Element) {
  for (let node = el.parentElement; node; node = node.parentElement) {
    const rgb = parseRgb(getComputedStyle(node).backgroundColor);
    if (rgb && rgb[3] > 0.5) return hsl(rgb);
  }
  return { h: 0, s: 0, l: 1 };
}

const hueGap = (a: number, b: number) => Math.min(Math.abs(a - b), 360 - Math.abs(a - b));

function pickGlow(el: HTMLElement, ground: ReturnType<typeof backdrop>): Glow {
  const own = glowForFill(getComputedStyle(el).backgroundColor);
  // Near-black fills look best with a warm gold halo.
  const ownRgb = parseRgb(getComputedStyle(el).backgroundColor);
  const darkFill = ownRgb && ownRgb[3] > 0.5 && hsl(ownRgb).l < 0.15;
  const siblings = el.parentElement ? Array.from(el.parentElement.children) : [el];
  let index = siblings.indexOf(el) + depthOf(el);
  let glow: Glow = own ?? (darkFill ? "gold" : GLOWS[index % GLOWS.length]);
  // Never glow the same color as a colored section behind it (green card on green band).
  // Pale tints like the cream #fdf4ee count as neutral, so an orange button there stays orange.
  const coloredGround = ground.s > 0.3 && ground.l > 0.08 && ground.l < 0.82;
  for (let tries = 0; tries < GLOWS.length && coloredGround && hueGap(GLOW_HUE[glow], ground.h) < 30; tries++) {
    glow = GLOWS[++index % GLOWS.length];
  }
  return glow;
}

function depthOf(el: Element) {
  let d = 0;
  for (let n = el.parentElement; n && d < 12; n = n.parentElement) d++;
  return d;
}

/** True when the element fills a clipping ancestor (carousel slide, image frame). */
function isContained(el: HTMLElement, rect: DOMRect) {
  for (let node = el.parentElement, hops = 0; node && hops < 6; node = node.parentElement, hops++) {
    const style = getComputedStyle(node);
    if (!/(hidden|clip)/.test(style.overflow + style.overflowX + style.overflowY)) continue;
    const box = node.getBoundingClientRect();
    const room = 22; // a lifted card needs ~20px of space for its glow
    if (rect.top - box.top < room || box.bottom - rect.bottom < room ||
        rect.left - box.left < room || box.right - rect.right < room) return true;
  }
  return false;
}

function classify(el: HTMLElement, rect: DOMRect): string | null {
  const style = getComputedStyle(el);
  if (style.pointerEvents === "none" || style.visibility === "hidden") return null;
  if (rect.width < 14 || rect.height < 14) return null; // carousel dots, hairlines
  const isControl = el.matches(CONTROL_SELECTOR);
  if (isControl) {
    const fill = parseRgb(style.backgroundColor);
    const filled = (fill && fill[3] > 0.05) || parseFloat(style.borderTopWidth) > 0 || /rounded/.test(el.className);
    if (rect.width >= 600 && rect.height >= 200) return "cs-hfx--card";
    if (!filled && rect.width <= 44 && rect.height <= 44) return "cs-hfx--icon";
    if (!filled) {
      // A link wrapping a card: let the card inside carry the effect.
      if (el.querySelector('div[class*="rounded-"], img, article')) return null;
      return "cs-hfx--text";
    }
    return rect.width <= 48 && rect.height <= 48 ? "cs-hfx--icon" : "cs-hfx--control";
  }
  // Cards: skip full-bleed bands and invisible layout wrappers.
  if (rect.width > window.innerWidth * 0.94) return null;
  const fill = parseRgb(style.backgroundColor);
  const hasFill = !!fill && fill[3] > 0.04;
  const hasBorder = parseFloat(style.borderTopWidth) > 0;
  const hasShadow = style.boxShadow !== "none";
  const isMedia = el.tagName === "IMG" || el.tagName === "FIGURE";
  const padded = parseFloat(style.paddingTop) >= 12;
  const rounded = parseFloat(style.borderTopLeftRadius) > 4;
  if (!(isMedia || hasFill || hasBorder || hasShadow || (rounded && padded))) return null;
  if (rect.width < 40 || rect.height < 40) return null;
  if (style.position === "absolute" && !hasFill && !isMedia) return null; // overlays
  if (rect.width > 900 || rect.height > 640) return "cs-hfx--wide";
  return "cs-hfx--card";
}

function tag(el: HTMLElement) {
  if (el.classList.contains(TAG) || el.dataset.csHfx === "skip") return;
  if (el.closest(SKIP)) return;
  // Inside an already-tagged card, only controls get their own effect (no stacked lifts).
  const host = el.parentElement?.closest(`.${TAG}:not(.cs-hfx--text)`);
  if (host && !el.matches(CONTROL_SELECTOR)) { el.dataset.csHfx = "skip"; return; }
  const rect = el.getBoundingClientRect();
  if (!rect.width && !rect.height) return; // not laid out yet; retried on the next pass
  const tier = classify(el, rect);
  if (!tier) { el.dataset.csHfx = "skip"; return; }
  const ground = backdrop(el);
  el.classList.add(TAG, tier, `cs-glow--${pickGlow(el, ground)}`, ground.l < 0.35 ? "cs-hfx--on-dark" : "cs-hfx--on-light");
  if (tier !== "cs-hfx--text" && isContained(el, rect)) el.classList.add("cs-hfx--contained");
  // Transforms don't apply to inline boxes; icon links (an <a> around an SVG) need a box.
  if (tier === "cs-hfx--icon" && getComputedStyle(el).display === "inline") el.classList.add("cs-hfx--inline");
}

function scan() {
  // Lets CSS give a page its own glow (Meet Us is all orange). A route change always
  // re-renders the page, which triggers this scan.
  document.documentElement.dataset.csRoute = location.pathname.replace(/\/+$/, "") || "/";
  // Cards first (outer to inner via document order), then controls.
  document.querySelectorAll<HTMLElement>(`main ${CARD_SELECTOR}, footer ${CARD_SELECTOR}`).forEach(tag);
  document.querySelectorAll<HTMLElement>(CONTROL_SELECTOR).forEach(tag);
}

export function initHoverGlow() {
  if (typeof window === "undefined" || (window as any).__csHoverGlow) return;
  (window as any).__csHoverGlow = true;
  let queued = 0;
  const schedule = () => {
    if (queued) return;
    queued = window.setTimeout(() => { queued = 0; requestAnimationFrame(scan); }, 120);
  };
  new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
  // Re-measure "contained" and wide tiers after layout changes.
  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(reset, 250);
  });
  function reset() {
    document.querySelectorAll(`.${TAG}, [data-cs-hfx]`).forEach(el => {
      el.classList.remove(TAG, "cs-hfx--card", "cs-hfx--control", "cs-hfx--icon", "cs-hfx--text",
        "cs-hfx--wide", "cs-hfx--contained", "cs-hfx--inline", "cs-hfx--on-dark", "cs-hfx--on-light",
        ...GLOWS.map(g => `cs-glow--${g}`));
      (el as HTMLElement).removeAttribute("data-cs-hfx");
    });
    schedule();
  }
  schedule();
}
