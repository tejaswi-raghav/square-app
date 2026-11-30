import { z } from "zod";

const email = z.string().trim().toLowerCase().email("Enter a valid email address.").max(200);
const consent = z.literal(true, { error: "Please confirm so we can reply." });

export const roles = ["Person who uses tobacco", "Dentist or clinician", "Researcher", "Funder or partner", "Other"] as const;
export const topics = ["Research collaboration", "Pilot site (dental college or clinic)", "Funding or partnership", "Press", "General question"] as const;

export const updatesSchema = z.object({
  kind: z.literal("updates"),
  email,
  role: z.enum(roles, { error: "Choose the option closest to you." }),
  consent,
  website: z.string().max(0).optional(), // honeypot: must stay empty
});

export const contactSchema = z.object({
  kind: z.literal("contact"),
  name: z.string().trim().min(2, "Enter your name.").max(120),
  email,
  organisation: z.string().trim().max(160).optional().or(z.literal("")),
  topic: z.enum(topics, { error: "Choose a topic." }),
  message: z
    .string()
    .trim()
    .min(20, "Tell us a little more (at least 20 characters).")
    .max(4000, "Please keep it under 4,000 characters."),
  consent,
  website: z.string().max(0).optional(),
});

export const submissionSchema = z.discriminatedUnion("kind", [updatesSchema, contactSchema]);
export type Submission = z.infer<typeof submissionSchema>;

/** Field-level errors as a flat record, for showing next to inputs. */
export function fieldErrors(result: { success: false; error: z.ZodError }) {
  const out: Record<string, string> = {};
  for (const issue of result.error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

export const formsEnabled = process.env.NEXT_PUBLIC_STATIC_PREVIEW !== "1";
