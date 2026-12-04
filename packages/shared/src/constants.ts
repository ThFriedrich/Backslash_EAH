import type { Engine, TemplateName } from "./types/project";

export const ENGINES: Engine[] = ["auto", "pdflatex", "xelatex", "lualatex", "latex"];

export const ENGINE_FLAGS: Record<Exclude<Engine, "auto">, string> = {
  latex: "-pdfdvi",
  pdflatex: "-pdf",
  xelatex: "-xelatex",
  lualatex: "-lualatex",
};

export const TEMPLATES: TemplateName[] = ["blank", "article", "thesis", "beamer", "letter"];

export const TEMPLATE_LABELS: Record<TemplateName, string> = {
  blank: "Blank Document",
  article: "Article",
  thesis: "Thesis",
  beamer: "Presentation (Beamer)",
  letter: "Letter",
};

export const ALLOWED_EXTENSIONS = new Set([
  ".tex", ".bib", ".cls", ".sty", ".bst",
  ".png", ".jpg", ".jpeg", ".gif", ".svg",
  ".pdf", ".eps", ".ps",
  ".txt", ".md", ".csv", ".dat",
  ".tikz", ".pgf",
]);

// Dotfiles (no extension, name starts with ".") that are allowed despite the
// general "hidden files not allowed" rule. latexmk automatically picks up
// .latexmkrc from the project's working directory, so this is how users
// configure custom compiler flags / build commands per project.
export const ALLOWED_DOTFILES = new Set([".latexmkrc"]);

export const LIMITS = {
  MAX_PATH_LENGTH: 500,
  MAX_FILE_SIZE: 50 * 1024 * 1024,       // 50 MB
  MAX_PROJECT_SIZE: 100 * 1024 * 1024,    // 100 MB
  AUTO_SAVE_DEBOUNCE_MS: 1500,
  SESSION_EXPIRY_DAYS: 7,
  BUILD_RATE_LIMIT_PER_MIN: 10,
  COMPILE_TIMEOUT_DEFAULT: 120,            // seconds
  COMPILE_MEMORY_DEFAULT: "1g",
  COMPILE_CPUS_DEFAULT: 1.5,
  MAX_CONCURRENT_BUILDS_DEFAULT: 5,
} as const;

/**
 * Defaults for hosted demo mode (DEMO_MODE=true). Every value can be overridden
 * with the matching DEMO_* environment variable. Ignored entirely when demo mode
 * is off, which is the default for self-hosted deployments.
 */
export const DEMO_LIMITS = {
  TTL_HOURS_DEFAULT: 2,
  SESSION_HOURS_DEFAULT: 2,
  SWEEP_INTERVAL_MINUTES_DEFAULT: 15,
  COMPILES_PER_HOUR_DEFAULT: 10,
  GLOBAL_COMPILES_PER_DAY_DEFAULT: 500,
  MAX_QUEUE_DEPTH_DEFAULT: 3,
  MAX_CONCURRENT_PER_USER_DEFAULT: 2,
  MAX_COMPILE_TIMEOUT_SECONDS_DEFAULT: 60,
  MAX_USERS_DEFAULT: 2000,
  SIGNUPS_PER_IP_HOUR_DEFAULT: 5,
  LOGINS_PER_IP_15MIN_DEFAULT: 20,
} as const;

export const MIME_TYPES: Record<string, string> = {
  ".tex": "text/x-tex",
  ".bib": "text/x-bibtex",
  ".cls": "text/x-tex",
  ".sty": "text/x-tex",
  ".bst": "text/x-tex",
  ".tikz": "text/x-tex",
  ".pgf": "text/x-tex",
  ".txt": "text/plain",
  ".md": "text/markdown",
  ".csv": "text/csv",
  ".dat": "text/plain",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".pdf": "application/pdf",
  ".eps": "application/postscript",
  ".ps": "application/postscript",
};

// Determines whether a stored file should be treated as raw binary bytes
// (as opposed to UTF-8 text) based on its mimeType. Text-based types round
// trip safely through UTF-8; everything else must be handled as binary to
// avoid corruption.
export function isBinaryMimeType(mimeType?: string | null): boolean {
  if (!mimeType) return false;
  if (mimeType.startsWith("text/")) return false;
  if (mimeType === "image/svg+xml") return false;
  return true;
}

// Resolves the mimeType for a project file path. Allowed dotfiles (e.g.
// .latexmkrc) have no extension, so they must be matched by basename before
// falling back to the extension lookup.
export function getMimeType(filePath: string): string {
  const base = filePath.split("/").pop() || filePath;
  if (ALLOWED_DOTFILES.has(base)) return "text/plain";
  const ext = base.slice(base.lastIndexOf(".")).toLowerCase();
  return MIME_TYPES[ext] || "text/plain";
}
