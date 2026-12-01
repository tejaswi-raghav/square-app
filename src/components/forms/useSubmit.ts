"use client";
import { useState } from "react";
import { fieldErrors, formsEnabled, submissionSchema } from "@/lib/forms";

export type FormState = "idle" | "sending" | "done" | "error";

export function useSubmit() {
  const [state, setState] = useState<FormState>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");

  async function submit(data: Record<string, unknown>) {
    const parsed = submissionSchema.safeParse(data);
    if (!parsed.success) {
      setErrors(fieldErrors(parsed));
      setState("idle");
      return false;
    }
    setErrors({});
    if (!formsEnabled) {
      setState("error");
      setMessage("This is a preview build, so forms are switched off. Nothing was sent.");
      return false;
    }
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const body = (await res.json().catch(() => ({}))) as { message?: string; errors?: Record<string, string> };
      if (!res.ok) {
        if (body.errors) setErrors(body.errors);
        setState("error");
        setMessage(body.message || "Something went wrong. Please try again later.");
        return false;
      }
      setState("done");
      setMessage(body.message || "Thank you.");
      return true;
    } catch {
      setState("error");
      setMessage("We could not reach the server. Check your connection and try again.");
      return false;
    }
  }
  return { state, errors, message, submit };
}
