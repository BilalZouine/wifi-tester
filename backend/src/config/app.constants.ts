/**
 * Central place for HTTP server defaults and paths used before Nest routing.
 * Keep raw upload path in sync with {@link SpeedController} route + global prefix.
 */
export const APP_CONSTANTS = {
  globalPrefix: 'api' as const,
  /** Default HTTP port (override with `PORT` env). Frontend dev runs on 3000 and proxies here. */
  defaultPort: 4000,
  defaultHost: '0.0.0.0' as const,
  /** Full Express path for raw body middleware (must match `/api` + `speed` + `upload`). */
  uploadRawBodyPath: '/api/speed/upload' as const,
};
