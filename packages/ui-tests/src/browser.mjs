// The `page` fixture: a Firefox tab of the test's own while it runs. Tests run concurrently, one per
// Firefox (maxConcurrency), so each has its own focus, pointer and viewport.
import { inject, test as base } from "vitest";
import { attach } from "webdriverio";

const KEYS = {
  Enter: "\uE007", Tab: "\uE004", Escape: "\uE00C", Space: " ", ArrowUp: "\uE013", ArrowDown: "\uE015", ArrowLeft: "\uE012", ArrowRight: "\uE014",
  Home: "\uE011", End: "\uE010", Shift: "\uE008", F10: "\uE03A",
};

/** WebDriver BiDi over one socket, for the viewport: a Firefox window can't be narrower than 500px. */
async function bidi(url) {
  const socket = new WebSocket(url);
  await new Promise((resolve, reject) => {
    socket.onopen = resolve;
    socket.onerror = () => reject(new Error(`No WebDriver BiDi connection to ${url}`));
  });
  const waiting = new Map();
  let id = 0;
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    const [resolve, reject] = waiting.get(message.id) ?? [];
    if (!resolve) return;
    waiting.delete(message.id);
    if (message.type === "error") reject(new Error(`${message.error}: ${message.message}`));
    else resolve(message.result);
  };
  return (method, params) =>
    new Promise((resolve, reject) => {
      waiting.set(++id, [resolve, reject]);
      socket.send(JSON.stringify({ id, method, params }));
    });
}

