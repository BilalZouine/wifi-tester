import { Injectable, BadRequestException } from '@nestjs/common';
import type { Response } from 'express';
import {
  SPEED_DEFAULT_MB,
  SPEED_MAX_MB,
  SPEED_MIN_MB,
  SPEED_STREAM_CHUNK_BYTES,
} from './speed.constants';

@Injectable()
export class SpeedService {
  /**
   * Parses `mb` query: clamped to [SPEED_MIN_MB, SPEED_MAX_MB], default SPEED_DEFAULT_MB.
   */
  parseMegabytesQuery(mbParam: string | undefined): number {
    const parsed = parseFloat(mbParam ?? '');
    const fallback = Number.isFinite(parsed) ? parsed : SPEED_DEFAULT_MB;
    return Math.min(SPEED_MAX_MB, Math.max(SPEED_MIN_MB, fallback));
  }

  /**
   * Writes `totalBytes` of data to the response (for download throughput tests).
   */
  async writeDownloadStream(res: Response, totalBytes: number): Promise<void> {
    res.setHeader('Content-Type', 'application/octet-stream');
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('X-Content-Length-Bytes', String(totalBytes));

    const chunk = SPEED_STREAM_CHUNK_BYTES;
    const buf = Buffer.alloc(chunk);
    for (let i = 0; i < buf.length; i += 4) {
      buf.writeUInt32LE((Math.random() * 0xffffffff) >>> 0, i);
    }

    let sent = 0;
    while (sent < totalBytes) {
      const n = Math.min(chunk, totalBytes - sent);
      if (n === chunk) {
        res.write(buf);
      } else {
        res.write(buf.subarray(0, n));
      }
      sent += n;
    }
    res.end();
  }

  /** Validates raw body and returns byte length. */
  countUploadBytes(body: unknown): number {
    if (!Buffer.isBuffer(body)) {
      throw new BadRequestException('Expected raw request body');
    }
    return body.length;
  }
}
