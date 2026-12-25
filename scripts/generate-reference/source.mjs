// Read-only access to a XenForo source tree: the checkout, or one of its tags.
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

/**
 * Paths are relative to the root of the source, with forward slashes.
 *
 * @typedef {object} Source
 * @property {(file: string) => string | null} read
 * @property {(directory: string) => string[]} list Every file below a directory.
 */

/**
 * @param {string} root
 * @returns {Source}
 */
export function fsSource(root) {
  return {
    read(file) {
      const absolute = path.join(root, file);
      return existsSync(absolute) ? readFileSync(absolute, "utf8") : null;
    },
    list(directory) {
      const absolute = path.join(root, directory);
      if (!existsSync(absolute)) {
        return [];
      }
      return readdirSync(absolute, { recursive: true, withFileTypes: true })
        .filter((entry) => entry.isFile())
        .map((entry) =>
          path
            .relative(root, path.join(entry.parentPath, entry.name))
            .split(path.sep)
            .join("/"),
        )
        .sort();
    },
  };
}

/**
 * @param {string} root
 * @param {string[]} args
 * @returns {string}
 */
export function git(root, args) {
  return execFileSync("git", ["-C", root, ...args], {
    encoding: "utf8",
    maxBuffer: 256 * 1024 * 1024,
    stdio: ["ignore", "pipe", "pipe"],
  });
}

/**
 * @param {string} root
 * @param {string} revision
 * @returns {Source}
 */
export function gitSource(root, revision) {
  // Throws on a revision that doesn't exist, so a typo can't flag everything new.
  git(root, ["rev-parse", "--verify", `${revision}^{commit}`]);
  const files = new Set(
    git(root, ["ls-tree", "-r", "-z", "--name-only", revision]).split("\0"),
  );

  return {
    read(file) {
      return files.has(file)
        ? git(root, ["show", `${revision}:${file}`])
        : null;
    },
    list(directory) {
      return [...files]
        .filter((file) => file.startsWith(`${directory}/`))
        .sort();
    },
  };
}
