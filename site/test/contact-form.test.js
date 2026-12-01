import { test } from "node:test";
import assert from "node:assert/strict";
import { readFormspreeResponse } from "../src/lib/contact-form.js";

test("a 2xx response is a success", () => {
  assert.deepEqual(readFormspreeResponse(200, { ok: true }), { ok: true, fields: [] });
});

test("field errors name the fields, in order and without duplicates", () => {
  const body = {
    error: "Validation errors",
    errors: [
      { code: "TYPE_EMAIL", field: "email", message: "should be an email" },
      { code: "REQUIRED_FIELD_EMPTY", field: "message", message: "is required" },
      { code: "TYPE_EMAIL", field: "email", message: "again" },
    ],
  };
  assert.deepEqual(readFormspreeResponse(422, body), { ok: false, fields: ["email", "message"] });
});

test("an error without fields, or without a readable body, is a general failure", () => {
  assert.deepEqual(readFormspreeResponse(403, { error: "Form not found" }), { ok: false, fields: [] });
  assert.deepEqual(readFormspreeResponse(500, null), { ok: false, fields: [] });
  assert.deepEqual(readFormspreeResponse(429, { errors: [{ code: "X" }] }), { ok: false, fields: [] });
});
