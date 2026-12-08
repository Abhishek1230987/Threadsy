
import { test } from "node:test";
import assert from "node:assert";
import app from "../app.js";

test("GET /health should return 200 and OK", async () => {
  const server = app.listen(0);

  try {
    const address = server.address();
    const response = await fetch(
      `http://127.0.0.1:${address.port}/health`
    );

    const body = await response.text();

    assert.strictEqual(response.status, 200);
    assert.strictEqual(body, "OK");
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => {
        if (error) reject(error);
        else resolve();
      });
    });
  }
});
