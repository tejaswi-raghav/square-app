"use client";
import { formsEnabled, topics } from "@/lib/forms";
import { describedBy, Field } from "./Field";
import { useSubmit } from "./useSubmit";

export function ContactForm() {
  const { state, errors, message, submit } = useSubmit();
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const ok = await submit({
      kind: "contact",
      name: f.get("name"),
      email: f.get("email"),
      organisation: f.get("organisation") || "",
      topic: f.get("topic") || undefined,
      message: f.get("message"),
      consent: f.get("consent") === "on",
      website: f.get("website") || undefined,
    });
    if (ok) e.currentTarget?.reset();
  }
  if (state === "done")
    return (
      <p className="ok" role="status">
        {message}
      </p>
    );
  return (
    <form className="form" noValidate onSubmit={onSubmit}>
      <div className="form__row">
        <Field id="c-name" label="Name" error={errors.name}>
          <input id="c-name" name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={describedBy("c-name", errors.name)} required />
        </Field>
        <Field id="c-email" label="Email" error={errors.email}>
          <input id="c-email" name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={describedBy("c-email", errors.email)} required />
        </Field>
      </div>
      <div className="form__row">
        <Field id="c-org" label="Organisation (optional)" error={errors.organisation}>
          <input id="c-org" name="organisation" autoComplete="organization" />
        </Field>
        <Field id="c-topic" label="Topic" error={errors.topic}>
          <select id="c-topic" name="topic" defaultValue="" aria-invalid={!!errors.topic} aria-describedby={describedBy("c-topic", errors.topic)} required>
            <option value="" disabled>
              Choose one
            </option>
            {topics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field id="c-msg" label="Message" error={errors.message} hint="Please don't include personal health information.">
        <textarea id="c-msg" name="message" aria-invalid={!!errors.message} aria-describedby={describedBy("c-msg", errors.message, true)} required />
      </Field>
      <div className="hp" aria-hidden="true">
        <label htmlFor="c-website">Website</label>
        <input id="c-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="check">
        <input type="checkbox" name="consent" aria-invalid={!!errors.consent} />
        <span>You may use these details to reply to me. They are not used for anything else.</span>
      </label>
      {errors.consent && <p className="err" role="alert">{errors.consent}</p>}
      <div className="form__foot">
        <button className="btn btn--solid" type="submit" disabled={state === "sending"}>
          {state === "sending" ? "sending" : "send message"}
        </button>
        {!formsEnabled && <p className="label">Preview build: forms are switched off.</p>}
      </div>
      {state === "error" && (
        <p className="err" role="alert">
          {message}
        </p>
      )}
    </form>
  );
}
