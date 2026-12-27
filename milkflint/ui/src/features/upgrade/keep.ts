// Whether an upgrade keeps the settings, to start with. Upgrading from an
// earlier MilkBerylAX keeps them; coming from GL.iNet stock, official OpenWrt,
// older MilkBerylAX builds, or going to another firmware starts
// afresh. The router's check of the image (rpcd's validate_firmware_image,
// sysupgrade --test) says whether it fits and whether it can keep settings, not
// which firmware it is, so that is told from the file's name: MilkBerylAX's
// images are named milkberylax-<version>-…-sysupgrade.bin. Anything the name
// doesn't settle keeps nothing unless the user turns keeping on.
// No imports from the app, so the tests (ui/tests) load it as it is.

export type ImageKind = 'milkberylax' | 'openwrt' | 'glinet' | 'unknown';

/** Which firmware an image is, from its file name. */
export function imageKind(name: string): ImageKind {
  const n = name.trim().toLowerCase();
  if (n.includes('milkberylax')) return 'milkberylax';
  // GL.iNet's own: openwrt-mt3000-4.7.0-….bin.
  // Stock OpenWrt names the model after the target (openwrt-25.12.0-mediatek-filogic-glinet_gl-mt3000-…).
  if (/^(?:openwrt-)?(?:gl-)?mt3000-\d+\.\d+/.test(n)) return 'glinet';
  if (n.startsWith('openwrt-')) return 'openwrt';
  return 'unknown';
}

export interface KeepChoice {
  /** what the switch starts at */
  keep: boolean;
  /** the image can keep settings at all */
  allowed: boolean;
  kind: ImageKind;
  /** why it starts where it does, one sentence */
  reason: string;
}

/**
 * Keeping settings, to start with, for an image of this name. `running` is
 * the firmware the router runs now (board's release.distribution, "MilkBerylAX"),
 * undefined while it isn't known; `allowBackup` is the image check's
 * allow_backup.
 */
export function keepChoice({
  running,
  image,
  allowBackup,
  addon = false,
}: {
  running: string | undefined;
  image: string;
  allowBackup: boolean | undefined;
  /** MilkUI on someone's own OpenWrt: an image of OpenWrt is the ordinary upgrade. */
  addon?: boolean;
}): KeepChoice {
  const kind = imageKind(image);
  if (allowBackup === false) return { keep: false, allowed: false, kind, reason: 'This image can’t keep the current settings.' };
  if (addon) {
    return kind === 'openwrt' && running === 'OpenWrt'
      ? {
          keep: true,
          allowed: true,
          kind,
          reason: 'An OpenWrt image on OpenWrt: your settings stay, and MilkUI comes back by itself when the router is online.',
        }
      : {
          keep: false,
          allowed: true,
          kind,
          reason: 'Its name doesn’t say that it is OpenWrt: turn this on if you know that your settings fit it.',
        };
  }
  const fromMilkBerylAX = running?.trim().toLowerCase().startsWith('milkberylax') === true;
  if (!fromMilkBerylAX) {
    return {
      keep: false,
      allowed: true,
      kind,
      reason:
        running === undefined
          ? 'Couldn’t read which firmware the router runs now, so settings are erased unless you turn this on.'
          : `The router runs ${running} now, not MilkBerylAX: start the new firmware with factory settings.`,
    };
  }
  switch (kind) {
    case 'milkberylax':
      return { keep: true, allowed: true, kind, reason: 'A MilkBerylAX image: upgrading from MilkBerylAX keeps your settings.' };
    case 'openwrt':
      return {
        keep: false,
        allowed: true,
        kind,
        reason: 'A stock OpenWrt image: MilkBerylAX’s settings may not suit it, so it starts with factory settings.',
      };
    case 'glinet':
      return {
        keep: false,
        allowed: true,
        kind,
        reason: 'A GL.iNet image: MilkBerylAX’s settings may not suit it, so it starts with factory settings.',
      };
    case 'unknown':
      return {
        keep: false,
        allowed: true,
        kind,
        reason: 'Its name doesn’t say which firmware it is: turn this on if it’s a MilkBerylAX image.',
      };
  }
}

/** What an upgrade that erases the settings leaves the router as. */
export function erasedText(kind: ImageKind): string {
  return kind === 'glinet'
    ? 'It comes back with GL.iNet’s own factory settings.'
    : 'It comes back as new, at http://192.168.1.1/, with no admin password and Wi-Fi off: only a device on a cable can sign in.';
}
