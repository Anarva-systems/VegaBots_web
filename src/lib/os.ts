export type OS = 'windows' | 'macos' | 'linux' | 'android' | 'ios' | 'unknown';

interface NavigatorWithUAData extends Navigator {
  userAgentData?: { platform?: string };
}

export function detectOS(): OS {
  if (typeof navigator === 'undefined') return 'unknown';
  const nav = navigator as NavigatorWithUAData;
  const ua = nav.userAgent;
  const platform = (nav.userAgentData?.platform ?? nav.platform ?? '').toLowerCase();

  // Android UAs also contain "Linux", so test it first.
  if (/android/i.test(ua)) return 'android';
  // iPadOS 13+ reports itself as a Mac, so use touch points to tell them apart.
  if (/iphone|ipad|ipod/i.test(ua) || ((platform.includes('mac')) && nav.maxTouchPoints > 1)) return 'ios';
  if (platform.includes('win') || /windows/i.test(ua)) return 'windows';
  if (platform.includes('mac') || /mac os x/i.test(ua)) return 'macos';
  if (platform.includes('linux') || /linux|cros/i.test(ua)) return 'linux';
  return 'unknown';
}
