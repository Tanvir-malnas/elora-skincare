// Safe wrappers around localStorage. They never throw, so private browsing
// or a full disk can't crash the app — we just fall back to defaults.
export function readJSON(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    return raw === null ? fallback : JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function writeJSON(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Ignore: persistence is a convenience, not a requirement.
  }
}
