// Creating a formatter is slow, and the calendar labels a few hundred days on every render.
const dateFormats = new Map<string, Intl.DateTimeFormat>();

/** Formats a `YYYY-MM-DD` day, read as UTC so it never shifts by a time zone. */
export function formatDay(locale: string, date: string, options: Intl.DateTimeFormatOptions) {
  const key = `${locale} ${JSON.stringify(options)}`;
  let format = dateFormats.get(key);
  if (!format) {
    format = new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" });
    dateFormats.set(key, format);
  }
  return format.format(new Date(`${date}T00:00:00Z`));
}

/** A toggle in a row of options: the range, the sources and the language measure. */
export const pillButton =
  "rounded-full border border-line px-3.5 py-1.5 text-sm transition-colors hover:bg-accent-soft aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent";
