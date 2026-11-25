import type { OS } from './lib/os';

export interface Build {
  os: Exclude<OS, 'unknown'>;
  label: string;
  /** File shown to the visitor. */
  file: string;
  /** Release URL, supplied by .env at build time. */
  url: string;
  available: boolean;
}

// URLs live in .env. Note that VITE_* values are embedded in the client bundle,
// so treat them as public links rather than secrets.
const windowsUrl = import.meta.env.VITE_DOWNLOAD_URL_WINDOWS ?? '';
const androidUrl = import.meta.env.VITE_DOWNLOAD_URL_ANDROID ?? '';

export const builds: Build[] = [
  {
    os: 'windows',
    label: 'Windows',
    file: 'VegaBots-Setup.exe',
    url: windowsUrl,
    available: Boolean(windowsUrl),
  },
  {
    os: 'android',
    label: 'Android',
    file: 'VegaBots.apk',
    url: androidUrl,
    available: Boolean(androidUrl),
  },
  { os: 'macos', label: 'macOS', file: 'VegaBots.dmg', url: '', available: false },
  { os: 'linux', label: 'Linux', file: 'VegaBots.AppImage', url: '', available: false },
  { os: 'ios', label: 'iPhone and iPad', file: 'App Store', url: '', available: false },
];

export const site = {
  name: 'VegaBots',
  year: 2026,
  email: 'hello@vegabots.com',
};
