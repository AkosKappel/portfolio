import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = [
  { path: "/", heading: "Ákos Kappel" },
  { path: "/projects", heading: "Projects" },
  { path: "/projects/glaucoma-segmentation", heading: "Glaucoma Segmentation" },
  { path: "/experience", heading: "Experience" },
  { path: "/projects/core3", heading: "Core3" },
  { path: "/projects/home-server", heading: "Home Server" },
  { path: "/notes", heading: "Notes" },
  {
    path: "/notes/tailscale-funnel-to-cloudflare-tunnels",
    heading: "Moving my self-hosted apps from Tailscale Funnel to Cloudflare Tunnels",
  },
  { path: "/activity", heading: "Activity" },
  { path: "/skills", heading: "Skills" },
  { path: "/education", heading: "Education" },
  { path: "/about", heading: "About me" },
  { path: "/contact", heading: "Contact" },
  { path: "/cv", heading: "Ákos Kappel" },
  { path: "/cv/pdf", heading: "Curriculum vitae" },
  { path: "/colophon", heading: "How this site is built" },
  { path: "/uses", heading: "What I use" },
  { path: "/assistant", heading: "How the chat works" },
  // CI builds with the chat on; without it the page explains that the chat is off.
  { path: "/chat", heading: process.env.NEXT_PUBLIC_ASSISTANT_URL ? "Ask about Ákos" : "AI chat" },
  { path: "/terminal", heading: "Terminal" },
  { path: "/sk", heading: "Ákos Kappel" },
  { path: "/sk/projects", heading: "Projekty" },
  { path: "/sk/experience", heading: "Skúsenosti" },
];

for (const theme of ["light", "dark"] as const) {
  test.describe(`${theme} theme`, () => {
    // Reduced motion lets axe check the settled look, not text partway through a fade-in.
    test.use({ colorScheme: theme, reducedMotion: "reduce" });

    for (const { path, heading } of pages) {
      test(`${path} renders without accessibility violations`, async ({ page }) => {
        await page.goto(path);
        await expect(page.getByRole("heading", { level: 1 })).toContainText(heading);
        const results = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag22aa"])
          .analyze();
        expect(results.violations.map((violation) => `${violation.id}: ${violation.help}`)).toEqual(
          [],
        );
      });
    }
  });
}

test("unknown pages return 404 with links back", async ({ page }) => {
  const response = await page.goto("/does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("link", { name: "Home" })).toBeVisible();

  const slovak = await page.goto("/sk/neexistuje");
  expect(slovak?.status()).toBe(404);
  await expect(page.getByRole("link", { name: "Domov" })).toBeVisible();
});

test("English lives at the root and /en redirects there", async ({ page }) => {
  await page.goto("/en/projects");
  await expect(page).toHaveURL(/\/projects$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator('link[rel="alternate"][hreflang="sk"]')).toHaveAttribute(
    "href",
    /\/sk\/projects$/,
  );
});

test("the sitemap has an entry for every language version", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const path of ["/projects", "/sk/projects", "/hu/projects/core3"]) {
    expect(sitemap).toMatch(new RegExp(`<loc>[^<]+[^/]${path}</loc>`));
  }
});

test("language switcher keeps the current page", async ({ page }) => {
  await page.goto("/projects/fakeshop");
  await page
    .getByText(/^Language:/)
    .locator("..")
    .click();
  await page.getByRole("link", { name: "Slovak" }).click();
  await expect(page).toHaveURL(/\/sk\/projects\/fakeshop$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "sk");
  await expect(page.getByRole("link", { name: "Všetky projekty" })).toBeVisible();
});

test("links to the English version do not go through a redirect", async ({ page }) => {
  await page.goto("/sk/projects/fakeshop");
  await expect(page.locator("header a[hreflang=en]")).toHaveAttribute("href", "/projects/fakeshop");
});

test("the header fits the screen in every language", async ({ page, isMobile }) => {
  test.skip(isMobile, "the navigation bar is only on wide screens");
  for (const locale of ["", "/sk", "/de", "/cs", "/hu"]) {
    await page.goto(`${locale}/education`);
    for (const width of [1024, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `${locale || "/en"} at ${width}px`).toBe(0);
    }
  }
});

test("section links stay on screen and mark the section being read", async ({ page }) => {
  await page.goto("/projects/core3");
  const link = page
    .getByRole("navigation", { name: "On this page" })
    .getByRole("link", { name: "Lessons learned" });
  await link.click();
  await expect(link).toHaveAttribute("aria-current", "true");
  await expect(link).toBeInViewport();
});