async function connect({ port, sessionId, capabilities }) {
  const { webSocketUrl, ...classic } = capabilities;
  const browser = await attach({ hostname: "127.0.0.1", port, path: "/", logLevel: "error", connectionRetryCount: 0, sessionId, capabilities: classic, options: {} });
  await browser.setTimeout({ script: 60_000, pageLoad: 60_000 });
  const send = await bidi(webSocketUrl);
  const context = await browser.getWindowHandle();
  let viewport = "";
  let pointerUsed = false;
  let forced = false;

  /** Forced colors mode (Windows contrast themes), as Firefox's "Contrast Control" setting turns it on. */
  const setForcedColors = async (on) => {
    await browser.setMozContext("chrome");
    try {
      // 2: always the browser's own colors. 0: only when the system has a contrast theme.
      await browser.execute((use) => Services.prefs.setIntPref("browser.display.document_color_use", use), on ? 2 : 0);
    } finally {
      await browser.setMozContext("content");
    }
    forced = on;
  };

  const page = {
    browser,
    async open(path, { width = 1280, height = 900, forcedColors = false } = {}) {
      if (forced !== forcedColors) await setForcedColors(forcedColors);
      if (viewport !== `${width}x${height}`) {
        // On an empty page: a component's resize handlers would otherwise run on the page being left.
        await browser.url(`${inject("server")}/blank`);
        await send("browsingContext.setViewport", { context, viewport: { width, height } });
        viewport = `${width}x${height}`;
      }
      if (pointerUsed) {
        // The pointer stays where the last test left it, and would hover what loads under it.
        await browser.performActions([{ type: "pointer", id: "mouse", parameters: { pointerType: "mouse" }, actions: [{ type: "pointerMove", duration: 0, x: 0, y: height - 1 }] }]);
        await browser.releaseActions();
        pointerUsed = false;
      }
      await browser.url(inject("server") + path);
      const error = await browser.execute(() => (document.contentType === "text/plain" ? document.body.textContent : null));
      if (error) throw new Error(error);
      // Bootstrap's module has run by the load event; its first paint and any popover positioning come a frame later.
      await browser.execute(async () => {
        const frames = (n, done) => requestAnimationFrame(() => (n > 1 ? frames(n - 1, done) : done("frames")));
        // Not document.fonts.ready: about one page in a hundred, it never settles in Firefox.
        const waits = { fonts: Promise.all([...document.fonts].map((font) => font.load())), frames: new Promise((done) => frames(2, done)) };
        for (const [what, wait] of Object.entries(waits)) {
          const late = new Promise((done) => setTimeout(done, 10_000, "late"));
          if ((await Promise.race([wait, late])) === "late") throw new Error(`${location.pathname}: no ${what} after 10 s`);
        }
      });
    },
    /** Runs a function in the page. It may return a promise. */
    run: (fn, ...args) => browser.execute(fn, ...args),
    /** Presses real keys, one after another: `press("ArrowDown", "Enter")`, `press("Shift+Tab")`. */
    async press(...keys) {
      for (const key of keys) await browser.keys(key.split("+").map((k) => KEYS[k] ?? k));
    },
    /**
     * Presses the context menu key. Firefox turns Shift+F10 into a contextmenu event in its own window
     * code, which WebDriver's keys don't reach, so this sends the event Firefox would, unless the page
     * handled the key itself.
     */
    async pressContextMenuKey() {
      await browser.execute(() => {
        window.contextMenuKey = { handled: false };
        document.addEventListener("contextmenu", () => (window.contextMenuKey.handled = true), { once: true, capture: true });
        // On window, so it runs after every listener on the page.
        window.addEventListener("keydown", (event) => event.key === "F10" && event.defaultPrevented && (window.contextMenuKey.handled = true));
      });
      await page.press("Shift+F10");
      await browser.execute(() => {
        if (window.contextMenuKey.handled) return;
        const el = document.activeElement;
        const { left, bottom } = el.getBoundingClientRect();
        el.dispatchEvent(new PointerEvent("contextmenu", { bubbles: true, cancelable: true, composed: true, button: 0, clientX: left, clientY: bottom, view: window }));
      });
    },
    type: (text) => browser.keys([...text]),
    /** Moves the pointer over an element, then clicks with `button` when given. */
    async pointer(selector, button) {
      pointerUsed = true;
      const element = await browser.$(selector);
      if (button) await element.click({ button });
      else await element.moveTo();
    },
    /** Moves the pointer through points in the viewport, stopping at each. */
    async pointerAlong(points) {
      pointerUsed = true;
      const actions = points.flatMap(({ x, y }) => [{ type: "pointerMove", duration: 0, x: Math.round(x), y: Math.round(y) }, { type: "pause", duration: 20 }]);
      await browser.performActions([{ type: "pointer", id: "mouse", parameters: { pointerType: "mouse" }, actions }]);
    },
    /**
     * A PNG of part of the viewport, in a few milliseconds: a screenshot of an empty box laid over it.
     * Not BiDi's clipped one, because Firefox closes a session's connection after about 4000 commands.
     */
    async clip(rect) {
      const box = await browser.execute(({ x, y, width, height }) => {
        window.clipBox ??= document.documentElement.appendChild(document.createElement("div"));
        window.clipBox.style.cssText = `position: fixed; inset: ${y}px auto auto ${x}px; width: ${width}px; height: ${height}px; pointer-events: none`;
        return window.clipBox;
      }, rect);
      return Buffer.from(await browser.takeElementScreenshot(Object.values(box)[0]), "base64");
    },
    screenshot: async ({ full = true } = {}) => Buffer.from(await (full ? browser.fullPageScreenshot() : browser.takeScreenshot()), "base64"),
  };
  return page;
}

const sessions = inject("sessions");
const connections = sessions.map(() => null);
const free = sessions.map((_, i) => i);
const queue = [];

async function useSlot(slot, use) {
  try {
    connections[slot] ??= connect(sessions[slot]);
    const page = await connections[slot];
    await page.browser.releaseActions();
    await use(page);
  } finally {
    const next = queue.shift();
    if (next) next(slot);
    else free.push(slot);
  }
}

export const test = base.extend({
  page: async ({}, use) => useSlot(free.pop() ?? (await new Promise((resolve) => queue.push(resolve))), use),
  /**
   * Runs `work(page, wanted)` on a second Firefox, or returns null when none is idle. The work stops once
   * `wanted()` says another test waits for that Firefox. The test awaits what this returns.
   */
  borrow: async ({}, use) => use((work) => (free.length ? useSlot(free.pop(), (page) => work(page, () => queue.length > 0)) : null)),
});
