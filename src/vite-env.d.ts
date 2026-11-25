/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_DOWNLOAD_URL_WINDOWS?: string;
  readonly VITE_DOWNLOAD_URL_ANDROID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
