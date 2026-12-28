// One page server and a few Firefoxes for the whole run; the tests attach to them (browser.mjs).
import { launch } from "./firefox.mjs";
import { startServer } from "./server.mjs";

export default async function setup(project) {
  const roots = { ...project.config.provide.roots };
  const server = await startServer(roots);
  const started = await Promise.allSettled(Array.from({ length: project.config.maxConcurrency }, launch));
  const firefoxes = started.filter((s) => s.status === "fulfilled").map((s) => s.value);
  const stop = async () => {
    await Promise.all(firefoxes.map((f) => f.stop()));
    await server.close();
  };
  const failed = started.find((s) => s.status === "rejected");
  if (failed) {
    await stop();
    throw failed.reason;
  }
  project.provide("server", server.url);
  project.provide("sessions", firefoxes.map((f) => f.session));
  return stop;
}
