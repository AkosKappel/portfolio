import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, IBM_Plex_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { AssistantLauncher } from "@/components/assistant/assistant-launcher";
import { DetailsDismiss } from "@/components/layout/details-dismiss";
import { ParticleField } from "@/components/layout/particle-field";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { themeScript } from "@/components/layout/theme-script";
import { BackToTop } from "@/components/ui/back-to-top";
import { site } from "@/content/site";
import { pick } from "@/content/types";
import { type Locale, routing } from "@/i18n/routing";
import { assistantEnabled } from "@/lib/assistant";
import { alternates } from "@/lib/metadata";
import "../globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  variable: "--font-bricolage",
  display: "swap",
});

const plex = IBM_Plex_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-plex",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  return {
    metadataBase: new URL(site.url),
    title: {
      default: `${site.name}, ${site.headline}`,
      template: `%s | ${site.name}`,
    },
    description: pick(site.metaDescription, locale),
    authors: [{ name: site.name, url: site.url }],
    creator: site.name,
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: openGraphLocales[locale],
    },
    twitter: { card: "summary_large_image" },
    alternates: alternates(locale, "/"),
  };
}

const openGraphLocales = {
  en: "en_GB",
  sk: "sk_SK",
  de: "de_DE",
  cs: "cs_CZ",
  hu: "hu_HU",
} satisfies Record<Locale, string>;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e9edf2" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1622" },
  ],
};

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "common" });
  // Client components on every page only need these namespaces; pages that need more add their own.
  const { nav, common, commands, languages, error, assistant } = await getMessages();

  return (
    <html
      lang={locale}
      className={`${bricolage.variable} ${plex.variable}`}
      // Lets Next.js turn smooth scrolling off while it scrolls a new page to the top.
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        {/* Sets the theme before the first paint so the page never flashes the wrong colours. */}
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: static script defined in this repository */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      {/* Extensions such as Grammarly add attributes to <body> before React hydrates. */}
      <body className="flex min-h-dvh flex-col antialiased" suppressHydrationWarning>
        <NextIntlClientProvider
          messages={{
            nav,
            common,
            commands,
            languages,
            error,
            ...(assistantEnabled && { assistant }),
          }}
        >
          <a
            href="#main"
            className="sr-only z-50 rounded bg-ink px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
          >
            {t("skipToContent")}
          </a>
          <ParticleField />
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          {/* The chat button takes the corner, so the back-to-top button moves above it. */}
          <BackToTop label={t("backToTop")} raised={assistantEnabled} />
          {assistantEnabled ? <AssistantLauncher /> : null}
          <DetailsDismiss />
        </NextIntlClientProvider>
        {/* The analytics scripts only exist on Vercel deployments. */}
        {process.env.VERCEL ? (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        ) : null}
      </body>
    </html>
  );
}
