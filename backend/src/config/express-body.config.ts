import type { Express } from 'express';
import * as express from 'express';

const JSON_LIMIT = '1mb';
const RAW_LIMIT = '512mb';

/**
 * Registers Express body parsers: raw upload route first, then JSON for everything else.
 * Requires Nest `bodyParser: false` so this runs instead of the default.
 */
export function registerExpressBodyParsers(
  expressApp: Express,
  rawUploadPath: string,
): void {
  expressApp.use(
    rawUploadPath,
    express.raw({ limit: RAW_LIMIT, type: () => true }),
  );
  expressApp.use(express.json({ limit: JSON_LIMIT }));
}
