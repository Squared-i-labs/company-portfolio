import { defineAction, ActionError } from "astro:actions";
import { z } from "astro/zod";
import { env } from "cloudflare:workers";
import { Resend } from "resend";

const clean = (s: string) => s.replace(/[\r\n]+/g, " ").trim();
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const server = {
  contact: defineAction({
    accept: "form",
    input: z.object({
      name: z.string().min(1).max(120),
      email: z.string().email().max(200),
      company: z.string().max(160).optional(),
      budget: z.string().max(40).optional(),
      topic: z.string().max(80).optional(),
      message: z.string().min(1).max(4000),
      website: z.string().max(0).optional(), // honeypot
      "cf-turnstile-response": z.string().min(1),
    }),
    handler: async (input) => {
      // 1. Verify the Turnstile token server-side.
      const check = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        body: new URLSearchParams({
          secret: env.TURNSTILE_SECRET_KEY,
          response: input["cf-turnstile-response"],
        }),
      });
      const verdict = (await check.json()) as { success: boolean };
      if (!verdict.success) {
        throw new ActionError({ code: "FORBIDDEN", message: "Bot check failed. Please retry." });
      }

      // 2. Send the email through Resend.
      const resend = new Resend(env.RESEND_API_KEY);
      const { error } = await resend.emails.send({
        from: env.CONTACT_FROM,
        to: env.CONTACT_TO,
        replyTo: input.email,
        subject: `New enquiry from ${clean(input.name)}${input.company ? ` (${clean(input.company)})` : ""}`,
        html: `<p><b>${esc(input.name)}</b> &lt;${esc(input.email)}&gt;</p>
<p>Company: ${esc(input.company ?? "-")}<br>Budget: ${esc(input.budget ?? "-")}<br>Interest: ${esc(input.topic ?? "-")}</p>
<p style="white-space:pre-wrap">${esc(input.message)}</p>`,
      });
      if (error) {
        throw new ActionError({ code: "INTERNAL_SERVER_ERROR", message: "We couldn't send your message. Please email us directly." });
      }
      return { ok: true };
    },
  }),
};
