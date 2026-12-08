// Kept apart and joined in a getter, which the minifier cannot fold, so the bundled
// JavaScript never holds the address as one string. Pages render it through EmailLink.
// Its own module so client components can read it without bundling all of site.ts.
export const mailbox = {
  parts: ["kappelakos", "gmail.com"],
  get address() {
    return this.parts.join("@");
  },
};
