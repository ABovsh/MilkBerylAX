// The side switch's page: off out of the box, and a switch that keeps
// milkflint.side_switch.vpn, once there is a VPN to turn on and off.
import 'virtual:milkflint-themes.css';
import '@/styles.css';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { cleanup, render } from 'vitest-browser-react';
import { TooltipProvider } from '@/components/ui/tooltip';
import { SideSwitchPage } from '@/features/side-switch/page';
import type { Change } from '@/lib/api/uci';
import type * as Uci from '@/lib/api/uci';

const router = vi.hoisted(() => ({ vpn: false, on: false, saved: [] as unknown[] }));

vi.mock('@/lib/api/uci', async (importOriginal) => ({
  ...(await importOriginal<typeof Uci>()),
  getConfig: (config: string) =>
    Promise.resolve(
      config === 'network'
        ? [{ '.type': 'interface', '.name': router.vpn ? 'wg_out' : 'lan' }]
        : router.on
          ? [{ '.type': 'side_switch', '.name': 'side_switch', vpn: '1' }]
          : [],
    ),
}));

vi.mock('@/hooks/use-apply', () => ({
  useApply: (onApplied: () => void) => ({
    state: { phase: 'idle' },
    apply: (changes: readonly Change[]) => {
      router.saved.push(...changes);
      router.on = !router.on;
      onApplied();
      return Promise.resolve(true);
    },
  }),
}));

beforeEach(() => {
  router.vpn = false;
  router.on = false;
  router.saved = [];
});

afterEach(async () => {
  await cleanup();
});

function draw(): ReturnType<typeof render> {
  return render(
    <TooltipProvider>
      <SideSwitchPage />
    </TooltipProvider>,
  );
}

test('without a VPN it links to the page that sets one up', async () => {
  const screen = await draw();
  await expect.element(screen.getByRole('switch', { name: 'Turns the VPN on and off' })).toBeDisabled();
  await expect.element(screen.getByRole('link', { name: 'Set up a VPN' })).toHaveAttribute('href', '#/vpn-client');
});

test('the switch keeps the setting, and off removes it', async () => {
  router.vpn = true;
  const screen = await draw();
  const toggle = screen.getByRole('switch', { name: 'Turns the VPN on and off' });
  await expect.element(toggle).not.toBeChecked();
  await toggle.click();
  await expect.element(toggle).toBeChecked();
  await toggle.click();
  await expect.element(toggle).not.toBeChecked();
  expect(router.saved).toEqual([
    { op: 'add', config: 'milkflint', type: 'side_switch', name: 'side_switch', values: { vpn: '1' } },
    { op: 'delete', config: 'milkflint', section: 'side_switch' },
  ]);
});
