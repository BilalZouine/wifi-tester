import type { CorsOptions } from '@nestjs/common/interfaces/external/cors-options.interface';

/**
 * CORS rules for browser clients (Vite dev / preview on LAN and localhost).
 */
export function getCorsOptions(): CorsOptions {
  return {
    origin: (origin, callback) => {
      if (!origin) {
        callback(null, true);
        return;
      }
      try {
        const u = new URL(origin);
        const portOk =
          u.port === '5173' ||
          u.port === '4173' ||
          u.port === '3000' ||
          u.port === '';
        const host = u.hostname;
        const hostOk =
          host === 'localhost' ||
          host === '127.0.0.1' ||
          /^192\.168\.\d{1,3}\.\d{1,3}$/.test(host) ||
          /^10\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(host);
        callback(null, portOk && hostOk);
      } catch {
        callback(null, false);
      }
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Accept'],
  };
}
