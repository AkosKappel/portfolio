import { execFileSync } from "node:child_process";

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

// Vercel builds from a shallow clone of the last few commits. There the oldest commit has no
// parent and seems to add every file, so a date from it says nothing and is left out. In a full
// clone this only skips the first commit of the repository.
const rootCommits = new Set(git(["rev-list", "--max-parents=0", "HEAD"]).split("\n"));

/** When any of the paths (git pathspecs) last changed in a commit, if the history says so. */
export function lastModified(...paths: string[]) {
  const [hash, date] = git(["log", "-1", "--format=%H %cI", "--", ...paths]).split(" ");
  if (!date || rootCommits.has(hash)) return undefined;
  return new Date(date);
}
