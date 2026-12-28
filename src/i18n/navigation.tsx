import NextLink from "next/link";
import { createNavigation } from "next-intl/navigation";
import type { ComponentProps } from "react";
import { type Locale, routing } from "./routing";

const navigation = createNavigation(routing);

export const { usePathname, getPathname } = navigation;

/**
 * A link that keeps the current language, or opens the page in `locale`. next-intl's own link
 * sends every switch to English through "/en", which redirects, to update a cookie this site
 * does not use. To switch the language from code, pass `getPathname` to the router of Next.js.
 */
export function Link({
  href,
  locale,
  ...props
}: Omit<ComponentProps<typeof navigation.Link>, "href" | "locale"> & {
  href: Parameters<typeof getPathname>[0]["href"];
  locale?: Locale;
}) {
  if (!locale) return <navigation.Link href={href} {...props} />;
  return (
    <NextLink
      hrefLang={locale}
      {...props}
      href={getPathname({ href, locale })}
      // Few visitors switch, and every language on the menu would be fetched.
      prefetch={false}
    />
  );
}
