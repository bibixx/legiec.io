const STORAGE_KEY = "blog-theme";

/**
 * Only the blog has a light theme. Runs before the first paint, so that it
 * doesn't flash dark. Keep in sync with `getIsDark`.
 */
export const BLOG_THEME_SCRIPT = /* js */ `
if (/^\\/blog(\\/|$)/.test(location.pathname)) {
  let theme = null;
  try {
    theme = localStorage.getItem("${STORAGE_KEY}");
  } catch {}
  if (theme === "light" || (theme == null && matchMedia("(prefers-color-scheme: light)").matches)) {
    document.documentElement.classList.remove("dark");
  }
}
`;

function getIsDark() {
  let theme: string | null = null;
  try {
    theme = localStorage.getItem(STORAGE_KEY);
  } catch {
    // Storage can be blocked.
  }

  return theme == null
    ? !matchMedia("(prefers-color-scheme: light)").matches
    : theme !== "light";
}

/** Returns a function that brings back the dark theme of the other pages. */
export function enterBlogTheme() {
  document.documentElement.classList.toggle("dark", getIsDark());
  return () => document.documentElement.classList.add("dark");
}

export function toggleBlogTheme() {
  const $root = document.documentElement;

  // Without this, everything with a color transition would lag behind the rest.
  const $style = document.createElement("style");
  $style.textContent = "*, ::before, ::after { transition: none !important; }";
  document.head.appendChild($style);

  const isDark = $root.classList.toggle("dark");

  // Applies the new colors before transitions are back.
  void document.body.offsetHeight;
  $style.remove();

  try {
    localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light");
  } catch {
    // The choice lasts until the next page load.
  }
}
