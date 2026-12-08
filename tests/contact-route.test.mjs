import assert from "node:assert/strict";
import { after, test } from "node:test";
import { POST } from "../app/api/contact/route.ts";

const originalFetch = globalThis.fetch;
const originalKey = process.env.RESEND_API_KEY;
const originalFrom = process.env.RESEND_FROM_EMAIL;
const validContact = {
  nombre: "Ana Pérez",
  telefono: "+56912345678",
  email: "ana@example.com",
  texto: "Necesito una cotización.",
};

function request(body) {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

after(() => {
  globalThis.fetch = originalFetch;
  if (originalKey === undefined) delete process.env.RESEND_API_KEY;
  else process.env.RESEND_API_KEY = originalKey;
  if (originalFrom === undefined) delete process.env.RESEND_FROM_EMAIL;
  else process.env.RESEND_FROM_EMAIL = originalFrom;
});

test("rechaza JSON inválido y datos incompletos sin enviar", async () => {
  globalThis.fetch = () => { throw new Error("No debe llamar a Resend"); };
  assert.equal((await POST(request("{"))).status, 400);
  assert.equal((await POST(request({ ...validContact, email: "incorrecto" }))).status, 400);
  assert.equal((await POST(request({ ...validContact, texto: "   " }))).status, 400);
});

test("informa cuando falta la configuración de Resend", async () => {
  delete process.env.RESEND_API_KEY;
  delete process.env.RESEND_FROM_EMAIL;
  assert.equal((await POST(request(validContact))).status, 503);
});

test("envía los datos a Resend y comunica sus errores", async () => {
  process.env.RESEND_API_KEY = "test-key";
  process.env.RESEND_FROM_EMAIL = "contacto@example.com";
  globalThis.fetch = async (url, options) => {
    assert.equal(url, "https://api.resend.com/emails");
    const body = JSON.parse(options.body);
    assert.deepEqual(body.to, ["contacto@yga.cl"]);
    assert.equal(body.from, "contacto@example.com");
    assert.equal(body.reply_to, validContact.email);
    for (const value of Object.values(validContact)) assert.ok(body.text.includes(value));
    return new Response("{}", { status: 200 });
  };
  assert.equal((await POST(request(validContact))).status, 200);
  globalThis.fetch = async () => new Response("{}", { status: 422 });
  assert.equal((await POST(request(validContact))).status, 502);
  globalThis.fetch = async () => { throw new Error("conexión"); };
  assert.equal((await POST(request(validContact))).status, 502);
});
