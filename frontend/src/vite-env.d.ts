/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Public origin for canonical & OG URLs, e.g. https://example.com */
  readonly VITE_SITE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
