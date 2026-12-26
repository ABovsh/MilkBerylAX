// Whether an upgrade starts out keeping the settings: on only from MilkBerylAX
// to a MilkBerylAX image, off for stock OpenWrt, GL.iNet, unknown, or any
// older MilkFlint / MilkFlint4 build, with the reason.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { erasedText, imageKind, keepChoice } from '../src/features/upgrade/keep.ts';

const MT3000_MILK = 'milkberylax-1.0.0-mediatek-filogic-glinet_gl-mt3000-squashfs-sysupgrade.bin';
const MILKFLINT4 = 'milkflint4-3.2.1-mediatek-filogic-glinet_gl-be14000-squashfs-sysupgrade.bin';
const OPENWRT_MT3000 = 'openwrt-25.12.0-mediatek-filogic-glinet_gl-mt3000-squashfs-sysupgrade.bin';
const SNAPSHOT_MT3000 = 'openwrt-mediatek-filogic-glinet_gl-mt3000-squashfs-sysupgrade.bin';
const GLINET_MT3000 = 'openwrt-mt3000-4.7.0-0925-1727266862.bin';

test('the image is told by its name', () => {
  assert.equal(imageKind(MT3000_MILK), 'milkberylax');
  assert.equal(imageKind('MilkBerylAX-1.0.0-sysupgrade.bin'), 'milkberylax');
  assert.equal(imageKind(MILKFLINT4), 'unknown');
  assert.equal(imageKind('MilkFlint-2.0.0-sysupgrade.bin'), 'unknown');
  assert.equal(imageKind(OPENWRT_MT3000), 'openwrt');
  assert.equal(imageKind(SNAPSHOT_MT3000), 'openwrt');
  assert.equal(imageKind(GLINET_MT3000), 'glinet');
  assert.equal(imageKind('gl-mt3000-4.7.0.bin'), 'glinet');
  assert.equal(imageKind('firmware.bin'), 'unknown');
  assert.equal(imageKind('immortalwrt-24.10.0-mediatek-filogic-glinet_gl-mt3000-squashfs-sysupgrade.bin'), 'unknown');
});

test('MilkBerylAX to a MilkBerylAX image keeps the settings', () => {
  const c = keepChoice({ running: 'MilkBerylAX', image: MT3000_MILK, allowBackup: true });
  assert.equal(c.keep, true);
  assert.equal(c.allowed, true);
  assert.match(c.reason, /keeps your settings/);
});

test('a check that says nothing of backups still keeps them for MilkBerylAX', () => {
  assert.equal(keepChoice({ running: 'MilkBerylAX', image: MT3000_MILK, allowBackup: undefined }).keep, true);
});

test('stock OpenWrt and GL.iNet images start with factory settings, and say why', () => {
  const openwrt = keepChoice({ running: 'MilkBerylAX', image: OPENWRT_MT3000, allowBackup: true });
  assert.equal(openwrt.keep, false);
  assert.equal(openwrt.allowed, true);
  assert.match(openwrt.reason, /OpenWrt/);
  const gl = keepChoice({ running: 'MilkBerylAX', image: GLINET_MT3000, allowBackup: true });
  assert.equal(gl.keep, false);
  assert.equal(gl.allowed, true);
  assert.match(gl.reason, /GL\.iNet/);
});

test('a name that says nothing keeps nothing unless the user turns it on', () => {
  const c = keepChoice({ running: 'MilkBerylAX', image: 'firmware.bin', allowBackup: true });
  assert.equal(c.keep, false);
  assert.equal(c.allowed, true);
  assert.equal(c.kind, 'unknown');
  assert.match(c.reason, /doesn’t say/);
});

test('an image that can’t keep settings can’t, whatever its name', () => {
  const c = keepChoice({ running: 'MilkBerylAX', image: MT3000_MILK, allowBackup: false });
  assert.equal(c.keep, false);
  assert.equal(c.allowed, false);
});

test('a router not on MilkBerylAX (including older MilkFlint, MilkFlint4, OpenWrt, or unknown) starts afresh', () => {
  const oldMf = keepChoice({ running: 'MilkFlint', image: MT3000_MILK, allowBackup: true });
  assert.equal(oldMf.keep, false);
  assert.equal(oldMf.allowed, true);
  assert.match(oldMf.reason, /runs MilkFlint/);

  const mf4 = keepChoice({ running: 'MilkFlint4', image: MT3000_MILK, allowBackup: true });
  assert.equal(mf4.keep, false);
  assert.equal(mf4.allowed, true);
  assert.match(mf4.reason, /runs MilkFlint4/);

  const ow = keepChoice({ running: 'OpenWrt', image: MT3000_MILK, allowBackup: true });
  assert.equal(ow.keep, false);
  assert.equal(ow.allowed, true);
  assert.match(ow.reason, /runs OpenWrt/);

  const unknown = keepChoice({ running: undefined, image: MT3000_MILK, allowBackup: true });
  assert.equal(unknown.keep, false);
  assert.equal(unknown.allowed, true);
  assert.match(unknown.reason, /Couldn’t read/);
});

test('erasing says Wi-Fi is off and a cable is needed, except on GL.iNet’s firmware', () => {
  assert.match(erasedText('milkberylax'), /Wi-Fi off: only a device on a cable/);
  assert.match(erasedText('unknown'), /192\.168\.1\.1/);
  assert.doesNotMatch(erasedText('glinet'), /192\.168\.1\.1/);
});
