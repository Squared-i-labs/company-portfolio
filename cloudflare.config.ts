import { bindings, defineConfig } from "cf/config";

export default defineConfig(() => ({
  worker: {
    name: "squared-i",
    compatibilityDate: "2026-12-01",
    compatibilityFlags: ["nodejs_compat"],
    env: {
      // Secrets: `npx wrangler secret put RESEND_API_KEY` (never commit them).
      RESEND_API_KEY: bindings.secret(),
      TURNSTILE_SECRET_KEY: bindings.secret(),
      CONTACT_TO: bindings.text("hello@squared-i.com"),
      CONTACT_FROM: bindings.text("squared-i site <noreply@squared-i.com>"),
    },
  },
}));
