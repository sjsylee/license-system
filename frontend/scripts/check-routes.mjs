import assert from "node:assert/strict";
import { get } from "node:http";
import { unstable_dev } from "wrangler";

const worker = await unstable_dev("worker.js", {
  local: true,
  experimental: { disableExperimentalWarning: true, watch: false },
});
const origin = `http://${worker.address}:${worker.port}`;

async function check(path, status, destination, navigate = true) {
  // Browser navigations use a different asset fallback than Next.js payload requests.
  const headers = { "Sec-Fetch-Mode": navigate ? "navigate" : "cors" };
  const response = await new Promise((resolve, reject) => {
    get(origin + path, { headers }, resolve).on("error", reject);
  });
  response.resume();
  assert.equal(response.statusCode, status, path);
  if (destination) {
    assert.equal(new URL(response.headers.location, origin).href, origin + destination);
  }
}

try {
  await check("/", 302, "/admin");
  await check("/login", 200);
  await check("/admin", 200);
  await check("/admin/programs/42", 302, "/admin/programs?id=42");
  await check("/admin/programs/42/", 302, "/admin/programs?id=42");
  await check("/admin/programs?id=42", 200);
  await check("/admin/programs/__next._full.txt", 200, null, false);
  await check("/admin/programs/invalid", 404);
} finally {
  await worker.stop();
}
