import type { OS } from './lib/os';

export interface Build {
  os: Exclude<OS, 'unknown'>;
  label: string;
  /** File shown to the visitor. */
  file: string;
  /** Where the file lives. Replace with your real release URL. */
  url: string;
  available: boolean;
}

// Put the real installers in public/downloads/ (or point url at your release host).
// Set available: false to show "Coming soon" for a platform.
export const builds: Build[] = [
  { os: 'windows', label: 'Windows', file: 'Vega-Setup.exe', url: '/downloads/Vega-Setup.exe', available: true },
  { os: 'macos', label: 'macOS', file: 'Vega.dmg', url: '/downloads/Vega.dmg', available: true },
  { os: 'linux', label: 'Linux', file: 'Vega.AppImage', url: '/downloads/Vega.AppImage', available: true },
  { os: 'android', label: 'Android', file: 'Vega.apk', url: '', available: false },
  { os: 'ios', label: 'iPhone and iPad', file: 'App Store', url: '', available: false },
];

export const site = {
  name: 'Vega',
  year: 2026,
  // Replace with your real video and model. Missing files fall back to placeholders.
  videoSrc: '/vega-demo.mp4',
  videoPoster: '/vega-poster.jpg',
  modelSrc: '/vega.glb',
};
