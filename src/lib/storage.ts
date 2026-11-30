/** Браузердің жергілікті жадын қауіпсіз пайдалану (жад қолжетімсіз болса, қате шықпайды) */
export function load<T>(key: string, fallback: T): T {
  try { const v = localStorage.getItem('oqu-smart:' + key); return v === null ? fallback : (JSON.parse(v) as T); } catch { return fallback; }
}
export function save(key: string, value: unknown): void {
  try {
    if (value === null || value === '') localStorage.removeItem('oqu-smart:' + key);
    else localStorage.setItem('oqu-smart:' + key, JSON.stringify(value));
  } catch { /* жад жоқ */ }
}
