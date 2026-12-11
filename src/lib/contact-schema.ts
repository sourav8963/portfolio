import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(80, "That name is a bit long (80 characters max)."),
  email: z.string().trim().max(254, "That email address is too long.").email("Enter a valid email so I can reply."),
  subject: z.string().trim().min(3, "Add a short subject.").max(120, "Keep the subject under 120 characters.")
    .transform((s) => s.replace(/\s+/g, " ")),
  message: z
    .string()
    .trim()
    .min(20, "Tell me a little more (20 characters minimum).")
    .max(4000, "Messages are limited to 4,000 characters."),
  // Spam traps: a hidden field bots fill in, and the time the form was opened.
  company: z.string().max(0).optional().or(z.literal("")),
  startedAt: z.number().int().positive(),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactResult = { ok: true } | { ok: false; error: string; fieldErrors?: Partial<Record<keyof ContactInput, string>> };
