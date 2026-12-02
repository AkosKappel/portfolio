/**
 * Whether a stack lists the technology, alone or as the first word of a longer name:
 * "Phoenix" matches "Phoenix LiveView", but "Java" does not match "JavaScript".
 */
export function usesTech(stack: string[], name: string) {
  const wanted = name.trim().toLowerCase();
  return stack.some((item) => {
    const tech = item.toLowerCase();
    return tech === wanted || tech.startsWith(`${wanted} `);
  });
}
