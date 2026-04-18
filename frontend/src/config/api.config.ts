/** Base URL for API calls. Empty = same origin (Vite proxy in dev). */
export const API_BASE: string = import.meta.env.VITE_API_BASE ?? '';

export function apiUrl(path: string): string {
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${API_BASE}${p}`;
}
