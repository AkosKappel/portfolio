// Its own module so client components can import it without bundling all of site.ts.

/**
 * Main navigation; labels come from the "nav" messages. On wide screens the header shows
 * Contact as a button next to the other links, the mobile menu lists it with them.
 */
export const navigation = [
  { href: "/projects", key: "projects" },
  { href: "/experience", key: "experience" },
  { href: "/skills", key: "skills" },
  { href: "/education", key: "education" },
  { href: "/activity", key: "activity" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
] as const;

/** Pages linked from the footer only. */
export const secondaryNavigation = [
  { href: "/cv", key: "cv" },
  { href: "/notes", key: "notes" },
  { href: "/colophon", key: "colophon" },
  { href: "/uses", key: "uses" },
  { href: "/chat", key: "chat" },
  { href: "/assistant", key: "assistant" },
  { href: "/terminal", key: "terminal" },
] as const;
