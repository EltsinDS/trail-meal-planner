import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const events = {};
const removed = [];
const saved = [];
const old = "trail-meal-planner-v1-old";
const current = "trail-meal-planner-v1-current";
const resources = ["/_next/static/example.js", "/fonts/Roboto-Regular.ttf"];
const worker = await readFile(new URL("worker.js", import.meta.url), "utf8");
const { origin } = new URL("https://example.test");
const scope = {
  files: resources,
  buildId: "current",
  URL, Response,
  Request: class extends Request {
    constructor(path, init) { super(new URL(path, origin), init); }
  },
  self: {
    location: { origin }, clients: { claim() {} },
    addEventListener(type, cb) { events[type] = cb; },
  },
  fetch: async () => { throw Error("offline"); },
  caches: {
    keys: async () => [current, old, "unrelated"],
    delete: async (name) => removed.push(name),
    async open(name) {
      assert.equal(name, current);
      return {
        async addAll(items) {
          for (const item of items) {
            assert.equal(item.credentials, "omit");
            saved.push(new URL(item.url).pathname);
          }
        },
        async match(path) {
          return saved.includes(path) ? new Response(path) : undefined;
        },
      };
    },
  },
};
vm.runInNewContext(worker, scope);
for (const type of ["install", "activate"]) {
  let job;
  events[type]({ waitUntil(task) { job = task; } });
  assert.ok(job);
  await job;
}
assert.deepEqual(removed, [old]);
assert.deepEqual(saved, ["/preset", "/custom", "/custom/offline-plan", ...resources]);
function intercept(path, props = {}) {
  let job;
  const request = { url: new URL(path, origin).href, mode: "navigate",
    method: "GET", headers: new Headers(), ...props };
  events.fetch({ request, respondWith(promise) { job = promise; } });
  return job;
}
assert.equal(await (await intercept("/custom/example")).text(), "/custom/offline-plan");
assert.equal((await intercept("/")).status, 302);
for (const request of [
  intercept("/api/token"),
  intercept("/custom", { method:"POST" }),
  intercept("/custom", { headers:new Headers({Authorization:"example"}) }),
  intercept("https://other.example/custom"),
  intercept("/preset?_rsc=test", {mode:"cors"}),
  intercept("/files/plan.pdf"),
]) assert.equal(request, undefined);
console.log("Offline cache scope, upgrade cleanup and routes passed");