test("the Projects link in the header clears the filters", async ({ page, isMobile }) => {
  test.skip(isMobile, "the navigation bar is only on wide screens");
  await page.goto("/projects?q=phoenix&view=table");
  await expect(page.getByLabel("Search projects")).toHaveValue("phoenix");
  await page.getByRole("banner").getByRole("link", { name: "Projects", exact: true }).click();
  await expect(page).toHaveURL(/\/projects$/);
  await expect(page.getByLabel("Search projects")).toHaveValue("");
  await expect(page.getByRole("table")).toBeHidden();
});

test("project search tolerates typos and keeps state in the URL", async ({ page }) => {
  await page.goto("/projects");
  const total = await page.getByText(/^\d+ projects$/).textContent();
  await page.getByLabel("Search projects").fill("phoenx");
  await expect(page.getByRole("main").getByRole("heading", { level: 2 })).toHaveText([
    "Modern Fashion Store",
    "Core3",
  ]);
  await expect(page).toHaveURL(/q=phoenx/);

  await page.reload();
  await expect(page.getByLabel("Search projects")).toHaveValue("phoenx");
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page.getByText(total ?? "")).toBeVisible();
});

test("area filter and table view sort projects", async ({ page }) => {
  await page.goto("/projects");
  await page.getByRole("button", { name: "AI", exact: true }).click();
  await page.getByRole("button", { name: "Table view" }).click();
  await page.getByLabel("Sort").selectOption("year-asc");
  await expect(page.getByRole("rowheader")).toHaveText([
    "PetGuide",
    "Glaucoma Segmentation",
    "BudgetMaster",
    "Portfolio Assistant",
    "Portfolio MCP",
    "Paragraf",
  ]);
  await expect(page).toHaveURL(/area=ai/);
});

test("projects appear under every area they belong to", async ({ page }) => {
  await page.goto("/projects?area=games&view=table");
  await expect(page.getByRole("rowheader")).toContainText(["SketchBook", "Iridescent"]);
});

test("skills link to the projects that use them", async ({ page }) => {
  await page.goto("/skills");
  await expect(
    page.getByRole("link", { name: "Elixir website (opens in a new tab)" }),
  ).toHaveAttribute("href", "https://elixir-lang.org");
  await page.getByRole("link", { name: /^Elixir \(/ }).click();
  await expect(page).toHaveURL(/\/projects\?q=Elixir/);
  await expect(page.getByRole("main").getByRole("heading", { level: 2 }).first()).toBeVisible();
});

test("ongoing projects show the translated word for now", async ({ page }) => {
  for (const [path, years] of [
    ["/projects?q=Core3", "2025 – now"],
    ["/de/projects?q=Core3", "2025 – heute"],
  ] as const) {
    await page.goto(path);
    await expect(page.getByRole("main").getByText(years)).toBeVisible();
  }
});

test("project cards open their case study", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "BudgetMaster" }).first().click();
  await expect(page).toHaveURL(/\/projects\/budget-master$/);
  await expect(page.getByRole("heading", { name: "Key decisions" })).toBeVisible();
});

test("only home-server demos warn that they may be offline", async ({ page }) => {
  const note = page.getByText("Runs on my home server");
  await page.goto("/projects/budget-master");
  await expect(note).toBeVisible();
  await page.goto("/projects/pokedex");
  await expect(page.getByRole("link", { name: "Live demo" })).toHaveAttribute("target", "_blank");
  await expect(note).toHaveCount(0);
});

test("deployed demos show the result of the status check on their page", async ({ page }) => {
  await page.route("**/api/demo-status", (route) =>
    route.fulfill({ json: { demos: { "budget-master": "down", pokedex: "up" } } }),
  );
  await page.goto("/projects/budget-master");
  await expect(page.getByText("Demo offline")).toBeVisible();
  await page.goto("/projects/pokedex");
  await expect(page.getByText("Demo online")).toBeVisible();
  await page.goto("/projects");
  await expect(page.getByText(/^Demo (online|offline)$/)).toHaveCount(0);
});

test("the terminal answers commands and opens pages", async ({ page }) => {
  await page.goto("/terminal");
  const input = page.getByRole("textbox", { name: "Command" });
  await input.fill("ls proj");
  await input.press("Tab");
  await expect(input).toHaveValue("ls projects/");
  await input.press("Enter");
  await expect(page.getByRole("log").getByRole("link", { name: "skysense" })).toBeVisible();
  await input.fill("open budget-master");
  await input.press("Enter");
  await expect(page).toHaveURL(/\/projects\/budget-master$/);
});

