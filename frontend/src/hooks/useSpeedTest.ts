import { useCallback, useState } from 'react';
import {
  UI_DEFAULT_PAYLOAD_MB,
  UI_MAX_PAYLOAD_MB,
  UI_MIN_PAYLOAD_MB,
} from '../config/speed.constants';
import { downloadSpeedSample, uploadSpeedSample } from '../api/speedClient';
import { megabitsFromSample } from '../lib/formatThroughput';

export type SpeedTestState = {
  payloadMb: number;
  setPayloadMb: (mb: number) => void;
  downloadMbps: number | null;
  uploadMbps: number | null;
  downloading: boolean;
  uploading: boolean;
  error: string | null;
  runDownload: () => Promise<void>;
  runUpload: () => Promise<void>;
};

export function useSpeedTest(): SpeedTestState {
  const [payloadMb, setPayloadMbRaw] = useState(UI_DEFAULT_PAYLOAD_MB);
  const [downloadMbps, setDownloadMbps] = useState<number | null>(null);
  const [uploadMbps, setUploadMbps] = useState<number | null>(null);
  const [downloading, setDownloading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const setPayloadMb = useCallback((mb: number) => {
    const v = Math.min(
      UI_MAX_PAYLOAD_MB,
      Math.max(UI_MIN_PAYLOAD_MB, Math.floor(mb) || UI_MIN_PAYLOAD_MB),
    );
    setPayloadMbRaw(v);
  }, []);

  const runDownload = useCallback(async () => {
    setError(null);
    setDownloading(true);
    setDownloadMbps(null);
    try {
      const { bytes, seconds } = await downloadSpeedSample(payloadMb);
      setDownloadMbps(megabitsFromSample(bytes, seconds));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Download failed');
    } finally {
      setDownloading(false);
    }
  }, [payloadMb]);

  const runUpload = useCallback(async () => {
    setError(null);
    setUploading(true);
    setUploadMbps(null);
    try {
      const { bytes, seconds } = await uploadSpeedSample(payloadMb);
      setUploadMbps(megabitsFromSample(bytes, seconds));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  }, [payloadMb]);

  return {
    payloadMb,
    setPayloadMb,
    downloadMbps,
    uploadMbps,
    downloading,
    uploading,
    error,
    runDownload,
    runUpload,
  };
}
