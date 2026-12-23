import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "sk", "de", "cs", "hu"],
  defaultLocale: "en",
  // English lives at "/", the other languages under their code, e.g. "/sk".
  localePrefix: "as-needed",
  // Keep URLs predictable for visitors and search engines: no redirect by browser language.
  localeDetection: false,
  // Nothing reads the cookie without detection, and the site promises to work without cookies.
  localeCookie: false,
  // hreflang links come from page metadata with the real site URL, not from response headers.
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];
