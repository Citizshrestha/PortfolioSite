// Usage: node --env-file=.env scripts/test-email.mjs   (dev server must be running)
import nodemailer from "nodemailer";

const url = process.env.TEST_URL || "http://localhost:3000/api/contact";
const res = await fetch(url, {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({
    name: "Test",
    email: "test@example.com",
    subject: "Contact form test",
    message: "Automated test of the contact form.",
  }),
}).catch((e) => ({ ok: false, status: e.cause?.code || e.message }));
console.log(`Contact form (Brevo API): ${res.ok ? "OK" : "FAIL"} ${res.status}`);

const smtp = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: process.env.SMTP_SECURE === "true",
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD },
});
await smtp
  .verify()
  .then(() => console.log("SMTP login: OK"))
  .catch((e) => console.log(`SMTP login: FAIL ${e.code} ${e.message}`));
