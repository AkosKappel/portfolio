import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

function git(args: string[]) {
  try {
    return execFileSync("git", args, {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return "";
  }
}

// Vercel builds from a shallow clone of the last few commits. There the oldest commit seems
// to add every file, so a date from that boundary commit says nothing and is left out.
const shallowCommits = (() => {
  try {
    return new Set(readFileSync(git(["rev-parse", "--git-path", "shallow"]), "utf8").split("\n"));
  } catch {
    return new Set<string>();
  }
})();

/** When any of the paths (git pathspecs) last changed in a commit, if the history says so. */
export function lastModified(...paths: string[]) {
  const [hash, date] = git(["log", "-1", "--format=%H %cI", "--", ...paths]).split(" ");
  if (!date || shallowCommits.has(hash)) return undefined;
  return new Date(date);
}
