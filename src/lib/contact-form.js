// Reads Formspree's answer to a form post sent with Accept: application/json.
// Used in the browser (copied to /static/js/) and in the tests.
// Success: any 2xx. Failure: Formspree sends { error, errors: [{ code, field, message }] };
// we only take the field names, the texts on the page come from our own translations.
export function readFormspreeResponse(status, body) {
  if (status >= 200 && status < 300) return { ok: true, fields: [] };
  const errors = Array.isArray(body?.errors) ? body.errors : [];
  const fields = [...new Set(errors.map((e) => e.field).filter((f) => typeof f === "string" && f))];
  return { ok: false, fields };
}
