// Starts Firefox through geckodriver, both already on the machine. Nothing here downloads a browser
// or a driver: WebdriverIO is only given the address of the geckodriver this file started.
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { createServer } from "node:net";
import { delimiter, join } from "node:path";

const onPath = (name) => (process.env.PATH ?? "").split(delimiter).map((dir) => join(dir, name)).find(existsSync);

/** The Firefox and geckodriver to use: the environment's, else the ones GitHub's runners or the PATH have. */
export function executables() {
  const { FIREFOX_BIN, GECKODRIVER_PATH, GECKOWEBDRIVER } = process.env;
  const firefox = FIREFOX_BIN || onPath("firefox");
  const geckodriver =
    GECKODRIVER_PATH || (GECKOWEBDRIVER && [join(GECKOWEBDRIVER, "geckodriver"), GECKOWEBDRIVER].find(existsSync)) || onPath("geckodriver");
  for (const [name, variable, path] of [["Firefox", "FIREFOX_BIN", firefox], ["geckodriver", "GECKODRIVER_PATH", geckodriver]]) {
    if (!path || !existsSync(path)) throw new Error(`${name} not found${path ? ` at ${path}` : " on the PATH"}. Install it, or set ${variable} to its path.`);
  }
  return { firefox, geckodriver };
}

function freePort() {
  return new Promise((resolve, reject) => {
    const probe = createServer().once("error", reject);
    probe.listen(0, "127.0.0.1", () => {
      const { port } = probe.address();
      probe.close(() => resolve(port));
    });
  });
}

const capabilities = (firefox) => ({
  browserName: "firefox",
  webSocketUrl: true,
  // Commands go over WebDriver Classic. Only the viewport needs BiDi, on a socket browser.mjs opens.
  "wdio:enforceWebDriverClassic": true,
  "moz:firefoxOptions": {
    binary: firefox,
    args: ["-headless", "--width=1280", "--height=900"],
    prefs: {
      // Overlays open and close at once instead of after a 150 to 500 ms animation.
      "ui.prefersReducedMotion": 1,
      "ui.systemUsesDarkTheme": 0,
      // Pages come from the local server only.
      "network.proxy.type": 0,
      "network.captive-portal-service.enabled": false,
      // Same text rendering whatever the machine's display says.
      "layout.css.devPixelsPerPx": "1.0",
      "gfx.webrender.software": true,
      "gfx.text.subpixel-position.force-disabled": true,
      "ui.caretBlinkTime": 0,
      // Every frame is drawn whole, so a screenshot doesn't depend on the frames before it.
      "gfx.webrender.max-partial-present-rects": 0,
    },
  },
});

/** Starts one headless Firefox. Returns what a test worker needs to attach to it, and how to stop it. */
export async function launch() {
  const { remote } = await import("webdriverio");
  const { firefox, geckodriver } = executables();
  const [port, marionette, websocket] = [await freePort(), await freePort(), await freePort()];
  const args = ["--port", `${port}`, "--marionette-port", `${marionette}`, "--websocket-port", `${websocket}`];
  // Forced colors have no WebDriver command in Firefox, only a preference that needs system access.
  const env = { ...process.env, MOZ_REMOTE_ALLOW_SYSTEM_ACCESS: "1" };
  const driver = spawn(geckodriver, args, { env, stdio: ["ignore", "ignore", "pipe"] });
  let log = "";
  driver.stderr.on("data", (chunk) => (log = (log + chunk).slice(-4000)));
  const kill = () => driver.kill();
  process.once("exit", kill);
  try {
    for (let tries = 0; ; tries++) {
      const status = await fetch(`http://127.0.0.1:${port}/status`).catch(() => null);
      if (status?.ok) break;
      if (driver.exitCode !== null || tries > 100) throw new Error("geckodriver did not start");
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    const browser = await remote({ hostname: "127.0.0.1", port, path: "/", logLevel: "error", connectionRetryCount: 0, capabilities: capabilities(firefox) });
    return {
      session: { port, sessionId: browser.sessionId, capabilities: browser.capabilities },
      stop: async () => {
        await browser.deleteSession().catch(() => {});
        kill();
      },
    };
  } catch (error) {
    kill();
    throw new Error(`Could not start Firefox: ${error.message}\n${log}`, { cause: error });
  }
}