test("the keyboard can leave the terminal prompt", async ({ page }) => {
  // Skips the boot log, which gives focus back to the prompt when a key ends it.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/terminal");
  const input = page.getByRole("textbox", { name: "Command" });
  await input.fill("ls proj");
  await input.press("Shift+Tab");
  await expect(input).not.toBeFocused();
  await expect(input).toHaveValue("ls proj");
  await input.fill("");
  await input.press("Tab");
  await expect(input).not.toBeFocused();
});

test("the terminal has a filesystem, history and hidden extras", async ({ page }) => {
  await page.goto("/terminal");
  const input = page.getByRole("textbox", { name: "Command" });
  const log = page.getByRole("log");
  await input.fill("cd projects");
  await input.press("Enter");
  await input.fill("pwd");
  await input.press("Enter");
  await expect(log).toContainText("/home/guest/projects");
  await input.fill("lss");
  await input.press("Enter");
  await log.getByRole("button", { name: "ls", exact: true }).click();
  await expect(log.getByRole("link", { name: "skysense" }).last()).toBeVisible();
  await input.fill("sudo !!");
  await input.press("Enter");
  await expect(log).toContainText("guest is not in the sudoers file");
  await expect(log).toContainText("Achievement unlocked: Nice try");
});

test("activity filters by type and year without widening the page", async ({ page }) => {
  await page.goto("/activity");
  const total = page.locator("#calendar-heading");
  await page.getByRole("button", { name: "Commits", exact: true }).click();
  await expect(total).toContainText(/commits? in the last 12 months/);
  await page.getByRole("region", { name: "By year" }).getByRole("button").last().click();
  await expect(total).toContainText(/commits? in \d{4}/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
    await page.evaluate(() => document.documentElement.clientWidth),
  );
});

test("theme choice is remembered", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("each mode remembers its theme across reloads and languages", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  const html = page.locator("html");
  await page.getByTitle("Theme", { exact: true }).click();
  await page.getByRole("button", { name: "Dracula" }).click();
  await expect(html).toHaveAttribute("data-theme", "dark");
  await expect(html).toHaveAttribute("data-palette", "dracula");
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await expect(html).toHaveAttribute("data-palette", "light");
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await expect(html).toHaveAttribute("data-palette", "dracula");
  await page.reload();
  await expect(html).toHaveAttribute("data-palette", "dracula");
  await page.locator("header summary").first().click();
  await page.getByRole("link", { name: "Slovak" }).click();
  await expect(page).toHaveURL(/\/sk$/);
  await expect(html).toHaveAttribute("data-palette", "dracula");
});

const themes = {
  light: ["light", "corporate", "nord", "cupcake", "retro"],
  dark: ["dark", "dracula", "dim", "coffee", "synthwave"],
};

for (const [mode, palettes] of Object.entries(themes)) {
  for (const palette of palettes) {
    test(`${palette} theme passes the accessibility checks`, async ({ page, isMobile }) => {
      test.skip(isMobile, "colours do not depend on the viewport");
      await page.addInitScript(
        ([mode, palette]) => {
          localStorage.setItem("theme", mode);
          localStorage.setItem(`palette-${mode}`, palette);
        },
        [mode, palette],
      );
      await page.goto("/projects/glaucoma-segmentation");
      await expect(page.locator("html")).toHaveAttribute("data-palette", palette);
      const results = await new AxeBuilder({ page }).withTags(["wcag2aa"]).analyze();
      expect(results.violations.map((violation) => violation.id)).toEqual([]);
    });
  }
}

test("switching language keeps the theme", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await page.locator("header summary").first().click();
  await page.getByRole("link", { name: "Slovak" }).click();
  await expect(page).toHaveURL(/\/sk$/);
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("contact form says so when the hidden spam field stops a message", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("textbox", { name: "Name" }).fill("Jane");
  await page.getByRole("textbox", { name: "Email" }).fill("jane@example.com");
  await page.getByRole("textbox", { name: "Message" }).fill("Hello, I would like to talk.");
  await page.locator('input[name="website"]').fill("https://jane.example", { force: true });
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("The message could not be sent.")).toBeVisible();
});

