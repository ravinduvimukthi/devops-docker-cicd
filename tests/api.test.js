const { test } = require("node:test");
const assert = require("node:assert");
const request = require("supertest");

const app = require("../src/app");

test("GET / should return welcome message", async () => {
  const response = await request(app).get("/");

  assert.strictEqual(response.status, 200);
  assert.strictEqual(response.body.status, "Application is running");
});

test("GET /health should return healthy status", async () => {
  const response = await request(app).get("/health");

  assert.strictEqual(response.status, 200);
  assert.strictEqual(response.body.status, "healthy");
});

test("GET /tasks should return task list", async () => {
  const response = await request(app).get("/tasks");

  assert.strictEqual(response.status, 200);
  assert.ok(Array.isArray(response.body));
});

test("POST /tasks should create a task", async () => {
  const response = await request(app).post("/tasks").send({
    title: "Learn GitHub Actions",
  });

  assert.strictEqual(response.status, 201);
  assert.strictEqual(response.body.title, "Learn GitHub Actions");
});

test("POST /tasks should reject an empty title", async () => {
  const response = await request(app).post("/tasks").send({
    title: "",
  });

  assert.strictEqual(response.status, 400);
});
