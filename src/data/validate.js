// One set of rules, used by the form in the browser and by the API on the server.

export const LIMITS = { name: 80, email: 254, messageMin: 10, messageMax: 2000 };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Remove control characters but keep normal line breaks.
export const clean = (value) =>
  String(value ?? "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();

export function validate(body) {
  const data = typeof body === "object" && body !== null && !Array.isArray(body) ? body : {};
  const name = clean(data.name);
  const email = clean(data.email);
  const message = clean(data.message);
  const errors = {};

  if (!name) errors.name = "Please enter your name.";
  else if (name.length > LIMITS.name) errors.name = `Keep your name under ${LIMITS.name} characters.`;

  if (!email) errors.email = "Please enter your email address.";
  else if (email.length > LIMITS.email || !EMAIL.test(email)) errors.email = "That email address doesn't look right.";

  if (message.length < LIMITS.messageMin) errors.message = `Write at least ${LIMITS.messageMin} characters.`;
  else if (message.length > LIMITS.messageMax) errors.message = `Keep the message under ${LIMITS.messageMax} characters.`;

  return { ok: Object.keys(errors).length === 0, errors, value: { name, email, message } };
}