test("contact form explains invalid fields and clears fixed ones", async ({ page }) => {
  await page.goto("/contact");
  const form = page.locator("form");
  await form.getByRole("button", { name: "Send message" }).click();
  await expect(form.getByText("Please enter a valid email address.")).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Email" })).toHaveAttribute(
    "aria-invalid",
    "true",
  );

  await expect(page.getByRole("textbox", { name: "Name" })).toBeFocused();

  await page.getByRole("textbox", { name: "Email" }).fill("jane@example.com");
  await expect(form.getByText("Please enter a valid email address.")).toBeHidden();
});

test("back-to-top link appears after scrolling and returns to the top", async ({ page }) => {
  await page.goto("/experience");
  const link = page.getByRole("link", { name: "Back to top" });
  await expect(link).toBeHidden();
  await page.evaluate(() => window.scrollTo(0, window.innerHeight));
  await expect(link).toBeVisible();
  await link.click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test("CV menu offers both languages as PDFs", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Download CV").click();
  for (const language of ["English", "Slovak"]) {
    const link = page.getByRole("main").getByRole("link", { name: new RegExp(`^${language}`) });
    const href = await link.getAttribute("href");
    const response = await page.request.get(href ?? "");
    expect(response.headers()["content-type"]).toContain("application/pdf");
  }
});

test("CV menu links to the PDF viewer in each language", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Download CV").click();
  await page.getByRole("link", { name: "Preview Slovak CV" }).click();
  await expect(page).toHaveURL(/\/sk\/cv\/pdf$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Životopis");
});

test("CV menu closes on a click outside and on Escape", async ({ page }) => {
  await page.goto("/");
  const preview = page.getByRole("link", { name: "Preview Slovak CV" });
  await page.getByText("Download CV").click();
  await expect(preview).toBeVisible();
  await page.getByRole("heading", { level: 1 }).click();
  await expect(preview).toBeHidden();

  await page.getByText("Download CV").click();
  await page.keyboard.press("Escape");
  await expect(preview).toBeHidden();
});

test("CV viewer shows the PDF, or page images on touch screens", async ({ page, isMobile }) => {
  await page.goto("/cv/pdf");
  const download = page.getByRole("link", { name: "Download PDF" });
  const href = (await download.getAttribute("href")) ?? "";
  const pdf = await page.request.get(href);
  expect(pdf.headers()["content-security-policy"]).toBe("frame-ancestors 'self'");

  if (isMobile) {
    await expect(page.getByRole("img", { name: /page 1/ })).toBeVisible();
    await expect(page.locator("main iframe")).toHaveCount(0);
  } else {
    const inline = await page.evaluate(() => navigator.pdfViewerEnabled);
    if (inline) await expect(page.locator("main iframe")).toHaveAttribute("src", /\.pdf#/);
    else await expect(page.getByRole("img", { name: /page 1/ })).toBeVisible();
  }
});

test("a project and the note about it link to each other", async ({ page }) => {
  await page.goto("/sk/projects/core3");
  await page
    .getByRole("main")
    .getByRole("link", { name: /^Profile, fix, measure again/ })
    .click();
  await expect(page).toHaveURL(/\/sk\/notes\/profile-fix-measure-again$/);
  await page.getByRole("main").getByRole("link", { name: "Core3", exact: true }).click();
  await expect(page).toHaveURL(/\/sk\/projects\/core3$/);
});

test("project pages link to each of their sections", async ({ page }) => {
  for (const path of ["/projects/pokedex", "/projects/core3", "/projects/home-server"]) {
    await page.goto(path);
    const links = page.getByRole("navigation", { name: "On this page" }).getByRole("link");
    const linked = await links.evaluateAll((items) =>
      items.map((item) => item.getAttribute("href")),
    );
    const headings = await page
      .locator("article section > h2[id]")
      .evaluateAll((items) => items.map((item) => `#${item.id}`));
    expect(linked, path).toEqual(headings);
  }
});

test("comparison slider moves the split with the keyboard", async ({ page }) => {
  await page.goto("/projects/pokedex");
  const comparison = page.getByRole("region", { name: "Before and after" });
  const slider = comparison.getByRole("slider");
  const old = comparison.getByRole("img", { name: /^First version/ }).locator("..");
  await expect(old).toHaveCSS("clip-path", /50%/);
  await slider.press("End");
  await expect(old).toHaveCSS("clip-path", / 0% /);
  await slider.press("Home");
  await expect(old).toHaveCSS("clip-path", /100%/);
});

test("measured bars replay at their real speed", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/projects/core3");
  const measured = page.getByRole("region", { name: "Optimized step by step" });
  const replay = measured.getByRole("button", { name: "Replay at real speed" }).first();
  await replay.click();
  const durations = await measured
    .locator("[data-ms]")
    .evaluateAll((bars) =>
      bars.flatMap((bar) =>
        bar
          .getAnimations()
          .map((run) => [
            Number((bar as HTMLElement).dataset.ms),
            run.effect?.getTiming().duration,
          ]),
      ),
    );
  expect(durations.length).toBeGreaterThan(0);
  for (const [measuredMs, duration] of durations) expect(duration).toBe(measuredMs);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(replay).toBeHidden();
});

test("gallery opens a lightbox with keyboard, swipe and zoom", async ({ page }) => {
  await page.goto("/projects/glaucoma-segmentation");
  // Before hydration the links open the plain image, which is the no-JavaScript fallback.
  await page.waitForLoadState("networkidle");
  const gallery = page.getByRole("region", { name: "Gallery" });
  await gallery.getByRole("figure").first().getByRole("link").click();
  const lightbox = page.getByRole("dialog");
  await expect(lightbox).toBeVisible();
  await expect(lightbox.getByText("1 of 6")).toBeVisible();

  await page.keyboard.press("ArrowRight");
  await expect(lightbox.getByText("2 of 6")).toBeVisible();
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("ArrowLeft");
  await expect(lightbox.getByText("6 of 6")).toBeVisible();

  const image = lightbox.getByRole("img");
  // Hovering waits until the image has stopped sliding, so the measured place is the final one.
  await image.hover();
  const box = await image.boundingBox();
  if (!box) throw new Error("lightbox image has no size");
  await page.mouse.move(box.x + box.width * 0.8, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.2, box.y + box.height / 2, { steps: 5 });
  await page.mouse.up();
  await expect(lightbox.getByText("1 of 6")).toBeVisible();

  await lightbox.getByRole("button", { name: "Zoom in" }).click();
  await expect(lightbox.getByRole("button", { name: "Zoom out" })).toBeVisible();
  // Esc zooms out first, a click on the picture zooms in and a second click anywhere zooms out.
  await page.keyboard.press("Escape");
  await expect(lightbox.getByRole("button", { name: "Zoom in" })).toBeVisible();
  await image.click();
  await expect(lightbox.getByRole("button", { name: "Zoom out" })).toBeVisible();
  await page.mouse.click(box.x + 10, box.y + 10);
  await expect(lightbox.getByRole("button", { name: "Zoom in" })).toBeVisible();

  // The strip of thumbnails and the End key jump to any figure.
  await lightbox.getByRole("button", { name: /^3 of 6/ }).click();
  await expect(lightbox.getByText("3 of 6", { exact: true })).toBeVisible();
  await page.keyboard.press("End");
  await expect(lightbox.getByText("6 of 6", { exact: true })).toBeVisible();

  // Closing leaves the focus on the figure shown last.
  await page.keyboard.press("Escape");
  await expect(lightbox).toBeHidden();
  await expect(gallery.getByRole("figure").last().getByRole("link")).toBeFocused();
});

test("mobile menu opens, closes with Escape and navigates", async ({ page, isMobile }) => {
  test.skip(!isMobile, "The menu button only shows on small screens");
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  const menu = page.getByRole("dialog", { name: "Menu" });
  await expect(menu).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();

  await page.getByRole("button", { name: "Open menu" }).click();
  await menu.getByRole("link", { name: "Experience" }).click();
  await expect(page).toHaveURL(/\/experience$/);
  await expect(menu).toBeHidden();
});

test("How I work cards open their details in a modal that closes on Escape and outside", async ({
  page,
}) => {
  await page.goto("/skills");
  const card = page.getByRole("button", { name: /Accessible from the start/ });
  await card.click();
  const dialog = page.getByRole("dialog", { name: "Accessible from the start" });
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText("WCAG 2.2 AA");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(card).toBeFocused();

  await card.click();
  await expect(dialog).toBeVisible();
  await page.mouse.click(5, 5);
  await expect(dialog).toBeHidden();
});

test("pages send security headers and load without CSP errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error" && message.text().includes("Content Security Policy")) {
      errors.push(message.text());
    }
  });
  const response = await page.goto("/");
  const headers = response?.headers() ?? {};
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["set-cookie"]).toBeUndefined();
  await page.waitForLoadState("networkidle");
  expect(errors).toEqual([]);
});
