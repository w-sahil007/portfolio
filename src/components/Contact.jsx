import { useRef, useState } from "react";
import { profile } from "../data/content.js";
import { LIMITS, validate } from "../data/validate.js";

const EMPTY = { name: "", email: "", message: "", company: "" };
function Field({ id, label, error, children, hint }) {
  return (
    <div className="mb-3">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="font-display font-semibold">
          {label}
        </label>
        {hint}
      </div>
      <div className="mt-1.5">{children}</div>
      <p id={`${id}-error`} role={error ? "alert" : undefined} className="mt-1 min-h-5 text-sm text-danger">
        {error}
      </p>
    </div>
  );
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle, sending, success, error
  const [notice, setNotice] = useState("");
  const [sentName, setSentName] = useState("");
  const formRef = useRef(null);

  const update = (key) => (event) => {
    setValues((current) => ({ ...current, [key]: event.target.value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
  };

  async function onSubmit(event) {
    event.preventDefault();
    if (status === "sending") return;

    const check = validate(values);
    setErrors(check.errors);
    if (!check.ok) {
      formRef.current?.querySelector(`#${Object.keys(check.errors)[0]}`)?.focus();
      return;
    }

    setStatus("sending");
    setNotice("");
    let outcome;
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await response.json().catch(() => ({}));
      outcome = { ok: response.ok, data };
    } catch {
      outcome = { network: true };
    }

    if (outcome.ok) {
      setSentName(check.value.name);
      setValues(EMPTY);
      setStatus("success");
      return;
    }
    if (outcome.network) {
      setNotice("I couldn't reach the server. Please check your connection, or email me directly.");
    } else {
      setNotice(outcome.data?.error || "Something went wrong. Please email me directly.");
      if (outcome.data?.fields) setErrors(outcome.data.fields);
    }
    setStatus("error");
  }

  function reset() {
    setStatus("idle");
    setNotice("");
  }

  const sending = status === "sending";

  return (
    <section id="contact" className="py-12">
      <h2 className="text-3xl font-semibold sm:text-4xl">Contact</h2>
      <p className="mt-3 max-w-[56ch] text-muted">
        Send me a message here, or write to me directly.
      </p>

      <div className="mt-10 grid gap-12 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
          {status === "success" ? (
            <div role="status">
              <h3 className="text-2xl font-semibold">Thanks, {sentName}.</h3>
              <p className="mt-2 text-muted">Your message is saved. I'll reply to the email address you gave.</p>
              <button type="button" className="btn btn-quiet mt-5" onClick={reset}>
                Write another message
              </button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={onSubmit} noValidate>
              <Field id="name" label="Your name" error={errors.name}>
                <input
                  id="name"
                  className="field"
                  type="text"
                  autoComplete="name"
                  maxLength={LIMITS.name + 20}
                  value={values.name}
                  onChange={update("name")}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby="name-error"
                />
              </Field>
              <Field id="email" label="Your email" error={errors.email}>
                <input
                  id="email"
                  className="field"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={update("email")}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby="email-error"
                />
              </Field>
              <Field
                id="message"
                label="Message"
                error={errors.message}
                hint={
                  <span className="text-sm text-muted" aria-hidden="true">
                    {values.message.length}/{LIMITS.messageMax}
                  </span>
                }
              >
                <textarea
                  id="message"
                  className="field min-h-36 resize-y"
                  rows={5}
                  value={values.message}
                  onChange={update("message")}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby="message-error"
                />
              </Field>

              {/* Hidden from people. Bots tend to fill it in, and the server ignores those messages. */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="company">Company</label>
                <input id="company" type="text" tabIndex={-1} autoComplete="off" value={values.company} onChange={update("company")} />
              </div>

              <button type="submit" className="btn btn-primary" disabled={sending}>
                {sending ? (
                  <>
                    <span className="spinner" aria-hidden="true" />
                    Sending
                  </>
                ) : (
                  "Send message"
                )}
              </button>

              {status === "error" && notice && (
                <p role="alert" className="mt-4 rounded-lg border border-danger/40 px-4 py-3 text-sm text-danger">
                  {notice}
                </p>
              )}
            </form>
          )}
        </div>

        <div className="md:self-start">
          <ul className="space-y-2 pt-8">
            <li>
              Email:{" "}
              <a className="text-link" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </li>
            <li>
              Phone:{" "}
              <a className="text-link" href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}>
                {profile.phone}
              </a>
            </li>
            <li>
              GitHub:{" "}
              <a className="text-link" href={profile.github} target="_blank" rel="noopener noreferrer">
                w-sahil007
              </a>
            </li>
            <li>Location: {profile.location}</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
