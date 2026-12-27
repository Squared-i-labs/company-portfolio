/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_TURNSTILE_SITE_KEY: string;
}

declare namespace Cloudflare {
  interface Env {
    RESEND_API_KEY: string;
    TURNSTILE_SECRET_KEY: string;
    CONTACT_TO: string;
    CONTACT_FROM: string;
  }
}
