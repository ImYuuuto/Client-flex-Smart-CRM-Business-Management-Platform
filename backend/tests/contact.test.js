import assert from "node:assert/strict";
import http from "node:http";
import { once } from "node:events";
import { test, before, after, mock } from "node:test";
import express from "express";
import errorHandler from "../src/middlewares/errorHandler.js";

// The test process uses fake configuration and never contacts Resend or the database.
const validMessage = {
  name: "Jane Cooper",
  email: "visitor@example.com",
  company: "Example",
  message: "I have a question.",
};
const requests = [];
let providerResult = "success";
let server;
let app;

mock.timers.enable({ apis: ["Date"], now: new Date("2026-12-29T12:00:00Z") });
const { default: contactRoutes } = await import("../src/modules/contact/contact.routes.js");

before(async () => {
  process.env.RESEND_API_KEY = "re_test_only";
  process.env.CONTACT_FROM_EMAIL = "Client Flex <onboarding@resend.dev>";
  process.env.CONTACT_TO_EMAIL = "owner@example.com";

  mock.method(globalThis, "fetch", async (url, options) => {
    requests.push({ url, options });
    if (providerResult === "network") throw new Error("Network failure");
    if (providerResult === "rejected") {
      return { ok: false, status: 403 };
    }
    if (providerResult === "invalid") {
      return { ok: true, json: async () => ({}) };
    }
    return { ok: true, json: async () => ({ id: "mock-email-id" }) };
  });

  app = express();
  app.use(express.json());
  app.use("/api/contact", contactRoutes);
  app.use(errorHandler);
  server = app.listen(0, "127.0.0.1");
  await once(server, "listening");
});

after(async () => {
  if (server?.listening) await new Promise((resolve) => server.close(resolve));
  mock.restoreAll();
  mock.timers.reset();
});

const submit = (body, headers = {}) => new Promise((resolve, reject) => {
  const req = http.request({
    hostname: "127.0.0.1",
    port: server.address().port,
    path: "/api/contact",
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
  }, (res) => {
    let text = "";
    res.on("data", (chunk) => { text += chunk; });
    res.on("end", () => resolve({
      status: res.statusCode,
      headers: res.headers,
      body: JSON.parse(text),
    }));
  });
  req.on("error", reject);
  req.end(JSON.stringify(body));
});

const resetWindow = () => mock.timers.tick(15 * 60 * 1000);

test("validates required fields, formats, types and length limits", async () => {
  const invalid = [
    [{}, ["name", "email", "message"]],
    [{ ...validMessage, name: "  ", email: "not-an-email", message: " " }, ["name", "email", "message"]],
    [{ ...validMessage, company: "x".repeat(151), message: "x".repeat(5001) }, ["company", "message"]],
    [{ ...validMessage, name: 123 }, ["name"]],
    [{ ...validMessage, email: "a@example.com\r\nBcc: other@example.com" }, ["email"]],
  ];
  const count = requests.length;
  for (const [body, fields] of invalid) {
    const response = await submit(body);
    assert.equal(response.status, 400);
    assert.equal(response.body.success, false);
    for (const field of fields) {
      assert.ok(response.body.errors.some((issue) => issue.field === field));
    }
  }
  assert.equal(requests.length, count);
});

test("accepts public submissions, trims input and uses fixed email configuration", async () => {
  resetWindow();
  const response = await submit({
    ...validMessage,
    name: "  Jane Cooper  ",
    email: " visitor@example.com ",
    message: " <script>literal text</script> ",
    from: "spoof@example.com",
    to: "spoof@example.com",
  });
  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);
  const { url, options } = requests.at(-1);
  const payload = JSON.parse(options.body);
  assert.equal(url, "https://api.resend.com/emails");
  assert.equal(options.method, "POST");
  assert.equal(options.headers.Authorization, "Bearer re_test_only");
  assert.equal(payload.from, process.env.CONTACT_FROM_EMAIL);
  assert.deepEqual(payload.to, [process.env.CONTACT_TO_EMAIL]);
  assert.equal(payload.reply_to, "visitor@example.com");
  assert.ok(payload.text.includes("Name: Jane Cooper"));
  assert.ok(payload.text.endsWith("<script>literal text</script>"));
  assert.ok(!("html" in payload));
});

test("accepts missing optional company", async () => {
  const { company, ...body } = validMessage;
  const response = await submit(body);
  assert.equal(response.status, 200);
  assert.ok(JSON.parse(requests.at(-1).options.body).text.includes("Company: Not provided"));
});

test("returns safe failures for missing configuration and rejected/network/invalid provider responses", async () => {
  resetWindow();
  const count = requests.length;
  delete process.env.RESEND_API_KEY;
  const unavailable = await submit(validMessage);
  assert.equal(unavailable.status, 503);
  assert.equal(requests.length, count);
  process.env.RESEND_API_KEY = "re_test_only";
  for (const outcome of ["rejected", "network", "invalid"]) {
    providerResult = outcome;
    const response = await submit(validMessage);
    assert.equal(response.status, 502);
    assert.equal(response.body.success, false);
    assert.ok(!response.body.message.includes("re_test_only"));
  }
  providerResult = "success";
});

test("blocks the sixth attempt even with spoofed forwarded IPs and resets after the window", async () => {
  resetWindow();
  const count = requests.length;
  for (let i = 0; i < 5; i++) {
    const response = await submit(validMessage, { "X-Forwarded-For": "192.0.2." + (i + 1) });
    assert.equal(response.status, 200);
  }
  const blocked = await submit(validMessage, { "X-Forwarded-For": "192.0.2.99" });
  assert.equal(blocked.status, 429);
  assert.equal(blocked.body.success, false);
  assert.ok(Number(blocked.headers["retry-after"]) > 0);
  assert.equal(requests.length, count + 5);
  resetWindow();
  assert.equal((await submit(validMessage)).status, 200);
});

test("bounds total attempts across distinct clients", async () => {
  resetWindow();
  // Simulate a trusted local proxy only within this test.
  app.set("trust proxy", "loopback");
  try {
    const count = requests.length;
    for (let i = 1; i <= 100; i++) {
      const response = await submit(validMessage, { "X-Forwarded-For": "192.0.2." + i });
      assert.equal(response.status, 200);
    }
    const blocked = await submit(validMessage, { "X-Forwarded-For": "192.0.2.101" });
    assert.equal(blocked.status, 429);
    assert.equal(requests.length, count + 100);
  } finally {
    app.set("trust proxy", false);
  }
});
