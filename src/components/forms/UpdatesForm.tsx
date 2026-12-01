"use client";
import { roles, formsEnabled } from "@/lib/forms";
import { describedBy, Field } from "./Field";
import { useSubmit } from "./useSubmit";

export function UpdatesForm({ idPrefix = "u" }: { idPrefix?: string }) {
  const { state, errors, message, submit } = useSubmit();
  const id = (n: string) => `${idPrefix}-${n}`;
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const ok = await submit({
      kind: "updates",
      email: f.get("email"),
      role: f.get("role") || undefined,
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
    <form className="form" noValidate onSubmit={onSubmit} aria-describedby={`${id("note")}`}>
      <div className="form__row">
        <Field id={id("email")} label="Email" error={errors.email}>
          <input id={id("email")} name="email" type="email" autoComplete="email" inputMode="email" aria-invalid={!!errors.email} aria-describedby={describedBy(id("email"), errors.email)} required />
        </Field>
        <Field id={id("role")} label="You are" error={errors.role}>
          <select id={id("role")} name="role" defaultValue="" aria-invalid={!!errors.role} aria-describedby={describedBy(id("role"), errors.role)} required>
            <option value="" disabled>
              Choose one
            </option>
            {roles.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </Field>
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor={id("website")}>Website</label>
        <input id={id("website")} name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="check">
        <input type="checkbox" name="consent" aria-invalid={!!errors.consent} aria-describedby={describedBy(id("consent"), errors.consent)} />
        <span>Send me occasional research updates. I can unsubscribe at any time.</span>
      </label>
      {errors.consent && (
        <p className="err" id={`${id("consent")}-err`} role="alert">
          {errors.consent}
        </p>
      )}
      <div className="form__foot">
        <button className="btn btn--solid" type="submit" disabled={state === "sending"}>
          {state === "sending" ? "sending" : "get research updates"}
        </button>
        <p className="label" id={id("note")}>
          {formsEnabled ? "No health information is asked for or stored here." : "Preview build: forms are switched off."}
        </p>
      </div>
      {state === "error" && (
        <p className="err" role="alert">
          {message}
        </p>
      )}
    </form>
  );
}
